import { Document, NodeIO } from "@gltf-transform/core";

const out = process.argv[2];
const doc = new Document();
const buffer = doc.createBuffer();
const segments = 64;
const positions = [];
const indices = [];
for (let i = 0; i <= segments; i++) {
  const a = (i / segments) * Math.PI * 2;
  positions.push(Math.cos(a), Math.sin(a), 0.05, Math.cos(a), Math.sin(a), -0.05);
}
for (let i = 0; i < segments; i++) {
  const k = i * 2;
  indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
}
const pos = doc.createAccessor().setType("VEC3").setArray(new Float32Array(positions)).setBuffer(buffer);
const idx = doc.createAccessor().setType("SCALAR").setArray(new Uint32Array(indices)).setBuffer(buffer);
const mat = doc.createMaterial("brass").setBaseColorFactor([0.78, 0.59, 0.24, 1]).setMetallicFactor(0.8).setRoughnessFactor(0.4);
const prim = doc.createPrimitive().setAttribute("POSITION", pos).setIndices(idx).setMaterial(mat);
const mesh = doc.createMesh("reel-test").addPrimitive(prim);
doc.createScene().addChild(doc.createNode("reel-test").setMesh(mesh));
await new NodeIO().write(out, doc);
console.log("wrote", out);
