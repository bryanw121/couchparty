import glob
import os
import shutil
import sys
import time
from gradio_client import Client, handle_file

OUT_DIR = sys.argv[1]
RESOLUTION = sys.argv[2] if len(sys.argv) > 2 else "1024"
TEX_SIZE = int(sys.argv[3]) if len(sys.argv) > 3 else 1024
ITEMS = sys.argv[4:]  # format: name=path_or_glob

os.makedirs(OUT_DIR, exist_ok=True)
TOKEN_PATH = os.path.expanduser("~/.cache/huggingface/token")
TOKEN = open(TOKEN_PATH).read().strip() if os.path.exists(TOKEN_PATH) else os.environ.get("HF_TOKEN")

client = Client("microsoft/TRELLIS.2", token=TOKEN, verbose=False)

ok, failed = [], []
for spec in ITEMS:
    name, pattern = spec.split("=", 1)
    out_glb = os.path.join(OUT_DIR, f"{name}.glb")
    if os.path.exists(out_glb) and os.path.getsize(out_glb) > 10000:
        print(f"SKIP {name}: already exists ({os.path.getsize(out_glb)} bytes)", flush=True)
        ok.append(name)
        continue
    matches = sorted(glob.glob(pattern))
    if not matches:
        print(f"MISSING {name}: no file matching {pattern}", flush=True)
        failed.append((name, "no input image"))
        continue
    img_path = matches[-1]
    t0 = time.time()
    try:
        print(f"=== [{name}] Converting {os.path.basename(img_path)} (res={RESOLUTION}, tex={TEX_SIZE}) ===", flush=True)
        client.predict(api_name="/start_session")
        pre = client.predict(input=handle_file(img_path), api_name="/preprocess_image")
        pre_path = pre["path"] if isinstance(pre, dict) and "path" in pre else pre
        client.predict(
            image=handle_file(pre_path),
            seed=42,
            resolution=RESOLUTION,
            ss_guidance_strength=7.5,
            ss_guidance_rescale=0.7,
            ss_sampling_steps=12,
            ss_rescale_t=5.0,
            shape_slat_guidance_strength=7.5,
            shape_slat_guidance_rescale=0.5,
            shape_slat_sampling_steps=12,
            shape_slat_rescale_t=3.0,
            tex_slat_guidance_strength=1.0,
            tex_slat_guidance_rescale=0.0,
            tex_slat_sampling_steps=12,
            tex_slat_rescale_t=3.0,
            api_name="/image_to_3d",
        )
        res = client.predict(
            decimation_target=100000,
            texture_size=TEX_SIZE,
            api_name="/extract_glb",
        )
        glb_path = res[1] if isinstance(res, (list, tuple)) and len(res) > 1 and res[1] else (res[0] if isinstance(res, (list, tuple)) else res)
        if isinstance(glb_path, dict):
            glb_path = glb_path.get("path") or glb_path.get("value")
        shutil.copyfile(glb_path, out_glb)
        dt = time.time() - t0
        print(f"DONE [{name}] -> {out_glb} ({os.path.getsize(out_glb)//1024} KB, {dt:.1f}s)", flush=True)
        ok.append(name)
    except Exception as e:
        msg = str(e)[:220]
        print(f"FAIL [{name}]: {msg}", flush=True)
        failed.append((name, msg))
        if "ZeroGPU quota" in msg:
            print("STOPPING BATCH: ZeroGPU quota reached.", flush=True)
            break

print(f"\nSUMMARY ok={ok} failed={[f[0] for f in failed]}", flush=True)
sys.exit(0 if ok else 1)
