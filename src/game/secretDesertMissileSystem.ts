import * as THREE from 'three';
import { SECRET_DESERT_MISSILE_TUNNELS } from './rules';
import type { SecretDesertTunnelState } from './types';

function createDesertSandCamoTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#c8ab7c';
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 420; i++) {
      const x = (i * 73) % 256;
      const y = (i * 137) % 256;
      const w = 10 + (i % 18);
      const h = 4 + (i % 8);
      ctx.fillStyle = i % 3 === 0 ? '#b89764' : i % 3 === 1 ? '#d4ba8d' : '#a98756';
      ctx.globalAlpha = 0.38;
      ctx.fillRect(x, y, w, h);
    }
    ctx.globalAlpha = 1;
    // Subtle hairline sand ripple lines
    ctx.strokeStyle = 'rgba(130, 98, 56, 0.24)';
    ctx.lineWidth = 1.5;
    for (let y = 12; y < 256; y += 22) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y - 4, 170, y + 4, 256, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class SecretDesertMissileSystem {
  public readonly root = new THREE.Group();

  private readonly count = SECRET_DESERT_MISSILE_TUNNELS.length;
  private readonly bermInst: THREE.InstancedMesh;
  private readonly shaftWallInst: THREE.InstancedMesh;
  private readonly shaftFloorInst: THREE.InstancedMesh;
  private readonly doorLeftInst: THREE.InstancedMesh;
  private readonly doorRightInst: THREE.InstancedMesh;
  private readonly elevInst: THREE.InstancedMesh;
  private readonly missileBodyInst: THREE.InstancedMesh;
  private readonly missileSkirtInst: THREE.InstancedMesh;
  private readonly missileWarheadInst: THREE.InstancedMesh;

  private readonly _mat4 = new THREE.Matrix4();
  private readonly _pos = new THREE.Vector3();
  private readonly _quat = new THREE.Quaternion();
  private readonly _euler = new THREE.Euler();
  private readonly _scale = new THREE.Vector3();
  private readonly _sphere = new THREE.Sphere();
  private readonly _pivotOffset = new THREE.Vector3();
  private hasStaticInit = false;

  constructor() {
    const sandTex = createDesertSandCamoTexture();
    const desertSandMat = new THREE.MeshStandardMaterial({
      map: sandTex,
      roughness: 0.94,
      metalness: 0.02,
    });
    const blastConcreteMat = new THREE.MeshStandardMaterial({
      color: 0x3b3d3e,
      roughness: 0.86,
      metalness: 0.22,
    });
    const shaftWallMat = new THREE.MeshStandardMaterial({
      color: 0x191d22,
      roughness: 0.9,
      metalness: 0.25,
      side: THREE.BackSide,
    });
    const shaftFloorMat = new THREE.MeshBasicMaterial({ color: 0x05070a });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x2a313b,
      roughness: 0.45,
      metalness: 0.72,
    });
    const missileBodyMat = new THREE.MeshStandardMaterial({
      color: 0x5d6458,
      roughness: 0.42,
      metalness: 0.5,
    });
    const warheadMat = new THREE.MeshStandardMaterial({
      color: 0x991b1b,
      roughness: 0.34,
      metalness: 0.56,
    });

    // 1. Camouflaged low sand-berm collar flush with desert terrain (10 sites -> 1 draw call)
    const bermGeo = new THREE.CylinderGeometry(7.2, 11.4, 0.38, 16, 1, true);
    this.bermInst = new THREE.InstancedMesh(bermGeo, desertSandMat, this.count);
    this.bermInst.receiveShadow = true;
    this.bermInst.frustumCulled = false;

    // 2. Concealed underground cylindrical silo shafts (revealed only when doors slide open)
    const shaftWallGeo = new THREE.CylinderGeometry(5.6, 5.4, 13.5, 16, 1, true);
    this.shaftWallInst = new THREE.InstancedMesh(shaftWallGeo, shaftWallMat, this.count);
    this.shaftWallInst.frustumCulled = false;

    const shaftFloorGeo = new THREE.CircleGeometry(5.6, 16).rotateX(-Math.PI / 2);
    this.shaftFloorInst = new THREE.InstancedMesh(shaftFloorGeo, shaftFloorMat, this.count);
    this.shaftFloorInst.frustumCulled = false;

    // 3. Concealed Desert-Camouflaged Split Blast Doors (sit flat & invisible on desert sand until launch)
    const halfDoorGeo = new THREE.BoxGeometry(5.8, 0.34, 11.6);
    this.doorLeftInst = new THREE.InstancedMesh(halfDoorGeo, desertSandMat, this.count);
    this.doorRightInst = new THREE.InstancedMesh(halfDoorGeo, desertSandMat, this.count);
    this.doorLeftInst.receiveShadow = true;
    this.doorRightInst.receiveShadow = true;
    this.doorLeftInst.frustumCulled = false;
    this.doorRightInst.frustumCulled = false;

    // 4. Hydraulic Underground Elevator Platform
    const elevGeo = new THREE.BoxGeometry(4.6, 0.75, 6.2);
    this.elevInst = new THREE.InstancedMesh(elevGeo, steelMat, this.count);
    this.elevInst.frustumCulled = false;

    // 5. Ballistic Missile (Body, Booster Skirt, Warhead Nosecone) - Instanced across all 10 tunnels
    const bodyGeo = new THREE.CylinderGeometry(0.82, 0.98, 10.6, 12);
    bodyGeo.translate(0, 5.9, 0);
    this.missileBodyInst = new THREE.InstancedMesh(bodyGeo, missileBodyMat, this.count);
    this.missileBodyInst.frustumCulled = false;

    const skirtGeo = new THREE.CylinderGeometry(1.04, 1.18, 1.5, 12);
    skirtGeo.translate(0, 0.75, 0);
    this.missileSkirtInst = new THREE.InstancedMesh(skirtGeo, blastConcreteMat, this.count);
    this.missileSkirtInst.frustumCulled = false;

    const noseGeo = new THREE.ConeGeometry(0.82, 2.7, 12);
    noseGeo.translate(0, 12.55, 0);
    this.missileWarheadInst = new THREE.InstancedMesh(noseGeo, warheadMat, this.count);
    this.missileWarheadInst.frustumCulled = false;

    this.root.add(
      this.bermInst,
      this.shaftWallInst,
      this.shaftFloorInst,
      this.doorLeftInst,
      this.doorRightInst,
      this.elevInst,
      this.missileBodyInst,
      this.missileSkirtInst,
      this.missileWarheadInst,
    );
  }

  public sync(
    tunnels: ReadonlyArray<SecretDesertTunnelState>,
    frustum: THREE.Frustum,
    camX: number,
    camZ: number,
  ): void {
    let anyChanged = !this.hasStaticInit;
    const maxVisDistSq = 2850 * 2850;

    for (let i = 0; i < this.count; i++) {
      const t = tunnels[i];
      if (!t) continue;

      if (!this.hasStaticInit) {
        this._pos.set(t.x, 0.14, t.z);
        this._euler.set(0, (i * 0.7) % Math.PI, 0);
        this._quat.setFromEuler(this._euler);
        this._scale.set(1, 1, 1);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.bermInst.setMatrixAt(i, this._mat4);
      }

      const dSq = (t.x - camX) * (t.x - camX) + (t.z - camZ) * (t.z - camZ);
      this._sphere.center.set(t.x, 4, t.z);
      this._sphere.radius = 18;
      const inView = dSq <= maxVisDistSq && frustum.intersectsSphere(this._sphere);

      const isActive = t.phase !== 'concealed';
      if (!inView && !isActive && this.hasStaticInit) continue;

      anyChanged = true;

      // Split desert blast doors slide open left/right smoothly
      const slide = t.doorProgress * 5.95;
      this._euler.set(0, 0, 0);
      this._quat.setFromEuler(this._euler);
      this._scale.set(1, 1, 1);

      this._pos.set(t.x - 2.9 - slide, 0.16, t.z);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.doorLeftInst.setMatrixAt(i, this._mat4);

      this._pos.set(t.x + 2.9 + slide, 0.16, t.z);
      this._mat4.compose(this._pos, this._quat, this._scale);
      this.doorRightInst.setMatrixAt(i, this._mat4);

      // Shaft & underground floor revealed only while door is opening/open
      if (t.doorProgress > 0.02 && inView) {
        this._pos.set(t.x, -6.5, t.z);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.shaftWallInst.setMatrixAt(i, this._mat4);

        this._pos.set(t.x, -13.1, t.z);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.shaftFloorInst.setMatrixAt(i, this._mat4);
      } else {
        this._pos.set(t.x, -60, t.z);
        this._scale.set(0.001, 0.001, 0.001);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.shaftWallInst.setMatrixAt(i, this._mat4);
        this.shaftFloorInst.setMatrixAt(i, this._mat4);
        this._scale.set(1, 1, 1);
      }

      // Hydraulic elevator platform & missile visible during doors_opening/emerging/elevating
      const showMissile =
        t.phase === 'doors_opening' ||
        t.phase === 'emerging' ||
        t.phase === 'elevating';
      const elevY = -11.4 + t.emergeProgress * 11.6;
      if (t.doorProgress > 0.02 && inView) {
        this._pos.set(t.x, elevY, t.z);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.elevInst.setMatrixAt(i, this._mat4);
      } else {
        this._pos.set(t.x, -60, t.z);
        this._scale.set(0.001, 0.001, 0.001);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.elevInst.setMatrixAt(i, this._mat4);
        this._scale.set(1, 1, 1);
      }

      if (showMissile && inView) {
        const tilt = (1 - t.elevateProgress) * (Math.PI * 0.5);
        this._euler.set(tilt, 0, 0);
        this._quat.setFromEuler(this._euler);
        this._pivotOffset.set(0, elevY + 0.5, 0);
        this._pos.set(t.x, this._pivotOffset.y, t.z);
        this._scale.set(1, 1, 1);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.missileBodyInst.setMatrixAt(i, this._mat4);
        this.missileSkirtInst.setMatrixAt(i, this._mat4);
        this.missileWarheadInst.setMatrixAt(i, this._mat4);
      } else {
        this._pos.set(t.x, -80, t.z);
        this._euler.set(0, 0, 0);
        this._quat.setFromEuler(this._euler);
        this._scale.set(0.001, 0.001, 0.001);
        this._mat4.compose(this._pos, this._quat, this._scale);
        this.missileBodyInst.setMatrixAt(i, this._mat4);
        this.missileSkirtInst.setMatrixAt(i, this._mat4);
        this.missileWarheadInst.setMatrixAt(i, this._mat4);
      }
    }

    if (!this.hasStaticInit) {
      this.bermInst.instanceMatrix.needsUpdate = true;
      this.hasStaticInit = true;
    }
    if (anyChanged) {
      this.doorLeftInst.instanceMatrix.needsUpdate = true;
      this.doorRightInst.instanceMatrix.needsUpdate = true;
      this.shaftWallInst.instanceMatrix.needsUpdate = true;
      this.shaftFloorInst.instanceMatrix.needsUpdate = true;
      this.elevInst.instanceMatrix.needsUpdate = true;
      this.missileBodyInst.instanceMatrix.needsUpdate = true;
      this.missileSkirtInst.instanceMatrix.needsUpdate = true;
      this.missileWarheadInst.instanceMatrix.needsUpdate = true;
    }
  }
}
