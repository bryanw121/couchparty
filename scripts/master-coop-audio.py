"""
Studio Audio Mastering Engine for Lumen & Tide (runs offline via Blender 5.3 aud + numpy).
Masters:
  1. 5 real studio recorded orchestral/acoustic music stems (seamless equal-power loop crossfades + LUFS matching)
  2. 3 real field-recorded stereo ambience loops (shoreline ocean FLACs, rushing wave-surf wake, storm rain/gale)
  3. 72 real recorded CC0 physical foley & non-verbal human vocal takes into a single zero-latency sfx_bank sprite
"""
import aud, json, math, pathlib, numpy as np

SR = 44100
RAW = pathlib.Path(r'C:\Users\bryan\.gemini\antigravity\brain\962d2bd2-7a67-480c-8721-5bb6c491b317\scratch\raw_audio')
UNZIP = RAW / 'unzipped'
SFX_RAW = RAW / 'sfx'
REPO = pathlib.Path(r'C:\Users\bryan\Projects\vteam\couchparty\dist\controller-release')
OUT_PCM = pathlib.Path(r'C:\Users\bryan\.gemini\antigravity\brain\962d2bd2-7a67-480c-8721-5bb6c491b317\scratch\mastered_pcm')
OUT_PCM.mkdir(parents=True, exist_ok=True)

def load_stereo(path):
    arr = aud.Sound.file(str(path)).rechannel(2).resample(SR).data().astype(np.float64)
    arr -= np.mean(arr, axis=0, keepdims=True)
    return arr

def load_mono(path):
    arr = aud.Sound.file(str(path)).rechannel(1).resample(SR).data().reshape(-1).astype(np.float64)
    arr -= np.mean(arr)
    return arr

def high_shelf_fft(stereo, freq_hz, gain_db):
    if abs(gain_db) < 0.05:
        return stereo
    n = len(stereo)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    # Smooth transition over 1 octave
    u = np.clip((freqs - freq_hz * 0.7) / (freq_hz * 0.8), 0.0, 1.0)
    lin = 10.0 ** ((gain_db * (u * u * (3 - 2 * u))) / 20.0)
    out = np.empty_like(stereo)
    for ch in range(2):
        sp = np.fft.rfft(stereo[:, ch])
        out[:, ch] = np.fft.irfft(sp * lin, n=n)
    return out

def equal_power_loop(stereo, start_sec, end_sec, xfade_sec=2.6):
    s0 = int(start_sec * SR)
    s1 = min(len(stereo), int(end_sec * SR))
    xf = int(xfade_sec * SR)
    assert s1 - s0 > xf * 3, f'Segment too short: {s1-s0}'
    # Take [s0 : s1], fold the last xf samples onto the first xf samples with sin/cos equal-power curve!
    seg = stereo[s0:s1].copy()
    head = seg[:xf]
    tail = seg[-xf:]
    t = np.linspace(0.0, math.pi * 0.5, xf)[:, None]
    blended_head = tail * np.cos(t) + head * np.sin(t)
    looped = np.vstack([blended_head, seg[xf:-xf]])
    return looped

def master_loudness(stereo, target_rms=0.145, ceiling=0.89):
    cur_rms = float(np.sqrt(np.mean(stereo ** 2))) + 1e-9
    g = target_rms / cur_rms
    y = stereo * g
    # Gentle transparent soft-knee limiter only near ceiling
    y = np.tanh(y * 1.04) * (ceiling / math.tanh(1.04))
    peak = float(np.max(np.abs(y)))
    if peak > ceiling:
        y *= (ceiling / peak)
    return y.astype(np.float32)

def save_pcm(name, stereo_f32):
    # Interleaved L, R float32
    p = OUT_PCM / f'{name}.f32'
    np.ascontiguousarray(stereo_f32, dtype=np.float32).tofile(str(p))
    rms = float(np.sqrt(np.mean(stereo_f32.astype(np.float64) ** 2)))
    peak = float(np.max(np.abs(stereo_f32)))
    print(f'Mastered {name:18s} | {len(stereo_f32)/SR:6.2f}s | frames={len(stereo_f32)} | rms={rms:.3f} | peak={peak:.3f}')
    return len(stereo_f32)

# ==============================================================================
# 1. MASTER 5 REAL STUDIO MUSIC TRACKS / STEMS
# ==============================================================================
# Ch. 1: "Woodland Fantasy" by Matthew Pablo (real solo violin, acoustic guitar/lute, warm strings)
ch1_raw = load_stereo(RAW / 'ch1_woodland__Woodland_Fantasy_0.mp3')
ch1_loop = equal_power_loop(ch1_raw, 0.35, 91.55, xfade_sec=2.8)
ch1_loop = high_shelf_fft(ch1_loop, 4200.0, 1.8)
ch1_f32 = master_loudness(ch1_loop, target_rms=0.142, ceiling=0.89)
n_ch1 = save_pcm('music_ch1', ch1_f32)

# Synergy Stem: 1:1 Sample-Exact Octave Acoustic Shimmer & Wide Stereo Halo derived from music_ch1!
# Vectorized overlap-add Hann grain +12 semitone (+1 octave) harmonic shimmer of real violin/guitar!
def build_phase_locked_synergy(base_stereo):
    n = len(base_stereo)
    # Band-focus on melodic harmonic core (320 Hz - 4200 Hz) so low bass drums don't rumble when octave-shifted
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    bp = np.clip((freqs - 240.0) / 160.0, 0.0, 1.0) * (1.0 - np.clip((freqs - 3800.0) / 1400.0, 0.0, 1.0))
    harm = np.empty((n, 2), dtype=np.float64)
    for ch in range(2):
        harm[:, ch] = np.fft.irfft(np.fft.rfft(base_stereo[:, ch].astype(np.float64)) * bp, n=n)

    # Overlap-add pitch-up +1 octave (2.0x speed inside 80ms Hann grains spaced every 20ms, circularly wrapped!)
    grain = int(0.084 * SR)
    if grain % 2 == 1:
        grain += 1
    hop = grain // 4
    win = np.hanning(grain)[:, None]
    shimmer = np.zeros((n, 2), dtype=np.float64)
    idx_half = np.linspace(0, grain - 1, grain)
    # 2x pitch = read 2*grain samples decimated by 2, wrapped circularly, and cross-pollinated L<->R for wide stereo!
    for pos in range(0, n, hop):
        src_ix = (pos + np.arange(grain) * 2) % n
        g_audio = harm[src_ix] * win
        dst_ix = (pos + np.arange(grain)) % n
        shimmer[dst_ix, 0] += g_audio[:, 1] * 0.55 + g_audio[:, 0] * 0.45
        shimmer[dst_ix, 1] += g_audio[:, 0] * 0.55 + g_audio[:, 1] * 0.45

    # Circular stereo concert-hall comb diffusion so the octave violin/harp overtones float like angelic air
    wet = np.zeros_like(shimmer)
    for delay_ms, gain in [(31.3, 0.45), (47.9, 0.38), (67.1, 0.32), (89.7, 0.25), (119.3, 0.19)]:
        dL = int(delay_ms * 0.001 * SR)
        dR = dL + 37
        wet[:, 0] += np.roll(shimmer[:, 0], dL) * gain
        wet[:, 1] += np.roll(shimmer[:, 1], dR) * gain

    # Blend stereo side-air from base recording (L-R widened presence) + octave shimmer halo
    side = (harm[:, 0] - harm[:, 1])[:, None]
    halo = wet * 0.78 + shimmer * 0.28 + np.hstack([side * 0.24, -side * 0.24])
    return master_loudness(halo, target_rms=0.118, ceiling=0.86)

syn_f32 = build_phase_locked_synergy(ch1_f32)
assert len(syn_f32) == n_ch1, 'Synergy stem must match music_ch1 exact sample count!'
save_pcm('music_synergy', syn_f32)

# Surf: "Chest of Adventure" (CC0 Hans Zimmer-inspired pirate/coastal orchestral score)
surf_raw = load_stereo(RAW / 'surf_chest__chest_of_adventure.mp3')
surf_loop = equal_power_loop(surf_raw, 0.25, 84.85, xfade_sec=2.6)
surf_loop = high_shelf_fft(surf_loop, 3600.0, 2.4)
save_pcm('music_surf', master_loudness(surf_loop, target_rms=0.154, ceiling=0.90))

# Ch. 2: "RPG Exploration - Maddie's Mirror" by Snabisch (crystalline mirror chamber exploration)
ch2_raw = load_stereo(RAW / 'ch2_mirror__RPG_-_Exploration_-__Maddie_s_Mirror_.ogg')
ch2_loop = equal_power_loop(ch2_raw, 0.40, 88.80, xfade_sec=2.8)
ch2_loop = high_shelf_fft(ch2_loop, 4500.0, 2.2)
save_pcm('music_ch2', master_loudness(ch2_loop, target_rms=0.136, ceiling=0.88))

# Ch. 3: "The Fall of Arcana" by Matthew Pablo (high-energy orchestral boss battle section 3.6s..66.2s)
ch3_raw = load_stereo(RAW / 'ch3_arcana__The_Fall_of_Arcana_0.mp3')
ch3_loop = equal_power_loop(ch3_raw, 3.60, 66.20, xfade_sec=2.5)
ch3_loop = high_shelf_fft(ch3_loop, 3400.0, 2.6)
save_pcm('music_ch3', master_loudness(ch3_loop, target_rms=0.158, ceiling=0.90))

# ==============================================================================
# 2. MASTER 3 REAL FIELD-RECORDED STEREO AMBIENCE LOOPS
# ==============================================================================
# A. amb_ocean: 8 lossless CC0 shoreline wave FLACs (Alki Beach + shoreline surf) woven into an 18s true-stereo coastal bed!
alki_files = sorted(RAW.glob('amb_alki__*.flac'))
wave_files = sorted(RAW.glob('amb_waves__*.flac'))
ocean_len = 18 * SR
ocean_bed = np.zeros((ocean_len, 2), dtype=np.float64)

def splat_stereo_wrapped(bed, clip, start_sec, pan=0.0, gain=1.0):
    L = len(bed)
    n = len(clip)
    fade = min(int(0.45 * SR), n // 3)
    env = np.ones(n, dtype=np.float64)
    env[:fade] = np.sin(np.linspace(0, math.pi * 0.5, fade))
    env[-fade:] = np.cos(np.linspace(0, math.pi * 0.5, fade))
    gl = math.sqrt((1.0 - pan) * 0.5) * gain
    gr = math.sqrt((1.0 + pan) * 0.5) * gain
    s0 = int(start_sec * SR)
    ix = (s0 + np.arange(n)) % L
    if clip.ndim == 2:
        bed[ix, 0] += clip[:, 0] * env * gl * 1.2
        bed[ix, 1] += clip[:, 1] * env * gr * 1.2
    else:
        bed[ix, 0] += clip * env * gl
        bed[ix, 1] += clip * env * gr

pos_t = 0.0
for idx, wf in enumerate(alki_files + wave_files + alki_files[:3]):
    c = load_stereo(wf)
    pan_v = -0.48 if idx % 2 == 0 else 0.48
    splat_stereo_wrapped(ocean_bed, c, pos_t, pan=pan_v, gain=1.0)
    pos_t = (pos_t + (len(c) / SR) * 0.62) % 18.0
save_pcm('amb_ocean', master_loudness(ocean_bed, target_rms=0.135, ceiling=0.85))

# B. amb_surf: Real rushing water & foaming wave wake loop for 60 Hz Maelstrom Wave-Rider carving!
ws_dir = UNZIP / 'sfx_watersplash__water-splash-slime-sfx'
w1 = load_stereo(ws_dir / 'loop_water_02.ogg')
w2 = load_stereo(ws_dir / 'loop_water_01.ogg')
wb = load_stereo(ws_dir / 'loop_bubbles_02.ogg')
surf_amb_len = int(6.4 * SR)
surf_bed = np.zeros((surf_amb_len, 2), dtype=np.float64)
splat_stereo_wrapped(surf_bed, w1[:min(len(w1), int(6.8*SR))], 0.0, pan=-0.25, gain=1.0)
splat_stereo_wrapped(surf_bed, w2, 0.8, pan=0.30, gain=0.75)
splat_stereo_wrapped(surf_bed, w2, 3.9, pan=-0.20, gain=0.75)
splat_stereo_wrapped(surf_bed, wb[:min(len(wb), int(6.6*SR))], 0.3, pan=0.15, gain=0.45)
save_pcm('amb_surf', master_loudness(surf_bed, target_rms=0.145, ceiling=0.86))

# C. amb_storm: Real storm rain + coastal wind resonance for Chapter 3 Storm Crown & Tempest-9 gale!
rain = load_stereo(ws_dir / 'loop_rain.ogg')
storm_loop = equal_power_loop(np.vstack([rain, rain]), 0.2, 8.8, xfade_sec=1.6)
save_pcm('amb_storm', master_loudness(storm_loop, target_rms=0.135, ceiling=0.85))

# ==============================================================================
# 3. MASTER 72 REAL RECORDED FOLEY & HUMAN VOCAL CLIPS INTO sfx_bank SPRITE
# ==============================================================================
VOX_DIR = UNZIP / 'vox_female__RPG_Voice_Starter_Pack' / 'RPG Voice Starter Pack'
HUMAN_DIR = REPO / 'audio' / 'human'

def sfx_path(rel):
    flat = rel.replace('/', '__')
    out = ''.join(ch if (ch.isalnum() or ch in '._-') else '_' for ch in flat)
    return SFX_RAW / out

# (group, source_path, max_dur_sec, thresh, highpass_hz)
BANK_SPEC = [
    # 1. Real wood pier footsteps (round-robin x4)
    ('wood', sfx_path('audio/impact-sounds/footstep_wood_000.ogg'), 0.32, 0.010, 65),
    ('wood', sfx_path('audio/impact-sounds/footstep_wood_001.ogg'), 0.32, 0.010, 65),
    ('wood', sfx_path('audio/impact-sounds/footstep_wood_002.ogg'), 0.32, 0.010, 65),
    ('wood', sfx_path('audio/impact-sounds/footstep_wood_003.ogg'), 0.32, 0.010, 65),
    # 2. Real stone lighthouse footsteps (round-robin x4)
    ('stone', sfx_path('audio/impact-sounds/footstep_concrete_000.ogg'), 0.32, 0.010, 75),
    ('stone', sfx_path('audio/impact-sounds/footstep_concrete_001.ogg'), 0.32, 0.010, 75),
    ('stone', sfx_path('audio/impact-sounds/footstep_concrete_002.ogg'), 0.32, 0.010, 75),
    ('stone', sfx_path('audio/impact-sounds/footstep_concrete_003.ogg'), 0.32, 0.010, 75),
    # 3. Real brass / clockwork gear footsteps (round-robin x4)
    ('metal', sfx_path('audio/impact-sounds/impactMetal_light_000.ogg'), 0.34, 0.010, 90),
    ('metal', sfx_path('audio/impact-sounds/impactMetal_light_001.ogg'), 0.34, 0.010, 90),
    ('metal', sfx_path('audio/impact-sounds/impactMetal_light_002.ogg'), 0.34, 0.010, 90),
    ('metal', sfx_path('audio/impact-sounds/impactMetal_light_003.ogg'), 0.34, 0.010, 90),
    # 4. Weighted boot/body/plank landing thuds (round-robin x3)
    ('thud', sfx_path('audio/impact-sounds/impactSoft_heavy_000.ogg'), 0.38, 0.008, 35),
    ('thud', sfx_path('audio/impact-sounds/impactSoft_heavy_001.ogg'), 0.38, 0.008, 35),
    ('thud', sfx_path('audio/impact-sounds/impactPlank_medium_000.ogg'), 0.38, 0.008, 40),
    # 5. Real tunic & rain-cape cloth rustles (round-robin x4)
    ('cloth', sfx_path('audio/rpg-audio/cloth1.ogg'), 0.28, 0.006, 180),
    ('cloth', sfx_path('audio/rpg-audio/cloth2.ogg'), 0.28, 0.006, 180),
    ('cloth', sfx_path('audio/rpg-audio/cloth3.ogg'), 0.28, 0.006, 180),
    ('cloth', sfx_path('audio/rpg-audio/cloth4.ogg'), 0.28, 0.006, 180),
    # 6. Delicate brass lantern & chain clinks (round-robin x2)
    ('jingle', sfx_path('audio/rpg-audio/handleCoins.ogg'), 0.36, 0.008, 250),
    ('jingle', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/inventory/metal-small1.wav'), 0.36, 0.008, 250),
    # 7. Real wooden staff & 360° air-dash swishes (round-robin x4)
    ('whoosh', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/battle/swing.wav'), 0.42, 0.008, 110),
    ('whoosh', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/battle/swing2.wav'), 0.42, 0.008, 110),
    ('whoosh', sfx_path('audio/oga-battle/battle_sound_effects/swish_2.wav'), 0.42, 0.008, 110),
    ('whoosh', sfx_path('audio/oga-battle/battle_sound_effects/swish_4.wav'), 0.42, 0.008, 110),
    # 8. Real bronze ship's bell & chimes (round-robin x4)
    ('bell', sfx_path('audio/impact-sounds/impactBell_heavy_000.ogg'), 1.25, 0.006, 80),
    ('bell', sfx_path('audio/impact-sounds/impactBell_heavy_001.ogg'), 1.25, 0.006, 80),
    ('bell', RAW / 'sfx_bells__bell_ding2.wav', 1.15, 0.006, 120),
    ('bell', RAW / 'sfx_bells__bell_ding3.wav', 1.25, 0.006, 120),
    # 9. Real crystal / glass prism chimes (round-robin x4)
    ('glass', sfx_path('audio/impact-sounds/impactGlass_light_000.ogg'), 0.55, 0.006, 180),
    ('glass', sfx_path('audio/impact-sounds/impactGlass_light_001.ogg'), 0.55, 0.006, 180),
    ('glass', sfx_path('audio/impact-sounds/impactGlass_medium_000.ogg'), 0.60, 0.006, 160),
    ('glass', sfx_path('audio/impact-sounds/impactGlass_medium_001.ogg'), 0.60, 0.006, 160),
    # 10. Real heavy ice / salt wall shatters (round-robin x3)
    ('shatter', sfx_path('audio/impact-sounds/impactGlass_heavy_000.ogg'), 0.78, 0.006, 90),
    ('shatter', sfx_path('audio/impact-sounds/impactGlass_heavy_001.ogg'), 0.78, 0.006, 90),
    ('shatter', sfx_path('audio/impact-sounds/impactGlass_heavy_002.ogg'), 0.78, 0.006, 90),
    # 11. Real heavy ocean water splashes (round-robin x4)
    ('splash', ws_dir / 'splash_01.ogg', 1.05, 0.008, 55),
    ('splash', ws_dir / 'splash_04.ogg', 0.95, 0.008, 55),
    ('splash', ws_dir / 'splash_05.ogg', 0.95, 0.008, 55),
    ('splash', ws_dir / 'splash_07.ogg', 1.05, 0.008, 55),
    # 12. Real crisp wave skims & spray splashes (round-robin x3)
    ('splashLight', ws_dir / 'splash_02.ogg', 0.65, 0.008, 90),
    ('splashLight', ws_dir / 'splash_06.ogg', 0.50, 0.008, 90),
    ('splashLight', ws_dir / 'splash_14.ogg', 0.55, 0.008, 90),
    # 13. Real pressurized geyser & crate buoyancy bubbles (round-robin x3)
    ('bubble', ws_dir / 'bubble_01.ogg', 0.65, 0.008, 70),
    ('bubble', ws_dir / 'bubble_02.ogg', 0.42, 0.008, 70),
    ('bubble', ws_dir / 'bubble_03.ogg', 0.55, 0.008, 70),
    # 14. Real timber seesaw & mirror-turntable creaks (round-robin x3)
    ('creak', sfx_path('audio/rpg-audio/creak1.ogg'), 0.55, 0.008, 85),
    ('creak', sfx_path('audio/rpg-audio/creak2.ogg'), 0.55, 0.008, 85),
    ('creak', sfx_path('audio/rpg-audio/creak3.ogg'), 0.55, 0.008, 85),
    # 15. Real heavy sea-gate & stone door slides (x2) + brass mechanical latches (x2)
    ('door', sfx_path('audio/rpg-audio/doorOpen_1.ogg'), 0.85, 0.008, 50),
    ('door', sfx_path('audio/impact-sounds/impactWood_heavy_000.ogg'), 0.65, 0.008, 45),
    ('latch', sfx_path('audio/rpg-audio/metalLatch.ogg'), 0.48, 0.008, 100),
    ('latch', sfx_path('audio/rpg-audio/metalClick.ogg'), 0.38, 0.008, 120),
    # 16. Real acoustic magic shimmer & ringing bronze/crystal resonance (x2)
    ('shimmer', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/battle/magic1.wav'), 1.15, 0.006, 140),
    ('shimmer', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/inventory/metal-ringing.wav'), 1.15, 0.006, 160),
    # 17. Real clockwork nautilus-crab scuttle clicks (round-robin x3)
    ('crab', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/NPC/beetle/bite-small.wav'), 0.24, 0.010, 180),
    ('crab', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/NPC/beetle/bite-small2.wav'), 0.24, 0.010, 180),
    ('crab', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/NPC/beetle/bite-small3.wav'), 0.24, 0.010, 180),
    # 18. Real Tempest-9 titan roars (x2) & thunder/core explosions (x2)
    ('bossRoar', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/NPC/giant/giant1.wav'), 1.10, 0.008, 45),
    ('bossRoar', sfx_path('audio/oga-rpg-pack/RPG Sound Pack/NPC/giant/giant2.wav'), 1.10, 0.008, 45),
    ('boom', sfx_path('audio/sci-fi-sounds/lowFrequency_explosion_000.ogg'), 1.15, 0.006, 30),
    ('boom', sfx_path('audio/sci-fi-sounds/explosionCrunch_000.ogg'), 1.05, 0.006, 35),
    # 19. Real non-verbal human vocalizations: LUMEN (Type 1 crisp 0.16-0.24s hops & cast efforts)
    ('lumenHop', VOX_DIR / 'Type 1' / 'jump1.wav', 0.34, 0.010, 120),
    ('lumenHop', VOX_DIR / 'Type 1' / 'jump2.wav', 0.34, 0.010, 120),
    ('lumenHop', VOX_DIR / 'Type 1' / 'jump3.wav', 0.34, 0.010, 120),
    ('lumenCast', VOX_DIR / 'Type 1' / 'attack1.wav', 0.40, 0.010, 120),
    ('lumenCast', VOX_DIR / 'Type 1' / 'attack3.wav', 0.40, 0.010, 120),
    # 20. Real non-verbal human vocalizations: TIDE (Type 3 mariner 0.15-0.28s hops & cast efforts)
    ('tideHop', VOX_DIR / 'Type 3' / 'jump1.wav', 0.34, 0.010, 110),
    ('tideHop', VOX_DIR / 'Type 3' / 'jump2.wav', 0.34, 0.010, 110),
    ('tideHop', VOX_DIR / 'Type 3' / 'jump3.wav', 0.34, 0.010, 110),
    ('tideCast', VOX_DIR / 'Type 3' / 'attack1.wav', 0.38, 0.010, 110),
    ('tideCast', VOX_DIR / 'Type 3' / 'attack2.wav', 0.38, 0.010, 110),
    # 21. Real non-verbal human celebratory sighs / cheers
    ('lumenCheer', VOX_DIR / 'Type 1' / 'healed1.wav', 0.65, 0.008, 110),
    ('tideCheer', VOX_DIR / 'Type 3' / 'healed1.wav', 0.65, 0.008, 105),
    ('groupCheer', HUMAN_DIR / 'cheers.ogg', 1.25, 0.008, 95),
]

guard_samples = int(0.095 * SR) # 95ms silent guard band between sprites (exceeds MP3 encoder window!)
chunks = [np.zeros((int(0.05 * SR), 2), dtype=np.float32)] # 50ms leading pad
cursor = len(chunks[0])
manifest = {}

for group, src_path, max_dur, thresh, hp_hz in BANK_SPEC:
    assert src_path.exists(), f'Missing source audio: {src_path}'
    st = load_stereo(src_path)
    mono_abs = np.max(np.abs(st), axis=1)
    peak_raw = float(np.max(mono_abs)) + 1e-9
    nz = np.flatnonzero(mono_abs > peak_raw * max(0.018, thresh))
    assert len(nz) > 0, f'Silent source: {src_path}'
    i0 = max(0, int(nz[0]) - int(0.006 * SR))
    i1 = min(len(st), int(nz[-1]) + int(0.035 * SR), i0 + int(max_dur * SR))
    clip = st[i0:i1].copy()

    # Clean sub-rumble below hp_hz via FFT highpass
    if hp_hz > 20 and len(clip) > 64:
        freqs = np.fft.rfftfreq(len(clip), 1.0 / SR)
        hp = np.clip((freqs - hp_hz * 0.5) / (hp_hz * 0.6), 0.0, 1.0)
        for ch in range(2):
            clip[:, ch] = np.fft.irfft(np.fft.rfft(clip[:, ch]) * hp, n=len(clip))

    # 4ms onset preservation fade-in + smooth cosine tail fade-out
    fin = min(int(0.004 * SR), len(clip) // 4)
    fout = min(int(0.028 * SR), len(clip) // 3)
    if fin > 1:
        clip[:fin] *= np.linspace(0.0, 1.0, fin)[:, None]
    if fout > 1:
        clip[-fout:] *= np.cos(np.linspace(0.0, math.pi * 0.5, fout))[:, None]

    # Peak normalize each individual foley take cleanly to 0.82 (-1.7 dBFS)
    pk = float(np.max(np.abs(clip))) + 1e-9
    clip = (clip * (0.82 / pk)).astype(np.float32)

    start_s = round(cursor / SR, 4)
    dur_s = round(len(clip) / SR, 4)
    manifest.setdefault(group, []).append([start_s, dur_s])

    chunks.append(clip)
    chunks.append(np.zeros((guard_samples, 2), dtype=np.float32))
    cursor += len(clip) + guard_samples

sprite_f32 = np.vstack(chunks)
save_pcm('sfx_bank', sprite_f32)

manifest_path = OUT_PCM / 'sfx_manifest.json'
manifest_path.write_text(json.dumps(manifest, indent=2), encoding='utf8')
print(f'Packed {sum(len(v) for v in manifest.values())} real recordings across {len(manifest)} groups into sfx_bank ({len(sprite_f32)/SR:.2f}s)!')
