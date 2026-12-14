"""
Importa un monoplaza F1 profesional (CC BY), aplica paleta STEM Racing y exporta GLB.
"""

from __future__ import annotations

from pathlib import Path

import bmesh
import bpy
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "frontend" / "public" / "models" / "f1-pro.glb"
OUT = ROOT / "frontend" / "public" / "models" / "stem-racing-f1.glb"

MAGENTA = (0.79, 0.002, 0.205, 1.0)
GOLD = (0.988, 0.737, 0.0, 1.0)


def set_base(mat: bpy.types.Material, color, metal=0.2, rough=0.32) -> None:
    if not mat.use_nodes:
        mat.use_nodes = True
    bsdf = next((n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED"), None)
    if not bsdf:
        return
    bsdf.inputs["Base Color"].default_value = color
    if "Metallic" in bsdf.inputs:
        bsdf.inputs["Metallic"].default_value = metal
    if "Roughness" in bsdf.inputs:
        bsdf.inputs["Roughness"].default_value = rough
    # Desconectar texturas de color para forzar tinte de marca
    links = mat.node_tree.links
    base_in = bsdf.inputs["Base Color"]
    for link in list(base_in.links):
        links.remove(link)
    bsdf.inputs["Base Color"].default_value = color


def attach_body_decals() -> None:
    """Repartir las seis mallas globales de vinilos entre sus paneles originales."""
    root = bpy.data.objects["GLTF_SceneRootNode_2"]
    shared = next(part for part in root.children if "3dsimed" in part.name.lower())
    vertices, triangles, owners = [], [], []
    for part in root.children:
        if part == shared:
            continue
        for obj in part.children_recursive:
            if obj.type != "MESH" or "DECAL" in obj.active_material.name.upper():
                continue
            base = len(vertices)
            world = obj.matrix_world
            vertices.extend(world @ v.co for v in obj.data.vertices)
            for face in obj.data.polygons:
                triangles.append(tuple(base + i for i in face.vertices))
                owners.append(part)

    surface = BVHTree.FromPolygons(vertices, triangles, all_triangles=True)
    for decal in list(shared.children_recursive):
        if decal.type != "MESH":
            continue
        world = decal.matrix_world.copy()
        panels = []
        for face in decal.data.polygons:
            _, _, index, _ = surface.find_nearest(world @ face.center)
            panels.append(owners[index])
        # Conservar las UV y la posición original, cambiando solo el padre de cada sección.
        for panel in dict.fromkeys(panels):
            section = decal.copy()
            section.data = decal.data.copy()
            bm = bmesh.new()
            bm.from_mesh(section.data)
            remove = [face for face in bm.faces if panels[face.index] != panel]
            bmesh.ops.delete(bm, geom=remove, context="FACES")
            bm.to_mesh(section.data)
            bm.free()
            bpy.context.collection.objects.link(section)
            section.parent = panel
            section.matrix_world = world
        bpy.data.objects.remove(decal, do_unlink=True)


def main() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(SRC))

    attach_body_decals()

    for mat in bpy.data.materials:
        name = mat.name.upper()
        # Mantener las texturas originales de neumáticos, llantas, carbono y logotipos.
        if name == "FERRARI_PAINT":
            set_base(mat, MAGENTA, metal=0.38, rough=0.31)
        elif name == "FERRARI_NUMBER_16_DECAL":
            set_base(mat, GOLD, metal=0.2, rough=0.35)
        elif name == "TIRE_SIDES":
            bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
            bsdf.inputs["Roughness"].default_value = 0.65

    # Ocultar variantes Miami duplicadas si existen
    for obj in bpy.data.objects:
        if "miami" in obj.name.lower():
            obj.hide_render = True
            obj.hide_viewport = True
            obj.hide_set(True)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=str(OUT),
        export_format="GLB",
        use_selection=False,
        export_apply=True,
        export_image_format="WEBP",
        export_yup=True,
    )
    print(f"Exported branded F1: {OUT}")


if __name__ == "__main__":
    main()
