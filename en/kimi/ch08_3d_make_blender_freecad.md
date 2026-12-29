---
title: "Ch.08 3D Make on the web · Build a folding desk lamp"
description: "Create an interactive desk lamp with Kimi 3D Make. Compare two bases at a fixed scale, test the hinge on mobile and bring the results back to PowerPoint."
lastUpdated: 2026-12-29
---

[Back to Kimi Hub](/en/kimi/) | [Prev · Kimi Slides](/en/kimi/ch07_kimi_slides_decks) | [Next · Self-hosting](/en/kimi/ch09_vllm_self_hosting_saas)

# Ch.08 3D Make on the web · Build a folding desk lamp

In [Chapter 7](/en/kimi/ch07_kimi_slides_decks), 8 of 12 testers found the base bulky. A reviewer asks how much desk space a 14 cm base would save over an 18 cm one. Build **one web scene with two options**. Compare footprints from above, then rotate the view to inspect the folding motion.

## 8.1 Choose the web option and describe the motion

Open [Kimi 3D Make](https://www.kimi.com/make3d) directly or from the sidebar or prompt area on the Kimi website. Pick a creation type based on the next step.

| Option | Use it for | What to check |
| --- | --- | --- |
| 3D web | Switching bases, rotating the view and folding the arm | Controls work on desktop and mobile |
| 3D modeling | Refining the shade or hinge | Specify a format and check dimensions in the target software |
| 3D printing | Preparing a prototype file | Check units, wall thickness, connections and device compatibility in a slicer |

Choose 3D web. If you have a sketch, mark the base center, hinge and lamp head, then attach it with the plus button. Otherwise start with the prompt below. Creation and revisions consume credits. Get the comparison working before refining materials.

```text
Build an interactive folding lamp for a hardware review. Use a light gray desk
with a 2 cm grid. Add a navy support, an orange hinge 15 cm above the desk,
a 14 cm arm and a warm white shade. Use circular bases A (18 cm diameter)
and B (14 cm). Start with A and an arm angle of 45 degrees from vertical.
Switching changes only the diameter and area readout. Keep the base centered.
Preserve the grid, camera and arm angle. Drag to orbit, scroll or pinch to zoom.
Add a 15–105 degree slider rotating the arm about the hinge, an orthographic
top view and a reset to A, 45 degrees and the initial view. Put controls below
the scene on phones.
```

## 8.2 Try the reference model

The Blue Book team built this example so you can check your own Kimi result. Select Top view and switch between A and B. Reset and drag the slider. **Save PNG** captures the current view for the deck.

<!--@include: @/.vitepress/labs/lamp.md-->

Reading the PDF? Open the [interactive model](https://book.pmer.cn/en/kimi/ch08_3d_make_blender_freecad#lamp) or draw two concentric circles on graph paper. Each square represents 2 cm. A spans nine squares and B spans seven. Each edge moves inward by one square.

| Action | Expected result | If it fails |
| --- | --- | --- |
| Switch A to B from above | Diameter drops from nine squares to seven. Grid spacing stays fixed. | Check auto-fit and radius versus diameter. |
| Set 75° and switch bases | The slider stays at 75° and the hinge stays put. | Check whether switching rebuilds the entire scene. |
| Sweep from 15° to 105° in side view | The head traces an arc around the fixed hinge. | Check for a pivot at the arm midpoint. |
| Zoom on a phone, move the slider and reset | Moving the slider leaves the camera still. Reset restores A at 45°. | Check for shared touch handlers on the canvas and slider. |

## 8.3 Fix one fault and return to the deck

If the bases look identical in the screenshots, count the grid squares. If both span nine squares, inspect the size parameter. If they span nine and seven but look equally wide, check the camera and image cropping. Ask for a targeted correction.

```text
Fix only the jump when switching bases. Keep the arm angle, palette and controls.
Use a single orthographic camera, a fixed viewport and a fixed grid.
Update the base without recentering or fitting the view to the model.
From above, A must span nine squares and B seven. Keep the same center
and pixel width per square in both states.
```

Measure only the circular footprint. The radii are 9 cm and 7 cm. Check the displayed values independently in Python.

```python
from math import pi
a, b = (pi * (d / 2) ** 2 for d in (18, 14))
print(f"A {a:.1f} cm² | B {b:.1f} cm²")
print(f"{a-b:.1f} cm² | {(1-b/a):.1%}")
```

Expect 254.5 and 153.9 cm². The difference is about 100.5 cm², a **39.5% reduction**. Compute the difference before rounding. Subtracting the displayed values gives 100.6 instead.

1. Reset and select Top view. Save A and B at equal widths. Keep the same margins around the images.
2. Attach both images to the Chapter 7 deck. Ask “Replace only the left image area on slide 3. Label A as 18 cm in diameter and B as 14 cm. Keep the hinge risk on the right and leave all other slides intact.”
3. Caption the pair “Base B occupies about 39.5% less area. Stability still needs a physical test.” The percentage refers to the base alone. It says nothing about the fraction of the whole desk saved or how easily the lamp tips. Keep the images for an offline demo.

## 8.4 Check the pivot and offline models

If you have Three.js source code, locate the hinge node. Only the arm and head should rotate with it. With Y up and an initially vertical arm, the pivot sits at (0, 15, 0) and the head starts at (0, 14, 0) relative to it. Rotation about Z must keep the head 14 cm from the hinge. Run this check independently in Node.js.

```js
for (const degrees of [15, 45, 75, 105]) {
  const theta = degrees * Math.PI / 180
  const x = 14 * Math.sin(theta)
  const y = 15 + 14 * Math.cos(theta)
  console.log(degrees, x.toFixed(2), y.toFixed(2), Math.hypot(x, y - 15).toFixed(2))
}
```

### Render previews in Blender

This separate terrain exercise checks your local rendering setup. Save it as `blender_scene_check.py` and run `blender --background --python blender_scene_check.py` in an empty directory. Once you have `preview_render.png`, substitute your own scene. Keep camera and resolution fixed across variants.

```python
# Run: blender --background --python blender_scene_check.py
from pathlib import Path
import bpy
import math

bpy.ops.wm.read_factory_settings(use_empty=True)

bpy.ops.mesh.primitive_grid_add(x_subdivisions=48, y_subdivisions=48, size=12.0, location=(0, 0, 0))
terrain = bpy.context.active_object
terrain.name = "CanyonTerrain"
for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    v.co.z = max(-0.4, abs(x) * 0.45 + 0.25 * math.sin(x * 1.1) * math.cos(y * 0.9) - 1.2)

bpy.ops.mesh.primitive_plane_add(size=12.0, location=(0, 0, -0.25))
bpy.context.active_object.name = "StreamSurface"

bpy.ops.object.light_add(type="SUN", location=(6, -6, 10))
sun = bpy.context.active_object
sun.data.energy = 3.5
sun.rotation_euler = (math.radians(48), math.radians(15), math.radians(32))

bpy.ops.object.camera_add(location=(0, -9.5, 4.2), rotation=(math.radians(68), 0, 0))
bpy.context.scene.camera = bpy.context.active_object

scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.filepath = str(Path.cwd() / "preview_render.png")
bpy.ops.render.render(write_still=True)
```

### Check parameters in FreeCAD

For a second exercise, use the [companion rotor script](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/freecad_turbine_blade.py) from the root of the example repository. Run the parameter check with standard Python. Twelve blades should be 30° apart. Changing the count to 16 should give 22.5°.

```bash
python3 examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --dry-run --blades 12 --hub-radius 28 --outer-radius 85 --pitch-deg 28

# Both exports require FreeCAD
freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.step

freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.stl
```

The `--dry-run` option only computes parameters. Export STEP or STL in an environment with the FreeCAD Python modules. Check solid closure, thickness and assembly clearance separately before slicing.

Further reading · [Official 3D Make guide](https://www.kimi.com/en/help/3d-make/3d-make-overview) · [PMER web prototype exercise](https://pmer.cn/en/ai/tools/kimi/#make3d)

[Back to Kimi Hub](/en/kimi/) | [Prev · Kimi Slides](/en/kimi/ch07_kimi_slides_decks) | [Next · Self-hosting](/en/kimi/ch09_vllm_self_hosting_saas)
