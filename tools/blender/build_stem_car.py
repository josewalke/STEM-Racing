"""
STEM Racing Spain — monoplaza modular (piezas separadas) → GLB
Uso: blender --background --python build_stem_car.py
"""

from __future__ import annotations

import math
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "frontend" / "public" / "models" / "stem-racing-car.glb"

# Paleta oficial
MAGENTA = (0.902, 0.0, 0.494, 1.0)
ORANGE = (0.929, 0.427, 0.02, 1.0)
GOLD = (0.988, 0.737, 0.0, 1.0)
WHITE = (0.92, 0.92, 0.94, 1.0)
CARBON = (0.04, 0.04, 0.05, 1.0)
RIM = (0.75, 0.75, 0.78, 1.0)


def clear_scene() -> None:
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for block in (bpy.data.meshes, bpy.data.materials, bpy.data.collections):
        for item in list(block):
            block.remove(item)


def mat(name: str, color: tuple[float, float, float, float], metal=0.15, rough=0.35):
    m = bpy.data.materials.new(name=name)
    m.use_nodes = True
    bsdf = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = color
    # Blender 4.x renames some sockets; try both
    for key, val in (("Metallic", metal), ("Roughness", rough)):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = val
    return m


def link(obj: bpy.types.Object, material: bpy.types.Material) -> None:
    if obj.data.materials:
        obj.data.materials[0] = material
    else:
        obj.data.materials.append(material)


def mesh_cube(name: str, size=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return obj


def mesh_cylinder(name: str, radius=0.1, depth=0.1, loc=(0, 0, 0), rot=(0, 0, 0), verts=32):
    bpy.ops.mesh.primitive_cylinder_add(
        vertices=verts, radius=radius, depth=depth, location=loc, rotation=rot
    )
    obj = bpy.context.active_object
    obj.name = name
    return obj


def mesh_cone(name: str, radius1=0.2, depth=0.4, loc=(0, 0, 0), rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(
        vertices=24, radius1=radius1, radius2=0.02, depth=depth, location=loc, rotation=rot
    )
    obj = bpy.context.active_object
    obj.name = name
    return obj


def build() -> None:
    clear_scene()

    m_body = mat("BodyMagenta", MAGENTA, metal=0.25, rough=0.28)
    m_accent = mat("AccentOrange", ORANGE, metal=0.2, rough=0.32)
    m_gold = mat("AccentGold", GOLD, metal=0.45, rough=0.25)
    m_white = mat("BodyWhite", WHITE, metal=0.05, rough=0.4)
    m_carbon = mat("Carbon", CARBON, metal=0.55, rough=0.45)
    m_rim = mat("Rim", RIM, metal=0.85, rough=0.22)
    m_tire = mat("Tire", (0.02, 0.02, 0.02, 1.0), metal=0.0, rough=0.85)

    # ---- Chassis (base) ----
    chassis = mesh_cube("part_chassis", size=(0.55, 1.55, 0.16), loc=(0, 0, 0.22))
    link(chassis, m_body)

    # ---- Nose ----
    nose = mesh_cone(
        "part_nose",
        radius1=0.18,
        depth=0.7,
        loc=(0, 1.05, 0.2),
        rot=(math.radians(-90), 0, 0),
    )
    link(nose, m_white)

    # ---- Cockpit / halo ----
    cockpit = mesh_cube("part_cockpit", size=(0.36, 0.42, 0.22), loc=(0, 0.05, 0.4))
    link(cockpit, m_carbon)
    halo = mesh_cylinder(
        "part_halo",
        radius=0.2,
        depth=0.06,
        loc=(0, 0.12, 0.55),
        rot=(math.radians(90), 0, 0),
        verts=28,
    )
    link(halo, m_gold)

    # ---- Sidepods ----
    side_l = mesh_cube("part_sidepod_l", size=(0.22, 0.7, 0.22), loc=(-0.38, -0.05, 0.28))
    side_r = mesh_cube("part_sidepod_r", size=(0.22, 0.7, 0.22), loc=(0.38, -0.05, 0.28))
    link(side_l, m_body)
    link(side_r, m_body)

    # ---- Front wing ----
    wing_f = mesh_cube("part_wing_front", size=(0.95, 0.12, 0.04), loc=(0, 1.35, 0.1))
    link(wing_f, m_accent)
    end_fl = mesh_cube("part_endplate_fl", size=(0.04, 0.14, 0.18), loc=(-0.48, 1.35, 0.16))
    end_fr = mesh_cube("part_endplate_fr", size=(0.04, 0.14, 0.18), loc=(0.48, 1.35, 0.16))
    link(end_fl, m_carbon)
    link(end_fr, m_carbon)

    # ---- Rear wing ----
    wing_r = mesh_cube("part_wing_rear", size=(0.85, 0.1, 0.05), loc=(0, -0.95, 0.62))
    link(wing_r, m_accent)
    end_rl = mesh_cube("part_endplate_rl", size=(0.04, 0.16, 0.32), loc=(-0.42, -0.95, 0.5))
    end_rr = mesh_cube("part_endplate_rr", size=(0.04, 0.16, 0.32), loc=(0.42, -0.95, 0.5))
    link(end_rl, m_carbon)
    link(end_rr, m_carbon)
    pillar_l = mesh_cube("part_wing_pillar_l", size=(0.04, 0.04, 0.28), loc=(-0.18, -0.9, 0.42))
    pillar_r = mesh_cube("part_wing_pillar_r", size=(0.04, 0.04, 0.28), loc=(0.18, -0.9, 0.42))
    link(pillar_l, m_gold)
    link(pillar_r, m_gold)

    # ---- Engine cover / shark fin ----
    cover = mesh_cube("part_engine_cover", size=(0.28, 0.55, 0.2), loc=(0, -0.45, 0.4))
    link(cover, m_body)
    fin = mesh_cube("part_shark_fin", size=(0.03, 0.35, 0.22), loc=(0, -0.55, 0.55))
    link(fin, m_gold)

    # ---- Wheels (tire + rim) ----
    def wheel(tag: str, x: float, y: float):
        tire = mesh_cylinder(
            f"part_wheel_{tag}",
            radius=0.2,
            depth=0.14,
            loc=(x, y, 0.2),
            rot=(0, math.radians(90), 0),
            verts=36,
        )
        link(tire, m_tire)
        rim = mesh_cylinder(
            f"part_rim_{tag}",
            radius=0.12,
            depth=0.05,
            loc=(x + (0.02 if x > 0 else -0.02), y, 0.2),
            rot=(0, math.radians(90), 0),
            verts=24,
        )
        link(rim, m_rim)
        return tire, rim

    wheel("fl", -0.48, 0.85)
    wheel("fr", 0.48, 0.85)
    wheel("rl", -0.5, -0.7)
    wheel("rr", 0.5, -0.7)

    # Origin at ground center
    for obj in bpy.data.objects:
        obj.select_set(True)
    bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")

    # Parent empty for export root
    root = bpy.data.objects.new("STEMRacingCar", None)
    bpy.context.collection.objects.link(root)
    for obj in list(bpy.data.objects):
        if obj.name.startswith("part_"):
            obj.parent = root

    OUT.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUT),
        export_format="GLB",
        use_selection=False,
        export_apply=True,
        export_yup=True,
    )
    print(f"Exported: {OUT}")
    print("Parts:", [o.name for o in bpy.data.objects if o.name.startswith("part_")])


if __name__ == "__main__":
    build()
