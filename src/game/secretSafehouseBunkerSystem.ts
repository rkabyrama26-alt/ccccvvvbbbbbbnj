import * as THREE from 'three';
import { SECRET_SAFEHOUSE_BUNKER, SECRET_SAFEHOUSE_SPEC } from './rules';

interface PooledAdvisorRig {
  group: THREE.Group;
  head: THREE.Mesh;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  phase: number;
  seated: boolean;
}

function createLuxuryRedBrickTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#9b241f';
    ctx.fillRect(0, 0, 256, 256);
    const brickH = 16;
    const brickW = 32;
    const tones = ['#a42721', '#8f1f1b', '#b22d26', '#97221d', '#7d1915'];
    for (let row = 0; row < 256 / brickH; row++) {
      const y = row * brickH;
      const shift = (row % 2) * (brickW * 0.5);
      for (let col = -1; col < 256 / brickW + 1; col++) {
        const x = col * brickW + shift;
        ctx.fillStyle = tones[(row * 5 + col * 3 + 16) % tones.length];
        ctx.fillRect(x + 1, y + 1, brickW - 2, brickH - 2);
      }
      ctx.fillStyle = '#d6c6b2';
      ctx.fillRect(0, y, 256, 1.5);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLuxuryTerracottaRoofTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#7e1a17';
    ctx.fillRect(0, 0, 256, 256);
    const stepY = 18;
    const stepX = 24;
    for (let row = 0; row < 256 / stepY + 1; row++) {
      const y = row * stepY;
      for (let col = 0; col < 256 / stepX + 1; col++) {
        const x = col * stepX;
        ctx.fillStyle = (row + col) % 2 === 0 ? '#a92b24' : '#8c201b';
        ctx.beginPath();
        ctx.roundRect(x + 1, y + 1, stepX - 2, stepY - 2, [0, 0, 8, 8]);
        ctx.fill();
      }
      ctx.fillStyle = 'rgba(20,4,4,0.35)';
      ctx.fillRect(0, y + stepY - 2, 256, 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTacticalOpsMapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#061523';
    ctx.fillRect(0, 0, 512, 512);
    // Concentric tactical radar range rings
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.35)';
    ctx.lineWidth = 2;
    for (let r = 64; r <= 230; r += 55) {
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 1;
    for (let p = 32; p < 512; p += 48) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(512, p);
      ctx.stroke();
    }
    // Central Iraq defense polygon
    ctx.fillStyle = 'rgba(16, 185, 129, 0.25)';
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 3;
    ctx.fillRect(216, 210, 80, 108);
    ctx.strokeRect(216, 210, 80, 108);
    // 10 concealed desert tunnel arcs radiating outward
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.72)';
    ctx.lineWidth = 2;
    const pts = [
      [152, 260], [134, 340], [108, 190], [104, 330], [74, 210],
      [64, 310], [202, 110], [132, 110], [78, 110], [148, 415],
    ];
    for (const [px, py] of pts) {
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(px + 20, py - 55, 256, 76);
      ctx.stroke();
      ctx.fillStyle = '#fbbf24';
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createServerRackFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090f18';
    ctx.fillRect(0, 0, 128, 256);
    for (let y = 10; y < 246; y += 18) {
      ctx.fillStyle = '#131d2c';
      ctx.fillRect(8, y, 112, 14);
      for (let x = 14; x < 104; x += 12) {
        const pick = (x * 7 + y * 3) % 11;
        ctx.fillStyle = pick < 5 ? '#22d3ee' : pick < 8 ? '#10b981' : pick === 9 ? '#f59e0b' : '#1e293b';
        ctx.fillRect(x, y + 4, 6, 4);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createConsoleScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#04101c';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 248, 120);
    // Left radar sweep circle
    ctx.beginPath();
    ctx.arc(54, 64, 38, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(54, 64);
    ctx.lineTo(82, 38);
    ctx.strokeStyle = '#10b981';
    ctx.stroke();
    // Right missile telemetry bars
    for (let i = 0; i < 10; i++) {
      const bx = 112 + (i % 5) * 26;
      const by = i < 5 ? 24 : 70;
      ctx.fillStyle = i % 3 === 0 ? '#f59e0b' : '#22d3ee';
      ctx.fillRect(bx, by, 18, 28);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class SecretSafehouseBunkerSystem {
  public readonly root = new THREE.Group();
  public readonly interiorGroup = new THREE.Group();
  public readonly screenMats: THREE.MeshBasicMaterial[] = [];

  private readonly safehouseLod: THREE.LOD;
  private readonly keyLight: THREE.PointLight;
  private readonly fillLight: THREE.PointLight;
  private readonly rimLight: THREE.PointLight;
  private readonly tacticalTableHolo: THREE.Mesh;
  private readonly holoRing: THREE.Mesh;
  private readonly advisors: PooledAdvisorRig[] = [];
  private readonly hatchRingMesh: THREE.Mesh;
  private readonly _mat4 = new THREE.Matrix4();
  private readonly _pos = new THREE.Vector3();
  private readonly _quat = new THREE.Quaternion();
  private readonly _euler = new THREE.Euler();
  private readonly _scale = new THREE.Vector3();

  constructor(bunkerFeedMats?: THREE.MeshBasicMaterial[]) {
    // 1. Luxury Red-Brick Mansion Exterior (Purely Residential Luxury, ZERO military markings)
    const sh = SECRET_SAFEHOUSE_SPEC;
    const baseY = 0.14;
    const wallThick = 0.44;
    const doorHalf = 1.45;

    const redBrickTex = createLuxuryRedBrickTexture();
    const redRoofTex = createLuxuryTerracottaRoofTexture();

    const redBrickMat = new THREE.MeshStandardMaterial({
      map: redBrickTex,
      roughness: 0.72,
      metalness: 0.06,
    });
    const terracottaRoofMat = new THREE.MeshStandardMaterial({
      map: redRoofTex,
      roughness: 0.56,
      metalness: 0.12,
    });
    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xf4eee4,
      roughness: 0.34,
      metalness: 0.12,
    });
    const travertineMat = new THREE.MeshStandardMaterial({
      color: 0xd9cbb8,
      roughness: 0.62,
      metalness: 0.05,
    });
    const brassGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a438,
      roughness: 0.24,
      metalness: 0.88,
    });
    const mahoganyMat = new THREE.MeshStandardMaterial({
      color: 0x4b1d17,
      roughness: 0.44,
      metalness: 0.14,
    });
    const luxuryGlassMat = new THREE.MeshStandardMaterial({
      color: 0x162432,
      roughness: 0.18,
      metalness: 0.78,
    });
    const warmLanternMat = new THREE.MeshBasicMaterial({ color: 0xffd584 });
    const hedgeMat = new THREE.MeshStandardMaterial({
      color: 0x24562b,
      roughness: 0.88,
      metalness: 0.02,
    });
    const innerFloorMat = new THREE.MeshStandardMaterial({
      color: 0x452b22,
      roughness: 0.68,
      metalness: 0.08,
    });
    const hatchSteelMat = new THREE.MeshStandardMaterial({
      color: 0x262b33,
      roughness: 0.48,
      metalness: 0.72,
    });

    const houseShellGroup = new THREE.Group();
    houseShellGroup.position.set(sh.x, 0, sh.z);
    houseShellGroup.rotation.y = sh.yaw;

    // Paved Travertine Courtyard & Marble Plinth Foundation
    const courtyardPad = new THREE.Mesh(
      new THREE.BoxGeometry(sh.w + 5.8, 0.14, sh.d + 6.4),
      travertineMat,
    );
    courtyardPad.position.set(0, 0.07, 0.5);
    courtyardPad.receiveShadow = true;
    houseShellGroup.add(courtyardPad);

    const marblePlinth = new THREE.Mesh(
      new THREE.BoxGeometry(sh.w + 0.5, 0.26, sh.d + 0.5),
      marbleMat,
    );
    marblePlinth.position.set(0, 0.15, 0);
    marblePlinth.receiveShadow = true;
    houseShellGroup.add(marblePlinth);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(sh.w, sh.h, wallThick), redBrickMat);
    backWall.position.set(0, baseY + sh.h * 0.5, -sh.d * 0.5 + wallThick * 0.5);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    houseShellGroup.add(backWall);

    for (const sx of [-1, 1]) {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, sh.h, sh.d), redBrickMat);
      sideWall.position.set(sx * (sh.w * 0.5 - wallThick * 0.5), baseY + sh.h * 0.5, 0);
      sideWall.castShadow = true;
      sideWall.receiveShadow = true;
      houseShellGroup.add(sideWall);
    }

    const frontWingW = Math.max(0.8, sh.w * 0.5 - doorHalf);
    for (const sx of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(frontWingW, sh.h, wallThick), redBrickMat);
      wing.position.set(
        sx * (doorHalf + frontWingW * 0.5),
        baseY + sh.h * 0.5,
        sh.d * 0.5 - wallThick * 0.5,
      );
      wing.castShadow = true;
      houseShellGroup.add(wing);
    }
    const lintelH = Math.max(0.85, sh.h - 2.6);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(doorHalf * 2 + 0.22, lintelH, wallThick), redBrickMat);
    lintel.position.set(0, baseY + 2.6 + lintelH * 0.5, sh.d * 0.5 - wallThick * 0.5);
    houseShellGroup.add(lintel);

    const pilasterGeo = new THREE.BoxGeometry(0.46, sh.h + 0.1, 0.46);
    const pilasterInst = new THREE.InstancedMesh(pilasterGeo, marbleMat, 4);
    const corners: ReadonlyArray<[number, number]> = [
      [-sh.w * 0.5 + 0.14, -sh.d * 0.5 + 0.14],
      [sh.w * 0.5 - 0.14, -sh.d * 0.5 + 0.14],
      [-sh.w * 0.5 + 0.14, sh.d * 0.5 - 0.14],
      [sh.w * 0.5 - 0.14, sh.d * 0.5 - 0.14],
    ];
    for (let c = 0; c < corners.length; c++) {
      this._pos.set(corners[c][0], baseY + sh.h * 0.5, corners[c][1]);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      pilasterInst.setMatrixAt(c, this._mat4);
    }
    houseShellGroup.add(pilasterInst);

    const cornice = new THREE.Mesh(new THREE.BoxGeometry(sh.w + 0.72, 0.34, sh.d + 0.72), marbleMat);
    cornice.position.set(0, baseY + sh.h + 0.12, 0);
    houseShellGroup.add(cornice);

    const goldBelt = new THREE.Mesh(new THREE.BoxGeometry(sh.w + 0.34, 0.12, sh.d + 0.34), brassGoldMat);
    goldBelt.position.set(0, baseY + sh.h * 0.54, 0);
    houseShellGroup.add(goldBelt);

    const mainRoof = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(sh.w, sh.d) * 0.78, 2.35, 4),
      terracottaRoofMat,
    );
    mainRoof.rotation.y = Math.PI * 0.25;
    mainRoof.scale.set(sh.w / Math.max(sh.w, sh.d), 1, sh.d / Math.max(sh.w, sh.d));
    mainRoof.position.set(0, baseY + sh.h + 1.45, 0);
    mainRoof.castShadow = true;
    houseShellGroup.add(mainRoof);

    const upperPavilion = new THREE.Mesh(
      new THREE.BoxGeometry(sh.w * 0.48, 1.85, sh.d * 0.44),
      redBrickMat,
    );
    upperPavilion.position.set(0, baseY + sh.h + 2.25, -0.2);
    upperPavilion.castShadow = true;
    houseShellGroup.add(upperPavilion);

    const upperPavilionRoof = new THREE.Mesh(
      new THREE.ConeGeometry(sh.w * 0.4, 1.35, 4),
      terracottaRoofMat,
    );
    upperPavilionRoof.rotation.y = Math.PI * 0.25;
    upperPavilionRoof.position.set(0, baseY + sh.h + 3.82, -0.2);
    houseShellGroup.add(upperPavilionRoof);

    const roofFinial = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), brassGoldMat);
    roofFinial.position.set(0, baseY + sh.h + 4.58, -0.2);
    houseShellGroup.add(roofFinial);

    const porchDepth = 2.05;
    const porchZ = sh.d * 0.5 + porchDepth * 0.5;
    const porchSlab = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.24, porchDepth + 0.35), marbleMat);
    porchSlab.position.set(0, 0.14, porchZ);
    porchSlab.receiveShadow = true;
    houseShellGroup.add(porchSlab);

    const porchCanopy = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.32, porchDepth + 0.55), marbleMat);
    porchCanopy.position.set(0, baseY + 2.9, porchZ);
    porchCanopy.castShadow = true;
    houseShellGroup.add(porchCanopy);

    const porchRoof = new THREE.Mesh(new THREE.ConeGeometry(2.75, 1.15, 4), terracottaRoofMat);
    porchRoof.rotation.y = Math.PI * 0.25;
    porchRoof.scale.set(1.2, 1, 0.72);
    porchRoof.position.set(0, baseY + 3.62, porchZ);
    houseShellGroup.add(porchRoof);

    const colGeo = new THREE.CylinderGeometry(0.17, 0.2, 2.75, 10);
    const capGeo = new THREE.BoxGeometry(0.46, 0.18, 0.46);
    const colInst = new THREE.InstancedMesh(colGeo, marbleMat, 4);
    const capInst = new THREE.InstancedMesh(capGeo, brassGoldMat, 4);
    const colOffsets: ReadonlyArray<[number, number]> = [
      [-1.85, sh.d * 0.5 + porchDepth - 0.1],
      [-1.12, sh.d * 0.5 + porchDepth - 0.1],
      [1.12, sh.d * 0.5 + porchDepth - 0.1],
      [1.85, sh.d * 0.5 + porchDepth - 0.1],
    ];
    for (let i = 0; i < 4; i++) {
      this._pos.set(colOffsets[i][0], baseY + 1.48, colOffsets[i][1]);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      colInst.setMatrixAt(i, this._mat4);

      this._pos.set(colOffsets[i][0], baseY + 2.78, colOffsets[i][1]);
      this._mat4.compose(this._pos, this._quat, this._scale);
      capInst.setMatrixAt(i, this._mat4);
    }
    houseShellGroup.add(colInst, capInst);

    const portalFrameL = new THREE.Mesh(new THREE.BoxGeometry(0.28, 2.65, 0.45), marbleMat);
    portalFrameL.position.set(-doorHalf + 0.08, baseY + 1.32, sh.d * 0.5 + 0.04);
    const portalFrameR = portalFrameL.clone();
    portalFrameR.position.x = doorHalf - 0.08;
    const portalArchTop = new THREE.Mesh(new THREE.BoxGeometry(doorHalf * 2 + 0.36, 0.34, 0.48), marbleMat);
    portalArchTop.position.set(0, baseY + 2.7, sh.d * 0.5 + 0.06);
    houseShellGroup.add(portalFrameL, portalFrameR, portalArchTop);

    for (const sx of [-1, 1]) {
      const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.38, 0.85), mahoganyMat);
      doorLeaf.position.set(sx * (doorHalf - 0.22), baseY + 1.22, sh.d * 0.5 - 0.45);
      houseShellGroup.add(doorLeaf);

      const lantern = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.34, 0.22), warmLanternMat);
      lantern.position.set(sx * (doorHalf + 0.45), baseY + 2.05, sh.d * 0.5 + 0.14);
      houseShellGroup.add(lantern);
    }

    const winGlassGeo = new THREE.BoxGeometry(1.28, 1.46, 0.14);
    const winTrimGeo = new THREE.BoxGeometry(1.52, 1.7, 0.1);
    const winGlassInst = new THREE.InstancedMesh(winGlassGeo, luxuryGlassMat, 8);
    const winTrimInst = new THREE.InstancedMesh(winTrimGeo, brassGoldMat, 8);
    const winY = baseY + sh.h * 0.58;
    const wxOff = sh.w * 0.31;
    const wzFace = sh.d * 0.5 + 0.05;
    const wxFace = sh.w * 0.5 + 0.05;
    const wzOff = sh.d * 0.25;
    const winSpecs: ReadonlyArray<[number, number, number, number]> = [
      [-wxOff, winY, wzFace, 0],
      [wxOff, winY, wzFace, 0],
      [-wxOff, winY, -wzFace, 0],
      [wxOff, winY, -wzFace, 0],
      [-wxFace, winY, -wzOff, Math.PI * 0.5],
      [-wxFace, winY, wzOff, Math.PI * 0.5],
      [wxFace, winY, -wzOff, Math.PI * 0.5],
      [wxFace, winY, wzOff, Math.PI * 0.5],
    ];
    for (let w = 0; w < winSpecs.length; w++) {
      const [wx, wy, wz, wyaw] = winSpecs[w];
      this._pos.set(wx, wy, wz);
      this._euler.set(0, wyaw, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      winTrimInst.setMatrixAt(w, this._mat4);
      winGlassInst.setMatrixAt(w, this._mat4);
    }
    houseShellGroup.add(winTrimInst, winGlassInst);

    const hedgeGeo = new THREE.BoxGeometry(1.8, 0.72, 0.75);
    const planterGeo = new THREE.BoxGeometry(1.96, 0.36, 0.9);
    const hedgeInst = new THREE.InstancedMesh(hedgeGeo, hedgeMat, 4);
    const planterInst = new THREE.InstancedMesh(planterGeo, marbleMat, 4);
    const hedgePos: ReadonlyArray<[number, number]> = [
      [-2.85, sh.d * 0.5 + 1.35],
      [2.85, sh.d * 0.5 + 1.35],
      [-2.85, sh.d * 0.5 + 2.75],
      [2.85, sh.d * 0.5 + 2.75],
    ];
    for (let h = 0; h < hedgePos.length; h++) {
      this._pos.set(hedgePos[h][0], 0.28, hedgePos[h][1]);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      planterInst.setMatrixAt(h, this._mat4);

      this._pos.set(hedgePos[h][0], 0.72, hedgePos[h][1]);
      this._mat4.compose(this._pos, this._quat, this._scale);
      hedgeInst.setMatrixAt(h, this._mat4);
    }
    houseShellGroup.add(planterInst, hedgeInst);

    const innerFloor = new THREE.Mesh(new THREE.BoxGeometry(sh.w - 0.6, 0.14, sh.d - 0.6), innerFloorMat);
    innerFloor.position.set(0, 0.1, 0);
    innerFloor.receiveShadow = true;
    houseShellGroup.add(innerFloor);

    const hatchFrame = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.12, 1.85), hatchSteelMat);
    hatchFrame.position.set(0, 0.19, 0);
    houseShellGroup.add(hatchFrame);

    const hatchRimMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    this.hatchRingMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.95, 1.15, 24).rotateX(-Math.PI * 0.5),
      hatchRimMat,
    );
    this.hatchRingMesh.position.set(0, 0.26, 0);
    houseShellGroup.add(this.hatchRingMesh);

    const ladderRungGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.65, 6).rotateZ(Math.PI * 0.5);
    const ladderRungs = new THREE.InstancedMesh(ladderRungGeo, hatchSteelMat, 5);
    for (let r = 0; r < 5; r++) {
      this._pos.set(0, 0.2 - r * 0.35, -0.55);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      ladderRungs.setMatrixAt(r, this._mat4);
    }
    houseShellGroup.add(ladderRungs);

    this.safehouseLod = new THREE.LOD();
    this.safehouseLod.addLevel(houseShellGroup, 0);

    const midVilla = new THREE.Group();
    midVilla.position.set(sh.x, 0, sh.z);
    midVilla.rotation.y = sh.yaw;
    const midBody = new THREE.Mesh(new THREE.BoxGeometry(sh.w, sh.h, sh.d), redBrickMat);
    midBody.position.set(0, baseY + sh.h * 0.5, 0);
    const midRoof = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(sh.w, sh.d) * 0.78, 2.35, 4),
      terracottaRoofMat,
    );
    midRoof.rotation.y = Math.PI * 0.25;
    midRoof.scale.set(sh.w / Math.max(sh.w, sh.d), 1, sh.d / Math.max(sh.w, sh.d));
    midRoof.position.set(0, baseY + sh.h + 1.4, 0);
    midVilla.add(midBody, midRoof);
    this.safehouseLod.addLevel(midVilla, 95);

    const farShell = new THREE.Mesh(new THREE.BoxGeometry(sh.w, sh.h + 1.4, sh.d), redBrickMat);
    farShell.position.set(sh.x, baseY + (sh.h + 1.4) * 0.5, sh.z);
    farShell.rotation.y = sh.yaw;
    this.safehouseLod.addLevel(farShell, 210);
    this.root.add(this.safehouseLod);

    // 2. Enriched High-Command Subterranean Intelligence Bunker (y = -15.5, 30m x 24m)
    const b = SECRET_SAFEHOUSE_BUNKER;
    const fy = b.floorY;
    const wallH = b.ceilingY - b.floorY;
    this.interiorGroup.position.set(b.centerX, 0, b.centerZ);
    this.interiorGroup.visible = false;

    const opsMapTex = createTacticalOpsMapTexture();
    const serverFaceTex = createServerRackFaceTexture();
    const consoleScreenTex = createConsoleScreenTexture();

    const concreteMat = new THREE.MeshStandardMaterial({
      color: 0x1d2633,
      roughness: 0.74,
      metalness: 0.24,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x111a28,
      roughness: 0.36,
      metalness: 0.78,
    });
    const brushedSteelMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.28,
      metalness: 0.86,
    });
    const floorTileMat = new THREE.MeshStandardMaterial({
      color: 0x141d2b,
      roughness: 0.44,
      metalness: 0.48,
    });
    const acousticPanelMat = new THREE.MeshStandardMaterial({
      color: 0x243041,
      roughness: 0.86,
      metalness: 0.14,
    });
    const serverFaceMat = new THREE.MeshStandardMaterial({
      map: serverFaceTex,
      emissive: 0x0f3b4a,
      emissiveMap: serverFaceTex,
      emissiveIntensity: 0.9,
      roughness: 0.26,
      metalness: 0.65,
    });
    const consoleDisplayMat = new THREE.MeshBasicMaterial({ map: consoleScreenTex });
    const opsTableMapMat = new THREE.MeshBasicMaterial({ map: opsMapTex });
    const cyanGlowMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    const ceilingStripMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const amberGlowMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    const leatherChairMat = new THREE.MeshStandardMaterial({
      color: 0x1b222c,
      roughness: 0.42,
      metalness: 0.22,
    });

    // Bunker Floor, Raised Tactical Platform, Ceiling & Vault Walls
    const floorMesh = new THREE.Mesh(new THREE.BoxGeometry(b.halfW * 2, 0.5, b.halfD * 2), floorTileMat);
    floorMesh.position.set(0, fy - 0.25, 0);
    floorMesh.receiveShadow = true;
    this.interiorGroup.add(floorMesh);

    const centralCommandDais = new THREE.Mesh(
      new THREE.CylinderGeometry(5.8, 6.2, 0.14, 24),
      darkMetalMat,
    );
    centralCommandDais.position.set(0, fy + 0.07, -0.8);
    this.interiorGroup.add(centralCommandDais);

    const daisGoldRim = new THREE.Mesh(
      new THREE.TorusGeometry(5.85, 0.05, 8, 36).rotateX(Math.PI * 0.5),
      brassGoldMat,
    );
    daisGoldRim.position.set(0, fy + 0.14, -0.8);
    this.interiorGroup.add(daisGoldRim);

    const ceilMesh = new THREE.Mesh(new THREE.BoxGeometry(b.halfW * 2, 0.6, b.halfD * 2), concreteMat);
    ceilMesh.position.set(0, b.ceilingY + 0.3, 0);
    this.interiorGroup.add(ceilMesh);

    const northWall = new THREE.Mesh(new THREE.BoxGeometry(b.halfW * 2, wallH, 0.8), concreteMat);
    northWall.position.set(0, fy + wallH * 0.5, -b.halfD);
    this.interiorGroup.add(northWall);

    const southWall = northWall.clone();
    southWall.position.set(0, fy + wallH * 0.5, b.halfD);
    this.interiorGroup.add(southWall);

    for (const sx of [-1, 1]) {
      const sideBunkerWall = new THREE.Mesh(new THREE.BoxGeometry(0.8, wallH, b.halfD * 2), concreteMat);
      sideBunkerWall.position.set(sx * b.halfW, fy + wallH * 0.5, 0);
      this.interiorGroup.add(sideBunkerWall);
    }

    // Blast Hatch Entry Ladder Shaft at South side inside bunker + Steel Frame Trim
    const shaftTube = new THREE.Mesh(
      new THREE.CylinderGeometry(1.15, 1.15, wallH + 0.4, 14),
      darkMetalMat,
    );
    shaftTube.position.set(0, fy + wallH * 0.5, b.halfD - 1.4);
    this.interiorGroup.add(shaftTube);

    // Instanced Structural Blast Ribs + Recessed Overhead LED Light Bars + Overhead Cable Trays
    const ribGeo = new THREE.BoxGeometry(0.55, wallH, 0.85);
    const ribInst = new THREE.InstancedMesh(ribGeo, darkMetalMat, 12);
    const acousticGeo = new THREE.BoxGeometry(0.18, 2.8, 2.4);
    const acousticInst = new THREE.InstancedMesh(acousticGeo, acousticPanelMat, 10);
    for (let i = 0; i < 6; i++) {
      const rz = -9 + i * 3.6;
      this._pos.set(-b.halfW + 0.6, fy + wallH * 0.5, rz);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      ribInst.setMatrixAt(i * 2, this._mat4);

      this._pos.set(b.halfW - 0.6, fy + wallH * 0.5, rz);
      this._mat4.compose(this._pos, this._quat, this._scale);
      ribInst.setMatrixAt(i * 2 + 1, this._mat4);

      if (i < 5) {
        this._pos.set(-b.halfW + 0.48, fy + wallH * 0.52, rz + 1.8);
        this._mat4.compose(this._pos, this._quat, this._scale);
        acousticInst.setMatrixAt(i * 2, this._mat4);

        this._pos.set(b.halfW - 0.48, fy + wallH * 0.52, rz + 1.8);
        this._mat4.compose(this._pos, this._quat, this._scale);
        acousticInst.setMatrixAt(i * 2 + 1, this._mat4);
      }
    }
    this.interiorGroup.add(ribInst, acousticInst);

    // Overhead Recessed Illumination Strips + Conduit Trays (InstancedMesh -> 2 draw calls)
    const ceilingStripGeo = new THREE.BoxGeometry(10.5, 0.08, 0.42);
    const ceilingStripInst = new THREE.InstancedMesh(ceilingStripGeo, ceilingStripMat, 4);
    const conduitGeo = new THREE.BoxGeometry(0.55, 0.22, b.halfD * 1.75);
    const conduitInst = new THREE.InstancedMesh(conduitGeo, brushedSteelMat, 2);
    for (let c = 0; c < 4; c++) {
      this._pos.set(0, b.ceilingY - 0.06, -8.0 + c * 4.8);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      ceilingStripInst.setMatrixAt(c, this._mat4);
    }
    for (let k = 0; k < 2; k++) {
      this._pos.set(k === 0 ? -b.halfW + 2.0 : b.halfW - 2.0, b.ceilingY - 0.25, 0);
      this._mat4.compose(this._pos, this._quat, this._scale);
      conduitInst.setMatrixAt(k, this._mat4);
    }
    this.interiorGroup.add(ceilingStripInst, conduitInst);

    // Encrypted Supercomputer Server Vaults & Crypto-Comms Racks (10 Multi-Layer Towers -> 3 InstancedMeshes)
    const rackGeo = new THREE.BoxGeometry(1.38, 3.25, 1.25);
    const rackInst = new THREE.InstancedMesh(rackGeo, darkMetalMat, 10);
    const rackFaceGeo = new THREE.PlaneGeometry(1.08, 2.85);
    const rackFaceInst = new THREE.InstancedMesh(rackFaceGeo, serverFaceMat, 10);
    const rackTrimGeo = new THREE.BoxGeometry(0.14, 3.28, 1.32);
    const rackTrimInst = new THREE.InstancedMesh(rackTrimGeo, brushedSteelMat, 10);
    for (let r = 0; r < 10; r++) {
      const side = r < 5 ? -1 : 1;
      const idxSide = r % 5;
      const rx = side * (b.halfW - 1.85);
      const rz = -7.6 + idxSide * 3.4;
      const faceYaw = side < 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      this._pos.set(rx, fy + 1.62, rz);
      this._euler.set(0, faceYaw, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      rackInst.setMatrixAt(r, this._mat4);

      this._pos.set(rx, fy + 1.64, rz);
      this._mat4.compose(this._pos, this._quat, this._scale);
      rackTrimInst.setMatrixAt(r, this._mat4);

      this._pos.set(rx - side * 0.64, fy + 1.65, rz);
      this._mat4.compose(this._pos, this._quat, this._scale);
      rackFaceInst.setMatrixAt(r, this._mat4);
    }
    this.interiorGroup.add(rackInst, rackTrimInst, rackFaceInst);

    // Analyst Workstations, Multi-Screen Monitors & Ergonomic Executive Chairs (6 Stations)
    const deskGeo = new THREE.BoxGeometry(2.35, 0.84, 1.02);
    const deskInst = new THREE.InstancedMesh(deskGeo, darkMetalMat, 6);
    const deskScreenGeo = new THREE.PlaneGeometry(2.05, 0.68);
    const deskScreenInst = new THREE.InstancedMesh(deskScreenGeo, consoleDisplayMat, 6);
    const chairSeatGeo = new THREE.BoxGeometry(0.68, 0.16, 0.64);
    const chairSeatInst = new THREE.InstancedMesh(chairSeatGeo, leatherChairMat, 6);
    const chairBackGeo = new THREE.BoxGeometry(0.66, 0.86, 0.14);
    const chairBackInst = new THREE.InstancedMesh(chairBackGeo, leatherChairMat, 6);
    const chairBaseGeo = new THREE.CylinderGeometry(0.08, 0.28, 0.44, 8);
    const chairBaseInst = new THREE.InstancedMesh(chairBaseGeo, brushedSteelMat, 6);

    for (let w = 0; w < 6; w++) {
      const col = w % 3;
      const row = Math.floor(w / 3);
      const wx = (col - 1) * 5.2;
      const wz = row === 0 ? -6.1 : 3.9;
      this._pos.set(wx, fy + 0.42, wz);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      deskInst.setMatrixAt(w, this._mat4);

      this._pos.set(wx, fy + 1.18, wz - 0.22);
      this._euler.set(-0.16, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._mat4.compose(this._pos, this._quat, this._scale);
      deskScreenInst.setMatrixAt(w, this._mat4);

      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._pos.set(wx, fy + 0.22, wz + 0.92);
      this._mat4.compose(this._pos, this._quat, this._scale);
      chairBaseInst.setMatrixAt(w, this._mat4);

      this._pos.set(wx, fy + 0.48, wz + 0.92);
      this._mat4.compose(this._pos, this._quat, this._scale);
      chairSeatInst.setMatrixAt(w, this._mat4);

      this._pos.set(wx, fy + 0.92, wz + 1.2);
      this._euler.set(-0.08, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._mat4.compose(this._pos, this._quat, this._scale);
      chairBackInst.setMatrixAt(w, this._mat4);
    }
    this.interiorGroup.add(deskInst, deskScreenInst, chairBaseInst, chairSeatInst, chairBackInst);

    // Ballistic Command Launch Podium (10-Tunnel Readiness Indicator Matrix)
    const launchPodium = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.05, 0.95), darkMetalMat);
    launchPodium.position.set(0, fy + 0.52, -7.8);
    this.interiorGroup.add(launchPodium);

    const launchTopTrim = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.08, 1.0), brassGoldMat);
    launchTopTrim.position.set(0, fy + 1.06, -7.8);
    this.interiorGroup.add(launchTopTrim);

    const launchLedGeo = new THREE.BoxGeometry(0.14, 0.08, 0.14);
    const launchLedInst = new THREE.InstancedMesh(launchLedGeo, amberGlowMat, 10);
    for (let t = 0; t < 10; t++) {
      this._pos.set(-0.99 + t * 0.22, fy + 1.12, -7.82);
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);
      this._mat4.compose(this._pos, this._quat, this._scale);
      launchLedInst.setMatrixAt(t, this._mat4);
    }
    this.interiorGroup.add(launchLedInst);

    // 3. Curved 6-Screen 4K Surveillance Video Wall + Gold Bezel Accents
    const screenFrameGeo = new THREE.BoxGeometry(3.92, 2.3, 0.22);
    const screenPanelGeo = new THREE.PlaneGeometry(3.66, 2.04);
    const wallPivotZ = -b.halfD + 2.0;

    for (let s = 0; s < 6; s++) {
      const row = s < 3 ? 0 : 1;
      const col = s % 3;
      const angle = (col - 1) * 0.24;
      const sx = Math.sin(angle) * 14.5 + (col - 1) * 1.45;
      const sz = wallPivotZ + (1 - Math.cos(angle)) * 6.5;
      const sy = fy + (row === 0 ? 4.25 : 1.9);

      const frame = new THREE.Mesh(screenFrameGeo, darkMetalMat);
      frame.position.set(sx, sy, sz);
      frame.rotation.y = -angle;
      this.interiorGroup.add(frame);

      const mat =
        bunkerFeedMats?.[s] ??
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
        });
      this.screenMats.push(mat);

      const screen = new THREE.Mesh(screenPanelGeo, mat);
      screen.position.set(sx - Math.sin(angle) * 0.12, sy, sz + Math.cos(angle) * 0.12);
      screen.rotation.y = -angle;
      this.interiorGroup.add(screen);
    }

    // 4. Illuminated Strategic War-Room Ops Table with Tactical Map & Brass Trim
    const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.95, 0.94, 24), darkMetalMat);
    tableBase.position.set(0, fy + 0.47, -0.8);
    this.interiorGroup.add(tableBase);

    const tableGoldCollar = new THREE.Mesh(
      new THREE.TorusGeometry(2.66, 0.055, 8, 32).rotateX(Math.PI * 0.5),
      brassGoldMat,
    );
    tableGoldCollar.position.set(0, fy + 0.94, -0.8);
    this.interiorGroup.add(tableGoldCollar);

    this.tacticalTableHolo = new THREE.Mesh(
      new THREE.CylinderGeometry(2.22, 2.22, 0.07, 28),
      opsTableMapMat,
    );
    this.tacticalTableHolo.position.set(0, fy + 0.98, -0.8);
    this.interiorGroup.add(this.tacticalTableHolo);

    this.holoRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.62, 0.035, 8, 28).rotateX(Math.PI * 0.5),
      cyanGlowMat,
    );
    this.holoRing.position.set(0, fy + 1.32, -0.8);
    this.interiorGroup.add(this.holoRing);

    // 5. Detailed Luxury Military Command Officers & Advisors (Ranks, Epaulettes, Medals, Caps/Berets, Tablets)
    const navyUniformMat = new THREE.MeshStandardMaterial({ color: 0x102238, roughness: 0.64, metalness: 0.12 });
    const oliveUniformMat = new THREE.MeshStandardMaterial({ color: 0x283624, roughness: 0.68, metalness: 0.1 });
    const slateUniformMat = new THREE.MeshStandardMaterial({ color: 0x1d2633, roughness: 0.6, metalness: 0.16 });
    const crimsonBeretMat = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, roughness: 0.66, metalness: 0.08 });
    const dressShirtMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.55 });
    const leatherBeltMat = new THREE.MeshStandardMaterial({ color: 0x111317, roughness: 0.24, metalness: 0.32 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xd9a278, roughness: 0.72 });
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.35, metalness: 0.45 });

    const bootGeo = new THREE.BoxGeometry(0.14, 0.18, 0.24);
    const legGeo = new THREE.CylinderGeometry(0.08, 0.07, 0.64, 8);
    const trouserStripeGeo = new THREE.BoxGeometry(0.02, 0.6, 0.04);
    const torsoGeo = new THREE.BoxGeometry(0.46, 0.58, 0.26);
    const lapelGeo = new THREE.BoxGeometry(0.14, 0.26, 0.04);
    const beltGeo = new THREE.BoxGeometry(0.47, 0.08, 0.27);
    const buckleGeo = new THREE.BoxGeometry(0.1, 0.09, 0.04);
    const epauletteGeo = new THREE.BoxGeometry(0.14, 0.04, 0.11);
    const starPipGeo = new THREE.OctahedronGeometry(0.028, 0);
    const ribbonGeo = new THREE.BoxGeometry(0.14, 0.07, 0.03);
    const headGeo = new THREE.SphereGeometry(0.135, 10, 8);
    const capCrownGeo = new THREE.CylinderGeometry(0.17, 0.14, 0.09, 10);
    const capBandGeo = new THREE.CylinderGeometry(0.142, 0.142, 0.045, 10);
    const capVisorGeo = new THREE.BoxGeometry(0.24, 0.03, 0.14);
    const beretGeo = new THREE.CylinderGeometry(0.155, 0.14, 0.085, 10);
    const upperArmGeo = new THREE.CylinderGeometry(0.06, 0.052, 0.44, 8);
    const cuffGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.05, 8);
    const tabletGeo = new THREE.BoxGeometry(0.22, 0.02, 0.16);

    const buildOfficer = (
      x: number,
      z: number,
      yaw: number,
      uniformMat: THREE.MeshStandardMaterial,
      useBeret: boolean,
      hasTablet: boolean,
      seated: boolean,
      phase: number,
    ): PooledAdvisorRig => {
      const grp = new THREE.Group();
      grp.position.set(x, fy, z);
      grp.rotation.y = yaw;

      // Boots + Trousers + Gold Officer Stripe
      for (const sx of [-0.1, 0.1]) {
        const boot = new THREE.Mesh(bootGeo, leatherBeltMat);
        boot.position.set(sx, 0.09, 0.02);
        grp.add(boot);

        const leg = new THREE.Mesh(legGeo, uniformMat);
        leg.position.set(sx, seated ? 0.34 : 0.48, seated ? 0.12 : 0);
        if (seated) leg.rotation.x = Math.PI * 0.36;
        grp.add(leg);

        const stripe = new THREE.Mesh(trouserStripeGeo, brassGoldMat);
        stripe.position.set(sx > 0 ? sx + 0.075 : sx - 0.075, seated ? 0.36 : 0.48, seated ? 0.1 : 0);
        grp.add(stripe);
      }

      const torsoY = seated ? 0.88 : 1.06;
      const torso = new THREE.Mesh(torsoGeo, uniformMat);
      torso.position.y = torsoY;
      grp.add(torso);

      const collarV = new THREE.Mesh(lapelGeo, dressShirtMat);
      collarV.position.set(0, torsoY + 0.14, 0.13);
      grp.add(collarV);

      const belt = new THREE.Mesh(beltGeo, leatherBeltMat);
      belt.position.set(0, torsoY - 0.22, 0);
      grp.add(belt);

      const buckle = new THREE.Mesh(buckleGeo, brassGoldMat);
      buckle.position.set(0, torsoY - 0.22, 0.14);
      grp.add(buckle);

      // Gold-Braided Shoulder Epaulettes & Command Stars
      for (const sx of [-0.17, 0.17]) {
        const ep = new THREE.Mesh(epauletteGeo, brassGoldMat);
        ep.position.set(sx, torsoY + 0.31, 0);
        grp.add(ep);
        const pip = new THREE.Mesh(starPipGeo, brassGoldMat);
        pip.position.set(sx, torsoY + 0.34, 0);
        grp.add(pip);
      }

      // Chest Medal Ribbons & Command Wings Badge
      const ribbons = new THREE.Mesh(ribbonGeo, ribbonMat);
      ribbons.position.set(-0.12, torsoY + 0.12, 0.14);
      grp.add(ribbons);
      const badge = new THREE.Mesh(starPipGeo, brassGoldMat);
      badge.position.set(0.12, torsoY + 0.12, 0.14);
      grp.add(badge);

      // Head + Peaked Officer Cap or Command Beret
      const head = new THREE.Mesh(headGeo, skinMat);
      head.position.y = torsoY + 0.44;
      grp.add(head);

      if (useBeret) {
        const beret = new THREE.Mesh(beretGeo, crimsonBeretMat);
        beret.position.set(0.02, 0.12, 0);
        beret.rotation.z = -0.18;
        head.add(beret);
        const crest = new THREE.Mesh(starPipGeo, brassGoldMat);
        crest.position.set(0.06, 0.12, 0.13);
        head.add(crest);
      } else {
        const crown = new THREE.Mesh(capCrownGeo, uniformMat);
        crown.position.set(0, 0.14, 0);
        head.add(crown);
        const capBand = new THREE.Mesh(capBandGeo, brassGoldMat);
        capBand.position.set(0, 0.09, 0);
        head.add(capBand);
        const visor = new THREE.Mesh(capVisorGeo, leatherBeltMat);
        visor.position.set(0, 0.075, 0.13);
        visor.rotation.x = 0.2;
        head.add(visor);
        const crest = new THREE.Mesh(starPipGeo, brassGoldMat);
        crest.position.set(0, 0.145, 0.15);
        head.add(crest);
      }

      // Articulated Arms + Gold Cuff Stripes + Encrypted Command Tablet
      const leftArm = new THREE.Group();
      leftArm.position.set(-0.29, torsoY + 0.22, 0);
      const lLimb = new THREE.Mesh(upperArmGeo, uniformMat);
      lLimb.position.y = -0.2;
      const lCuff = new THREE.Mesh(cuffGeo, brassGoldMat);
      lCuff.position.y = -0.37;
      leftArm.add(lLimb, lCuff);
      if (hasTablet) {
        const tab = new THREE.Mesh(tabletGeo, cyanGlowMat);
        tab.position.set(0.12, -0.42, 0.14);
        tab.rotation.x = -0.45;
        leftArm.add(tab);
      }
      leftArm.rotation.x = seated ? -0.75 : -0.45;
      grp.add(leftArm);

      const rightArm = new THREE.Group();
      rightArm.position.set(0.29, torsoY + 0.22, 0);
      const rLimb = new THREE.Mesh(upperArmGeo, uniformMat);
      rLimb.position.y = -0.2;
      const rCuff = new THREE.Mesh(cuffGeo, brassGoldMat);
      rCuff.position.y = -0.37;
      rightArm.add(rLimb, rCuff);
      rightArm.rotation.x = seated ? -0.75 : -0.45;
      grp.add(rightArm);

      this.interiorGroup.add(grp);
      return {
        group: grp,
        head,
        leftArm,
        rightArm,
        phase,
        seated,
      };
    };

    const uniformCycle = [navyUniformMat, oliveUniformMat, slateUniformMat, navyUniformMat];
    for (let a = 0; a < b.advisorOffsets.length; a++) {
      const [ox, oz] = b.advisorOffsets[a];
      this.advisors.push(
        buildOfficer(
          ox,
          oz - 0.8,
          Math.atan2(-ox, -oz),
          uniformCycle[a % uniformCycle.length],
          a === 1,
          a === 2,
          false,
          a * 1.45,
        ),
      );
    }

    // Two Additional Console Specialists Seated at the North Server/Ballistic Ops Row
    this.advisors.push(
      buildOfficer(-5.2, -5.18, Math.PI, slateUniformMat, true, false, true, 2.2),
      buildOfficer(5.2, -5.18, Math.PI, oliveUniformMat, false, true, true, 3.8),
    );

    // 6. Calibrated 3-Point Operations Lighting (Active ONLY inside the bunker)
    this.keyLight = new THREE.PointLight(0xf8fafc, 3.4, 44, 1.05);
    this.keyLight.position.set(0, b.ceilingY - 0.6, -1.2);
    this.keyLight.visible = false;

    this.fillLight = new THREE.PointLight(0x67e8f9, 2.1, 36, 1.1);
    this.fillLight.position.set(0, fy + 3.2, -b.halfD + 4.2);
    this.fillLight.visible = false;

    this.rimLight = new THREE.PointLight(0xfbbf24, 1.3, 30, 1.15);
    this.rimLight.position.set(0, b.ceilingY - 0.9, b.halfD - 3.8);
    this.rimLight.visible = false;

    this.interiorGroup.add(this.keyLight, this.fillLight, this.rimLight);
    this.root.add(this.interiorGroup);
  }

  public tick(
    elapsedSec: number,
    insideBunker: boolean,
    camera: THREE.Camera,
  ): void {
    this.safehouseLod.update(camera);
    this.interiorGroup.visible = insideBunker;
    this.keyLight.visible = insideBunker;
    this.fillLight.visible = insideBunker;
    this.rimLight.visible = insideBunker;
    if (!insideBunker) return;

    this.holoRing.rotation.z = elapsedSec * 0.45;
    this.tacticalTableHolo.scale.y = 0.88 + Math.sin(elapsedSec * 2.4) * 0.12;

    for (let i = 0; i < this.advisors.length; i++) {
      const adv = this.advisors[i];
      const t = elapsedSec * 1.35 + adv.phase;
      adv.head.rotation.y = Math.sin(t * 0.65) * 0.28;
      if (adv.seated) {
        adv.leftArm.rotation.x = -0.78 + Math.sin(t * 2.6) * 0.08;
        adv.rightArm.rotation.x = -0.78 + Math.cos(t * 2.4) * 0.08;
      } else {
        adv.leftArm.rotation.x = -0.45 + Math.sin(t * 1.5) * 0.12;
        adv.rightArm.rotation.x = -0.45 + Math.cos(t * 1.4) * 0.14;
      }
    }
  }
}
