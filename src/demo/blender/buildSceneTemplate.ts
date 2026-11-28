/**
 * Generates a self-contained Blender 3.6 / 4.x Python scene builder script.
 * Works both interactively inside Blender (Scripting -> Run Script) AND
 * headlessly via CLI for future Option C server-side `.blend` export:
 *   blender -b --factory-startup --python build_scene.py -- --out card.blend --pack
 */
export function generateBuildScenePy(): string {
  return `#!/usr/bin/env python3
"""
MintHolo — Automated Blender Scene Builder (Blender 3.6 LTS & 4.x compatible)

Usage (Interactive in Blender):
  1. Unzip this archive.
  2. Open Blender -> Scripting workspace -> Open 'build_scene.py' -> Run Script.

Usage (CLI / Headless .blend Export — Option C compatible):
  blender --background --factory-startup --python build_scene.py -- \\
    --manifest scene_manifest.json --out card.blend --pack
"""

import argparse
import json
import math
import os
import sys
import bpy
import bmesh
from mathutils import Vector


def parse_args():
    argv = sys.argv
    if "--" in argv:
        argv = argv[argv.index("--") + 1 :]
    else:
        argv = []
    parser = argparse.ArgumentParser(description="Build MintHolo 3D holographic card scene")
    parser.add_argument("--manifest", default="scene_manifest.json", help="Path to scene_manifest.json")
    parser.add_argument("--out", default="", help="Optional output .blend path for headless save")
    parser.add_argument("--pack", action="store_true", help="Pack all external textures into .blend")
    return parser.parse_args(argv)


def resolve_base_dir():
    try:
        return os.path.dirname(os.path.abspath(__file__))
    except NameError:
        if bpy.context.space_data and getattr(bpy.context.space_data, "text", None):
            fp = bpy.context.space_data.text.filepath
            if fp:
                return os.path.dirname(os.path.abspath(fp))
        return os.getcwd()


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def set_bsdf_input(bsdf, candidate_names, value):
    for name in candidate_names:
        if name in bsdf.inputs:
            bsdf.inputs[name].default_value = value
            return bsdf.inputs[name]
    return None


def get_bsdf_input(bsdf, candidate_names):
    for name in candidate_names:
        if name in bsdf.inputs:
            return bsdf.inputs[name]
    return None


def create_color_mix(nt, blend_type, factor=None, location=(0, 0)):
    """Create a ShaderNodeMix in RGBA mode and return (node, fac_in, a_in, b_in, res_out)."""
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.blend_type = blend_type
    mix.location = location
    fac_in = mix.inputs[0]
    if factor is not None:
        fac_in.default_value = factor
    rgba_ins = [s for s in mix.inputs if s.type == "RGBA"]
    rgba_outs = [s for s in mix.outputs if s.type == "RGBA"]
    return mix, fac_in, rgba_ins[0], rgba_ins[1], rgba_outs[0]


def load_image(base_dir, rel_path, colorspace="sRGB"):
    if not rel_path:
        return None
    full = os.path.join(base_dir, rel_path)
    if not os.path.exists(full):
        print(f"[MintHolo] Texture not found: {full}")
        return None
    img = bpy.data.images.load(full, check_existing=True)
    try:
        img.colorspace_settings.name = colorspace
    except Exception:
        pass
    return img


def create_card_mesh(name, geom):
    """Build a beveled 63x88x0.35mm card mesh with 3 material slots (Front / Back / Edge)."""
    w = geom.get("widthMm", 63.0) / 1000.0
    h = geom.get("heightMm", 88.0) / 1000.0
    t = geom.get("thicknessMm", 0.35) / 1000.0
    r = min(geom.get("cornerRadiusMm", 3.0) / 1000.0, w * 0.25, h * 0.25)
    segs = max(4, int(geom.get("bevelSegments", 8)))

    hw, hh, ht = w * 0.5, h * 0.5, t * 0.5

    # Generate rounded rectangle perimeter points in XY plane (card faces +Y when stood up later)
    corners = [
        (hw - r, hh - r, 0.0, math.pi * 0.5),
        (-hw + r, hh - r, math.pi * 0.5, math.pi),
        (-hw + r, -hh + r, math.pi, math.pi * 1.5),
        (hw - r, -hh + r, math.pi * 1.5, math.pi * 2.0),
    ]
    pts = []
    for cx, cy, a0, a1 in corners:
        for i in range(segs + 1):
            a = a0 + (a1 - a0) * (i / segs)
            pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))

    bm = bmesh.new()
    front_verts = [bm.verts.new((x, y, ht)) for (x, y) in pts]
    back_verts = [bm.verts.new((x, y, -ht)) for (x, y) in pts]

    front_face = bm.faces.new(front_verts)
    front_face.material_index = 0

    back_face = bm.faces.new(list(reversed(back_verts)))
    back_face.material_index = 1

    n = len(pts)
    for i in range(n):
        j = (i + 1) % n
        edge_face = bm.faces.new((front_verts[j], front_verts[i], back_verts[i], back_verts[j]))
        edge_face.material_index = 2

    uv_layer = bm.loops.layers.uv.new("UVMap")
    for face in bm.faces:
        for loop in face.loops:
            co = loop.vert.co
            u = (co.x + hw) / w
            v = (co.y + hh) / h
            if face.material_index == 1:
                # Mirror U on back face so card back text reads properly
                u = 1.0 - u
            loop[uv_layer].uv = (u, v)

    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)

    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    # Stand the card upright facing -Y (towards camera)
    obj.rotation_euler = (math.pi * 0.5, 0.0, 0.0)
    obj.location = (0.0, 0.0, hh + 0.008)
    return obj


def build_front_material(base_dir, manifest):
    card = manifest["card"]
    tex = manifest["textures"]
    params = manifest["shaderParams"]
    family = card["shaderFamily"]

    mat = bpy.data.materials.new(name=f"MH_Front_{card['id']}")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    out.location = (900, 0)

    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.location = (560, 0)
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    # UV & View-dependent coordinates
    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    tex_coord.location = (-900, 0)

    geom_node = nt.nodes.new("ShaderNodeNewGeometry")
    geom_node.location = (-900, -260)

    layer_weight = nt.nodes.new("ShaderNodeLayerWeight")
    layer_weight.location = (-680, -320)
    layer_weight.inputs["Blend"].default_value = 0.35

    # Front Card Base Art
    front_node = nt.nodes.new("ShaderNodeTexImage")
    front_node.location = (-460, 260)
    front_img = load_image(base_dir, tex.get("front"), "sRGB")
    if front_img:
        front_node.image = front_img
    nt.links.new(tex_coord.outputs["UV"], front_node.inputs["Vector"])

    # Default coat & roughness
    set_bsdf_input(bsdf, ["Roughness"], params.get("baseRoughness", 0.28))
    set_bsdf_input(bsdf, ["Coat Weight", "Clearcoat"], params.get("coatWeight", 0.65))
    set_bsdf_input(bsdf, ["Coat Roughness", "Clearcoat Roughness"], params.get("coatRoughness", 0.07))

    if family == "MH_Basic":
        nt.links.new(front_node.outputs["Color"], bsdf.inputs["Base Color"])
        return mat

    # Optional Alpha Mask (Alpha = 1 -> holo active; Alpha = 0 -> protected character)
    mask_img = load_image(base_dir, tex.get("mask"), "Non-Color")
    if mask_img:
        mask_node = nt.nodes.new("ShaderNodeTexImage")
        mask_node.location = (-460, -20)
        mask_node.image = mask_img
        nt.links.new(tex_coord.outputs["UV"], mask_node.inputs["Vector"])
        mask_socket = mask_node.outputs["Alpha"]
    else:
        val_node = nt.nodes.new("ShaderNodeValue")
        val_node.location = (-460, -20)
        val_node.outputs[0].default_value = 0.75
        mask_socket = val_node.outputs[0]

    # Optional Etched Foil -> Bump relief
    foil_img = load_image(base_dir, tex.get("foil"), "Non-Color")
    if foil_img:
        foil_node = nt.nodes.new("ShaderNodeTexImage")
        foil_node.location = (-460, -300)
        foil_node.image = foil_img
        nt.links.new(tex_coord.outputs["UV"], foil_node.inputs["Vector"])

        bump = nt.nodes.new("ShaderNodeBump")
        bump.location = (220, -320)
        bump.inputs["Strength"].default_value = params.get("foilBumpStrength", 0.2)
        bump.inputs["Distance"].default_value = 0.0005
        nt.links.new(foil_node.outputs["Color"], bump.inputs["Height"])
        nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])

    # View-dependent Rainbow Diffraction Grating
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.location = (-460, -560)
    angle_rad = math.radians(params.get("rainbowAngleDeg", 133))
    mapping.inputs["Rotation"].default_value = (0.0, 0.0, angle_rad)
    nt.links.new(tex_coord.outputs["UV"], mapping.inputs["Vector"])

    # Combine UV band + view reflection for live rainbow shift on tilt
    vec_add = nt.nodes.new("ShaderNodeVectorMath")
    vec_add.location = (-260, -560)
    vec_add.operation = "ADD"
    nt.links.new(mapping.outputs["Vector"], vec_add.inputs[0])
    nt.links.new(tex_coord.outputs["Reflection"], vec_add.inputs[1])

    wave = nt.nodes.new("ShaderNodeTexWave")
    wave.location = (-60, -560)
    wave.wave_type = "BANDS"
    wave.bands_direction = "X" if family == "MH_RegularHolo" else "DIAGONAL"
    wave.inputs["Scale"].default_value = 4.5 if family == "MH_RegularHolo" else 2.8
    wave.inputs["Distortion"].default_value = 0.0
    nt.links.new(vec_add.outputs["Vector"], wave.inputs["Vector"])

    ramp = nt.nodes.new("ShaderNodeValToRGB")
    ramp.location = (130, -560)
    cr = ramp.color_ramp
    cr.interpolation = "LINEAR"
    if params.get("goldTint"):
        stops = [
            (0.0, (0.28, 0.18, 0.03, 1.0)),
            (0.32, (0.88, 0.68, 0.22, 1.0)),
            (0.55, (1.0, 0.94, 0.62, 1.0)),
            (0.80, (0.78, 0.54, 0.14, 1.0)),
            (1.0, (0.28, 0.18, 0.03, 1.0)),
        ]
    elif params.get("pastelRainbow"):
        stops = [
            (0.0, (0.95, 0.55, 0.72, 1.0)),
            (0.25, (0.98, 0.88, 0.55, 1.0)),
            (0.5, (0.55, 0.95, 0.78, 1.0)),
            (0.75, (0.56, 0.78, 0.98, 1.0)),
            (1.0, (0.82, 0.58, 0.96, 1.0)),
        ]
    else:
        stops = [
            (0.0, (0.97, 0.12, 0.26, 1.0)),
            (0.2, (0.95, 0.86, 0.12, 1.0)),
            (0.4, (0.14, 0.92, 0.54, 1.0)),
            (0.6, (0.10, 0.74, 0.94, 1.0)),
            (0.8, (0.74, 0.20, 0.95, 1.0)),
            (1.0, (0.97, 0.12, 0.26, 1.0)),
        ]
    while len(cr.elements) > 2:
        cr.elements.remove(cr.elements[-1])
    cr.elements[0].position, cr.elements[0].color = stops[0]
    cr.elements[1].position, cr.elements[1].color = stops[-1]
    for pos, col in stops[1:-1]:
        el = cr.elements.new(pos)
        el.color = col
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Fac"])

    holo_color_socket = ramp.outputs["Color"]

    # Optional Cosmos / Glitter texture modulation
    shared = tex.get("shared", {})
    if family == "MH_Cosmos" and shared.get("cosmosBottom"):
        c_img = load_image(base_dir, shared["cosmosBottom"], "sRGB")
        if c_img:
            c_tex = nt.nodes.new("ShaderNodeTexImage")
            c_tex.location = (130, -280)
            c_tex.image = c_img
            nt.links.new(tex_coord.outputs["UV"], c_tex.inputs["Vector"])
            _, _, mix_a, mix_b, mix_res = create_color_mix(nt, "MULTIPLY", 0.85, (330, -400))
            nt.links.new(holo_color_socket, mix_a)
            nt.links.new(c_tex.outputs["Color"], mix_b)
            holo_color_socket = mix_res

    elif family == "MH_GlitterSecret" and shared.get("glitter"):
        g_img = load_image(base_dir, shared["glitter"], "sRGB")
        if g_img:
            g_map = nt.nodes.new("ShaderNodeMapping")
            g_map.location = (-260, -820)
            g_map.inputs["Scale"].default_value = (4.0, 4.0, 1.0)
            nt.links.new(tex_coord.outputs["UV"], g_map.inputs["Vector"])
            g_tex = nt.nodes.new("ShaderNodeTexImage")
            g_tex.location = (-40, -820)
            g_tex.image = g_img
            nt.links.new(g_map.outputs["Vector"], g_tex.inputs["Vector"])
            _, _, mix_a, mix_b, mix_res = create_color_mix(nt, "SCREEN", 0.65, (330, -560))
            nt.links.new(holo_color_socket, mix_a)
            nt.links.new(g_tex.outputs["Color"], mix_b)
            holo_color_socket = mix_res

    # Blend Base Art + Masked Holographic Rainbow
    blend_mode = "ADD" if family in ("MH_RegularHolo", "MH_Cosmos") else "OVERLAY"
    _, base_fac, base_a, base_b, base_res = create_color_mix(nt, blend_mode, None, (330, 180))

    # Mask * intensity factor so holo modulates gracefully on foil regions
    mask_scale = nt.nodes.new("ShaderNodeMath")
    mask_scale.operation = "MULTIPLY"
    mask_scale.location = (110, 120)
    mask_scale.inputs[1].default_value = min(1.0, 0.55 * params.get("holoIntensity", 1.0))
    nt.links.new(mask_socket, mask_scale.inputs[0])

    nt.links.new(mask_scale.outputs["Value"], base_fac)
    nt.links.new(front_node.outputs["Color"], base_a)
    nt.links.new(holo_color_socket, base_b)
    nt.links.new(base_res, bsdf.inputs["Base Color"])

    # Metallic driven by Alpha Mask
    metal_mul = nt.nodes.new("ShaderNodeMath")
    metal_mul.operation = "MULTIPLY"
    metal_mul.location = (220, -40)
    metal_mul.inputs[1].default_value = params.get("metallic", 0.82)
    nt.links.new(mask_socket, metal_mul.inputs[0])
    nt.links.new(metal_mul.outputs["Value"], bsdf.inputs["Metallic"])

    # Subtle iridescent emission on masked foil regions so it pops in EEVEE & Cycles
    em_color = get_bsdf_input(bsdf, ["Emission Color", "Emission"])
    em_str = get_bsdf_input(bsdf, ["Emission Strength"])
    if em_color is not None and em_str is not None:
        nt.links.new(holo_color_socket, em_color)
        em_mul = nt.nodes.new("ShaderNodeMath")
        em_mul.operation = "MULTIPLY"
        em_mul.location = (330, -160)
        em_mul.inputs[1].default_value = 0.22 * params.get("holoIntensity", 1.0)
        nt.links.new(mask_socket, em_mul.inputs[0])
        nt.links.new(em_mul.outputs["Value"], em_str)

    return mat


def build_back_material(base_dir, manifest):
    mat = bpy.data.materials.new(name="MH_Card_Back")
    mat.use_nodes = True
    nt = mat.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    back_img = load_image(base_dir, manifest["textures"].get("back"), "sRGB")
    if back_img and bsdf:
        tex_node = nt.nodes.new("ShaderNodeTexImage")
        tex_node.location = (-360, 200)
        tex_node.image = back_img
        nt.links.new(tex_node.outputs["Color"], bsdf.inputs["Base Color"])
    if bsdf:
        set_bsdf_input(bsdf, ["Roughness"], 0.35)
        set_bsdf_input(bsdf, ["Coat Weight", "Clearcoat"], 0.3)
    return mat


def build_edge_material(manifest):
    mat = bpy.data.materials.new(name="MH_Card_Edge")
    mat.use_nodes = True
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        if manifest["shaderParams"].get("goldTint"):
            bsdf.inputs["Base Color"].default_value = (0.85, 0.69, 0.28, 1.0)
            set_bsdf_input(bsdf, ["Metallic"], 0.9)
            set_bsdf_input(bsdf, ["Roughness"], 0.22)
        else:
            bsdf.inputs["Base Color"].default_value = (0.82, 0.82, 0.84, 1.0)
            set_bsdf_input(bsdf, ["Metallic"], 0.15)
            set_bsdf_input(bsdf, ["Roughness"], 0.45)
    return mat


def setup_studio(card_obj, manifest):
    scene = bpy.context.scene
    scene.render.engine = manifest["scene"].get("engine", "CYCLES")
    if scene.render.engine == "CYCLES":
        scene.cycles.samples = 64
        scene.cycles.use_denoising = True

    # Dark archival world
    world = bpy.data.worlds.new("MintHolo_World")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.018, 0.020, 0.024, 1.0)
        bg.inputs["Strength"].default_value = 0.6

    # 3-Point Studio Area Lights
    if manifest["scene"].get("addStudioLights", True):
        lights = [
            ("MH_KeyLight", (0.14, -0.22, 0.18), (math.radians(62), 0, math.radians(32)), 18.0, (1.0, 0.97, 0.92), 0.14),
            ("MH_RimLight", (-0.16, 0.14, 0.16), (math.radians(68), 0, math.radians(-138)), 14.0, (0.82, 0.92, 1.0), 0.12),
            ("MH_FillLight", (-0.18, -0.20, 0.08), (math.radians(78), 0, math.radians(-40)), 6.0, (0.95, 0.96, 1.0), 0.22),
        ]
        for lname, loc, rot, energy, col, size in lights:
            ldata = bpy.data.lights.new(name=lname, type="AREA")
            ldata.energy = energy
            ldata.color = col
            ldata.size = size
            lobj = bpy.data.objects.new(name=lname, object_data=ldata)
            lobj.location = loc
            lobj.rotation_euler = rot
            bpy.context.collection.objects.link(lobj)

    # 85mm Product Camera
    if manifest["scene"].get("addCamera", True):
        cdata = bpy.data.cameras.new(name="MH_Camera")
        cdata.lens = 85.0
        cobj = bpy.data.objects.new(name="MH_Camera", object_data=cdata)
        cobj.location = (0.0, -0.26, card_obj.location.z)
        direction = card_obj.location - cobj.location
        cobj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
        bpy.context.collection.objects.link(cobj)
        scene.camera = cobj

    # Smooth 180-frame showcase tilt animation
    if manifest["scene"].get("addTurntableAnimation", True):
        frames = int(manifest["scene"].get("animationFrames", 180))
        scene.frame_start = 1
        scene.frame_end = frames
        keyframes = [
            (1, (math.pi * 0.5, 0.0, 0.0)),
            (int(frames * 0.25), (math.pi * 0.5 - math.radians(10), 0.0, math.radians(22))),
            (int(frames * 0.50), (math.pi * 0.5 + math.radians(8), 0.0, 0.0)),
            (int(frames * 0.75), (math.pi * 0.5 - math.radians(8), 0.0, math.radians(-22))),
            (frames, (math.pi * 0.5, 0.0, 0.0)),
        ]
        for frame, rot in keyframes:
            card_obj.rotation_euler = rot
            card_obj.keyframe_insert(data_path="rotation_euler", frame=frame)


def main():
    args = parse_args()
    base_dir = resolve_base_dir()
    manifest_path = args.manifest if os.path.isabs(args.manifest) else os.path.join(base_dir, args.manifest)

    with open(manifest_path, "r", encoding="utf-8") as f:
        manifest = json.load(f)

    clear_scene()

    card_name = f"MintHolo_{manifest['card']['id']}"
    card_obj = create_card_mesh(card_name, manifest["geometry"])
    card_obj.data.materials.append(build_front_material(base_dir, manifest))
    card_obj.data.materials.append(build_back_material(base_dir, manifest))
    card_obj.data.materials.append(build_edge_material(manifest))

    setup_studio(card_obj, manifest)

    if args.pack:
        bpy.ops.file.pack_all()

    if args.out:
        out_path = os.path.abspath(args.out)
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=out_path)
        print(f"[MintHolo] Saved native .blend scene to: {out_path}")
    else:
        print(f"[MintHolo] Built 3D scene for {card_name} ({manifest['card']['shaderFamily']}). Press Space to play tilt animation!")


if __name__ == "__main__":
    main()
`
}
