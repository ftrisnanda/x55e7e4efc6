// Characters: Kancil (front + mirrored back, pose redrawn per quantized pose), Crocodile (two jaw states)
import * as THREE from 'three';
import * as A from './kancil-art.js';
import { cv } from './paper.js';
import { texOf } from './book.js';
import { cutMesh, blobShadow } from './cutmesh.js';
import { clamp } from './lib.js';

function dynPlane(c, h, ax, ay, side) {
  const t = texOf(c), w = h * c.width / c.height;
  const g = new THREE.PlaneGeometry(w, h); g.translate(w / 2 - ax * w, ay * h - h / 2, 0);
  const m = new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, alphaToCoverage: true, roughness: .85, side });
  const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true;
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5, side: THREE.DoubleSide });
  return { mesh, t };
}

export function makeKancil(H = .042) {
  const cF = cv(A.KAN_W, A.KAN_H), cB = cv(A.KAN_W, A.KAN_H);
  A.drawKancil(cF.getContext('2d'), {});
  A.drawKancil(cB.getContext('2d'), {}, true);
  const ay = 700 / A.KAN_H;
  const F = dynPlane(cF, H, .5, ay, THREE.FrontSide), B = dynPlane(cB, H, .5, ay, THREE.BackSide);
  F.mesh.castShadow = true;
  const root = new THREE.Group(), body = new THREE.Group(); body.add(F.mesh, B.mesh); root.add(body);
  const shadow = blobShadow(H * .32, .5);
  let key = '';
  return {
    root, body, shadow, H,
    pose(p) {
      const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 40) / 40 : v);
      if (k === key) return; key = k;
      A.drawKancil(cF.getContext('2d'), p); A.drawKancil(cB.getContext('2d'), p, true); F.t.needsUpdate = B.t.needsUpdate = true;
    },
    head(v = new THREE.Vector3()) { return v.set(0, H * .96, 0).applyMatrix4(body.matrixWorld); },
  };
}

// Crocodile: two cut-out cards (jaw closed / jaw open), toggled like the demo's whale
export function makeCroc(w = .045) {
  const c = cv(A.CROC_W, A.CROC_H), c2 = cv(A.CROC_W, A.CROC_H);
  A.drawCroc(c.getContext('2d'), { jaw: 0 }); A.drawCroc(c2.getContext('2d'), { jaw: 1 });
  const root = new THREE.Group();
  const h = w * A.CROC_H / A.CROC_W;
  const a = cutMesh({ c, w, h, ax: .5, ay: 1 }), b = cutMesh({ c: c2, w, h, ax: .5, ay: 1 });
  root.add(a, b); b.visible = false;
  const shadow = blobShadow(w * .4, .4);
  return { root, w, h, shadow, setJaw(open) { a.visible = !open; b.visible = !!open; } };
}
