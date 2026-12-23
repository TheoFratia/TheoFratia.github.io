/**
 * Réunit l'avatar et ses animations dans un seul fichier compact :
 * src/assets/3d/avatar.glb + *.fbx (11,4 Mo) -> src/assets/3d/avatar-anime.glb
 *
 * Chaque FBX de Mixamo contient une copie du personnage : on n'en garde que
 * les mouvements des os. À relancer seulement si un modèle source change :
 *   npm i --no-save @gltf-transform/core @gltf-transform/extensions \
 *     @gltf-transform/functions meshoptimizer sharp
 *   node scripts/build-avatar.mjs
 */
import { readFileSync } from "node:fs";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { dedup, meshopt, prune, resample, textureCompress, weld } from "@gltf-transform/functions";
import { MeshoptDecoder, MeshoptEncoder } from "meshoptimizer";
import sharp from "sharp";

const DIR = process.argv[2] ?? "src/assets/3d";
const OUT = process.argv[3] ?? `${DIR}/avatar-anime.glb`;
const CLIPS = {
  Neutral: "Neutral Idle",
  Slip: "Edge Slip",
  Waving: "Waving",
  Talking: "Talking",
  Yelling: "Yelling",
  Stance: "Offensive Idle",
};

// Le strict nécessaire pour que FBXLoader accepte de tourner hors navigateur
globalThis.window = globalThis;
globalThis.document = {
  createElementNS: () => ({ addEventListener() {}, removeEventListener() {} }),
};
console.warn = () => {};
const { FBXLoader } = await import("three/examples/jsm/loaders/FBXLoader.js");

await MeshoptDecoder.ready;
await MeshoptEncoder.ready;
const io = new NodeIO()
  .registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({
    "meshopt.decoder": MeshoptDecoder,
    "meshopt.encoder": MeshoptEncoder,
  });
const doc = await io.read(`${DIR}/avatar.glb`);
const root = doc.getRoot();
const buffer = root.listBuffers()[0];
const bones = new Map(root.listNodes().map((node) => [node.getName(), node]));

for (const [name, file] of Object.entries(CLIPS)) {
  const { buffer: data, byteOffset, byteLength } = readFileSync(`${DIR}/${file}.fbx`);
  const fbx = new FBXLoader().parse(data.slice(byteOffset, byteOffset + byteLength), "");
  const animation = doc.createAnimation(name);

  for (const { name: path, times, values } of fbx.animations[0].tracks) {
    const [bone, property] = path.replace("mixamorig", "").split(".");
    const node = bones.get(bone);
    if (!node) continue;
    const accessor = (array, type) =>
      doc.createAccessor().setArray(new Float32Array(array)).setType(type).setBuffer(buffer);
    const isRotation = property === "quaternion";
    const sampler = doc
      .createAnimationSampler()
      .setInput(accessor(times, "SCALAR"))
      .setOutput(accessor(values, isRotation ? "VEC4" : "VEC3"));
    animation
      .addSampler(sampler)
      .addChannel(
        doc
          .createAnimationChannel()
          .setTargetNode(node)
          .setTargetPath(isRotation ? "rotation" : "translation")
          .setSampler(sampler)
      );
  }
}

await doc.transform(
  dedup(),
  weld(),
  resample({ tolerance: 4e-4 }),
  prune({ keepLeaves: true }),
  textureCompress({ encoder: sharp, targetFormat: "webp", resize: [1024, 1024], quality: 82 }),
  meshopt({ encoder: MeshoptEncoder, level: "high" })
);
await io.write(OUT, doc);
