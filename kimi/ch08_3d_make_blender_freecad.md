---
title: "Ch.08 网页版 3D Make 实战 · 做一盏能折叠的台灯"
description: "从 Kimi 网页版 3D Make 生成可交互的台灯样机，锁定视角比较底座占地、检查转轴和手机操作，把对照图放回 PPT，并练习 Blender 与 FreeCAD。"
lastUpdated: 2026-12-29
---

[返回 Kimi 专页](/kimi/) | [上一章 · Kimi PPT](/kimi/ch07_kimi_slides_decks) | [下一章 · 私有化部署](/kimi/ch09_vllm_self_hosting_saas)

# Ch.08 网页版 3D Make 实战 · 做一盏能折叠的台灯

[第 7 章](/kimi/ch07_kimi_slides_decks)的评审稿里，12 人中有 8 人嫌底座占地方。会上有人问「直径从 18 厘米缩到 14 厘米，桌上到底能空出多少地方？」这次做一个**能切换方案的网页**。先用俯视图比较占地，再转到侧面检查折叠动作。

## 8.1 先选「3D 网页」，再描述动作

打开 [Kimi 网页版 3D Make](https://www.kimi.com/make3d)，也可以从首页侧栏或输入框下方进入。点「选择类型」，按用途决定交付形式。

| 选择 | 适合用来做什么 | 先检查什么 |
| --- | --- | --- |
| 3D 网页 | 给评审人切换底座、旋转视角、拖动灯臂 | 交互是否有效，手机上能否操作 |
| 3D 建模 | 继续修改灯罩比例或转轴结构 | 说明需要的格式，在目标软件里试开并核对尺寸 |
| 3D 打印 | 准备样件文件 | 在切片软件检查单位、壁厚、连接与设备兼容性 |

本例选「3D 网页」。若有草图，点「+」上传，把底座圆心、转轴和灯头标出来。没有草图可直接粘贴以下要求。生成和修改会消耗额度，先做能比较的简模，再决定是否细化材质。

```text
为硬件评审做一个折叠台灯交互网页。用浅灰桌面，每格 2 厘米。
深蓝支柱，橙色转轴离桌面 15 厘米。灯臂长 14 厘米，末端为暖白灯罩。
圆形底座 A 直径 18 厘米，B 直径 14 厘米。默认 A，灯臂相对竖直方向为 45°。
切换 A/B 只改底座直径和面积读数。保持圆心、标尺、相机和灯臂角度。
拖动旋转视角，滚轮或双指缩放。滑块从 15° 到 105°，灯臂绕转轴转动。
提供正交俯视和复位。复位恢复 A、45° 和初始视角。手机控件放在画面下方。
```

## 8.2 先在书里试一遍

下面是蓝皮书自制的交互参照，方便对照 Kimi 的生成结果。先点「俯视」，切换 A、B，再点「复位」并拖动滑块。**保存 PNG** 可以把当前视角带回评审稿。

<!--@include: @/.vitepress/labs/lamp.md-->

如果在读 PDF，可以打开[在线样机](https://book.pmer.cn/kimi/ch08_3d_make_blender_freecad#lamp)，也可以在方格纸上画两个同心圆。每格代表 2 厘米，A 的直径跨 9 格，B 跨 7 格。两侧各收进 1 格。

| 操作 | 通过条件 | 出错时先查 |
| --- | --- | --- |
| 切俯视，A 换成 B | 直径从 9 格变成 7 格，格子本身一样大 | 相机是否自动缩放，半径是否误用了直径 |
| 先拖到 75° 再切换底座 | 仍显示 75°，灯臂和转轴都留在原位 | 切换时是否重建了整个场景 |
| 侧面拖到 15° 和 105° | 转轴固定，灯头沿圆弧移动 | 旋转中心是否放在灯臂中点 |
| 手机缩放、拖滑块再复位 | 操作滑块时相机不动，复位恢复 A 和 45° | 触摸事件是否同时交给画布和滑块 |

## 8.3 修好一次错误，把图放回 PPT

假设两张截图里的底座看起来一样大，先数格子。如果都占 9 格，查尺寸参数。如果分别是 9 格和 7 格，但截图中两个圆几乎一样大，检查相机和截图裁剪。给 Kimi 的下一条要求可以写得很具体。

```text
只修复切换底座时画面跳动的问题。保留灯臂角度、颜色和所有控件。
使用同一台正交相机、固定的视口和网格。只更新底座，不要重新居中或自动适配。
俯视时 A 应跨 9 格、B 跨 7 格。切换前后中心点和每格的像素宽度都应相同。
```

只比较圆形底座的投影。A 的半径是 9 厘米，B 是 7 厘米。可以用 Python 独立核算页面上的数字。

```python
from math import pi
a, b = (pi * (d / 2) ** 2 for d in (18, 14))
print(f"A {a:.1f} cm² | B {b:.1f} cm²")
print(f"{a-b:.1f} cm² | {(1-b/a):.1%}")
```

输出应为 254.5 和 153.9 平方厘米，相差约 100.5 平方厘米，减少约 **39.5%**。用未四舍五入的面积相减。若先把两项保留一位小数再相减，得到的会是 100.6。

1. 复位后点「俯视」，分别保存 A 和 B。两张图保持等宽，别单独裁去留白。
2. 回到第 7 章的第 3 页，上传两图，要求「仅替换左侧图位。标明 A 直径 18 厘米、B 直径 14 厘米。保留右侧转轴风险和其他页面」。
3. 推荐图注为「B 的圆形底座占地约少 39.5%，抗倾倒表现待实测」。这个比例不代表整张桌面节省了 39.5%，也不能推出灯具稳定性。现场网页打不开时，仍可用这两张图完成讲解。

## 8.4 进阶练习 · 检查转轴与离线模型

如果拿到了 Three.js 源码，先找转轴节点。只让灯臂和灯头跟随转轴旋转。以 Y 轴向上、灯臂初始竖直为例，转轴在 (0, 15, 0)，灯头相对转轴的局部坐标是 (0, 14, 0)。绕 Z 轴转动时，灯头到转轴的距离应恒为 14。下面的代码可以独立用 Node.js 运行，核对关键帧坐标。

```js
for (const degrees of [15, 45, 75, 105]) {
  const theta = degrees * Math.PI / 180
  const x = 14 * Math.sin(theta)
  const y = 15 + 14 * Math.cos(theta)
  console.log(degrees, x.toFixed(2), y.toFixed(2), Math.hypot(x, y - 15).toFixed(2))
}
```

### 用 Blender 批量出预览图

要在同一相机下渲染静态图，可以先用下面的独立地形示例验证本机渲染环境。保存为 `blender_scene_check.py`，在空目录执行 `blender --background --python blender_scene_check.py`。确认生成 `preview_render.png` 后，再用自己的场景替换地形。比较不同版本时保留同一机位和分辨率。

```python
# blender_scene_check.py — 无头构建基础地形+水体+太阳光并输出渲染预览
# 运行命令: blender --background --python blender_scene_check.py
from pathlib import Path
import bpy
import math

bpy.ops.wm.read_factory_settings(use_empty=True)

# 1. 创建程序化微地形平面
bpy.ops.mesh.primitive_grid_add(x_subdivisions=48, y_subdivisions=48, size=12.0, location=(0, 0, 0))
terrain = bpy.context.active_object
terrain.name = "CanyonTerrain"
for v in terrain.data.vertices:
    x, y = v.co.x, v.co.y
    canyon = abs(x) * 0.45
    ripple = 0.25 * math.sin(x * 1.1) * math.cos(y * 0.9)
    v.co.z = max(-0.4, canyon + ripple - 1.2)

# 2. 创建水面平面
bpy.ops.mesh.primitive_plane_add(size=12.0, location=(0, 0, -0.25))
water = bpy.context.active_object
water.name = "StreamSurface"

# 3. 布置主光与相机
bpy.ops.object.light_add(type="SUN", location=(6, -6, 10))
sun = bpy.context.active_object
sun.data.energy = 3.5
sun.rotation_euler = (math.radians(48), math.radians(15), math.radians(32))

bpy.ops.object.camera_add(location=(0, -9.5, 4.2), rotation=(math.radians(68), 0, 0))
bpy.context.scene.camera = bpy.context.active_object

# 4. 渲染低采样快速审图 PNG 供 MoonViT-V2 视觉核验
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 24
scene.render.resolution_x = 960
scene.render.resolution_y = 540
scene.render.filepath = str(Path.cwd() / "preview_render.png")
bpy.ops.render.render(write_still=True)
```

### 用 FreeCAD 预检参数

另一个练习来自[配套叶轮脚本](https://github.com/aipmer/kimi-blue-book/blob/main/examples/kimi-k3-kit/scripts/freecad_turbine_blade.py)。进入示例仓库根目录，使用普通 Python 先检查参数。12 片叶片的角度间隔应为 30°，改成 16 片后应为 22.5°。

```bash
python3 examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --dry-run --blades 12 --hub-radius 28 --outer-radius 85 --pitch-deg 28

# 以下两项需要 FreeCAD 环境
freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.step

freecadcmd examples/kimi-k3-kit/scripts/freecad_turbine_blade.py \
  --blades 12 --hub-radius 28 --outer-radius 85 --out turbine_rotor.stl
```

`--dry-run` 只计算参数。需要实体文件时再在支持 FreeCAD Python 模块的环境中导出 STEP 或 STL。切片前另查实体闭合、厚度和装配间隙。

进一步阅读 [3D Make 官方教程](https://www.kimi.com/academy/3d-tutorial-no-cta) · [PMER 的网页样机练习](https://pmer.cn/ai/tools/kimi/#make3d)

[返回 Kimi 专页](/kimi/) | [上一章 · Kimi PPT](/kimi/ch07_kimi_slides_decks) | [下一章 · 私有化部署](/kimi/ch09_vllm_self_hosting_saas)
