# Beach Rally: Blender character source

The active volleyball renderer now loads the skinned GLBs exported from
`beach-athletes.blend`, rather than building the rejected primitive characters.
The rest-pose GLBs contain no studio lights or image-only substitute meshes.
The game retargets the real humanoid skeleton to its action/contact presentation.

Source: **Universal Base Characters, free Standard edition**, by **Quaternius**.

- Creator: https://quaternius.com/packs/universalbasecharacters.html
- Free download: https://quaternius.itch.io/universal-base-characters
- License: CC0 1.0 Universal, preserved in `vendor/LICENSE.txt`.
- Downloaded November 29, 2026 directly through the creator's free itch.io flow.
- Original ZIP SHA-256:
  `fdbf1804c90dfc1ea03e992bff7da2dfd1a79318e13270a660180f9308455f40`
- No paid Source edition, subscription or paid generation was used.

`vendor/body` and `vendor/hair` preserve the source glTF/bin/texture files used
for this adaptation. The importer corrects two broken `_png.png` texture URIs
in a temporary import copy; the original vendor files are retained.

Changes: separate skinned athletic jerseys and shorts; UV-baked neckline/sleeve
coverage and modeled shorts hems; stitched trim; woven fabric normals; team colors and jersey
lettering; recolored hair; 512–1024 px runtime texture limits; game skeleton
retargeting and independent cloned player skeletons. Anatomy, face geometry,
skin/eye maps and hair geometry are adapted from Quaternius, not original art.

The final jerseys use continuous skinned compression shells with UV-baked
coverage, a stable alpha cutoff, fabric normals, and intact underlying bodies.
This avoids the fragile shoulder/neck cutouts found during the first clothing
studies. The match waits for TV model readiness before the
three-second countdown; a failed load can be ended from the host controller.

Rebuild from the repo root:

1. Blender 4.5: `--background --python-exit-code 1 --python scripts/build-volley-blender-assets.py`
2. Blender: `--background --python-exit-code 1 --python scripts/finalize-volley-hair.py`
3. `node scripts/optimize-volley-assets.mjs`
4. Blender: `--background --python-exit-code 1 --python scripts/sync-volley-blender-textures.py`
5. `node test/volley-skinned-assets.mjs`
6. Blender: `--background --python-exit-code 1 --python scripts/render-volley-blender-portraits.py`
7. `npm run build`

Review renders use Blender Cycles/studio lighting. They are not browser
screenshots or proof of WebGL frame rate. The runtime assets are GLBs under
`public/volley-assets`; the phone controller still avoids loading Three.js.

The earlier procedural model and tank-top study remain as unused development
references. Neither is the active character path. Review before deployment.
