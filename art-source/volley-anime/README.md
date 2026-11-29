# Anime athlete model studies

These are actual editable, skinned 3D assets, replacing the rejected Quaternius
studies as the default Beach Rally athletes in the November 29 release. They
remain a first art pass and do not reproduce every detail of the approved
illustrated concept. Physical TV/browser appearance still needs device review.

## Source and license

Legacy VRoid Studio 0.14.0 `HairSample_Male` and `HairSample_Female`, by
pixiv / VRoid Project. Both source VRM files explicitly declare
`extensions.VRM.meta.licenseName: CC0`, with modification, redistribution and
commercial use allowed. These are the **legacy** CC0 hair samples, not the
modern sample avatars with different terms.

- Creator's explicit CC0 list:
  https://vroid.pixiv.help/hc/en-us/articles/4402614652569
- Archived files and version explanation:
  https://opengameart.org/content/vroid-studio-cc0-models
- Male archive: https://opengameart.org/sites/default/files/hairsample_male.zip
  SHA256 `ba87440272b157a443dbe2cddb375eb175bce3586a45a84779bb018a5e730129`
- Female archive: https://opengameart.org/sites/default/files/hairsample_female.zip
  SHA256 `e00fc6618d37e03c501025a34fe599a0f0c9a3d2260415c26b194197def5bbe4`
- CC0: https://creativecommons.org/publicdomain/zero/1.0/

Original VRMs preserved in `vendor/`. No commercial assets purchased.
Base anatomy, faces, expression morphs, hair, skin maps and skeletons are adapted
from the above sources; they are not claimed as original modeling.

## Adaptation

Athletic shoulder proportions, separate short-sleeve jerseys and shorts,
modeled collar/cuff/hem trim, team panels, geometric jersey numbers and lettering,
hair colors, skin weight transfer, and native Blender cel-material studies.
The female hairstyle replaces the source's twin tails/cat ears with the male
sample's short fringe and a repositioned, textured group of the source's hair
strands. The fitted source scalp is recolored beneath the alpha strands.
Facial geometry narrows the eyes and jaw; the male iris is recolored amber.
The neck is reshaped, and court trainers have modeled soles, tongues, laces and
heel loops. Uniforms have anti-aliased 1024 px team panels, woven color detail,
modeled folds, shoulder trim and open collars.
Clothing subdivision and thickness are baked before export; humanoid armatures
and facial morphs stay live. Non-facial meshes are batched by material, reducing
each athlete from over 50 skinned render parts to 16–19.
The GLBs retain standard glTF PBR materials and facial morph targets. Blender's
Shader-to-RGB review differs from the game's MeshToonMaterial and four-step light
gradient. Neither native render establishes actual browser/TV shader appearance.

## Game integration

Open `/volley-solo` or choose Beach Rally in the party picker.
The game loads `public/volley-assets/anime-athlete-{male,female}.glb`, copied by
the asset builder. Anime models are now the default; `?models=standard` is a
development comparison path for the old assets.
The existing source/player pin deployment workflow still applies.

The renderer maps VRoid's humanoid bones, corrects forward orientation, calibrates
each hand's actual finger axes, and uses the existing six-action presentation.
Semantic facial targets drive blinks, contact expressions and point reactions.
Physics and the phone controls remain on their existing paths.

## Rebuild

From the repository root, using Blender 4.5:

`blender --background --python-exit-code 1 --python scripts/build-volley-anime.py`

Then optimize embedded runtime maps (geometry and skin buffers stay unchanged):
`node scripts/optimize-volley-assets.mjs --anime`
This updates both `public/volley-assets` and `exports/` to identical bytes.
Runtime maps are at most 1024 px; the packed source retains authoring maps.

Additional native inspection views:
`blender --background --python-exit-code 1 --python scripts/render-volley-anime-action.py`

Export verification: `node test/volley-anime-assets.mjs`. This parses both real
GLBs, checks retained facial shapes, independently cloned bones, bounded deformed
vertices, six retargeted actions, hand calibration, actual point expressions,
and matching runtime asset bytes. It is not a visual-quality or TV/browser
performance test.

- `anime-athletes.blend`: packed editable source with both athletes and lighting.
- `exports/anime-athlete-{male,female}.glb`: separate rigged rest-pose models.
- `dist/anime-*.png`: native Blender review renders, not game screenshots.

The scene export fixture also accepts `--anime`. Its native Blender render uses
the actual runtime-deformed geometry, but separate Blender lighting and material
handling. It omits labels and instanced dust and is not a browser screenshot.

## Remaining art work

These models do not yet match the concept illustration's quality. The faces
retain some of the VRoid base shape, the ponytail is adapted from another
hairstyle, and textile folds/trim still need dedicated art refinement.
Sleeve weights also need more refinement for extreme
overhead poses. Numerical deformation checks do not certify those visual details.
Do not present these as final production characters or automatically switch the
game over to them because an export test passes.
