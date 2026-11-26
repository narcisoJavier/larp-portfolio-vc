"use client";
import React, { useRef, memo, useMemo, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useInView } from '@/hooks/useInView';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';

/** Deterministic Cordillera elevation field inspired by Baguio City ridges and regional watersheds. */
function cordilleraHeight(x: number, z: number): number {
  const peak1 = 1.48 * Math.exp(-((x + 1.65) ** 2 / 4.2 + (z + 0.45) ** 2 / 2.6));
  const peak2 = 1.82 * Math.exp(-((x - 0.35) ** 2 / 3.4 + (z - 0.25) ** 2 / 2.4));
  const peak3 = 1.25 * Math.exp(-((x - 3.1) ** 2 / 4.5 + (z + 0.55) ** 2 / 2.8));
  const spur4 = 0.72 * Math.exp(-((x + 4.1) ** 2 / 3.2 + (z - 1.15) ** 2 / 2.2));
  const valley = -0.32 * Math.exp(-((x - 1.45) ** 2 / 2.1 + (z - 1.35) ** 2 / 1.9));
  return peak1 + peak2 + peak3 + spur4 + valley;
}

/** Travelling multi-harmonic wave offset plus gentle pointer ripple for real-time 3D contour motion. */
function waveformDisplacement(
  x: number,
  z: number,
  t: number,
  pointerX: number,
  pointerZ: number,
): number {
  const envelope = 0.62 + 0.38 * Math.cos((x / 8.2) * Math.PI * 0.5);
  const wave1 = Math.sin(x * 0.65 - t * 1.55 + z * 0.52) * 0.34;
  const wave2 = Math.cos(x * 0.38 + t * 0.95 - z * 0.74) * 0.20;
  const wave3 = Math.sin(x * 1.18 - t * 2.25 + z * 0.28) * 0.08;
  const dx = x - pointerX;
  const dz = z - pointerZ;
  const distSq = dx * dx + dz * dz;
  const pointerRipple = Math.exp(-distSq / 10.5) * Math.sin(t * 2.8 - distSq * 0.18) * 0.22;
  return (wave1 + wave2 + wave3) * envelope + pointerRipple;
}

function buildCordilleraField() {
  const rows = 19;
  const cols = 76;
  const width = 15.6;
  const depth = 8.8;
  const xStart = -width / 2;
  const zStart = -depth / 2;
  const ridgeRowSet = new Set([8, 9, 10]);

  const xs = new Float32Array(cols);
  for (let c = 0; c < cols; c++) {
    xs[c] = xStart + (c / (cols - 1)) * width;
  }

  const zs = new Float32Array(rows);
  const isRidgeRow = new Uint8Array(rows);
  const baseHeights = new Float32Array(rows * cols);

  for (let r = 0; r < rows; r++) {
    const z = zStart + (r / (rows - 1)) * depth;
    zs[r] = z;
    isRidgeRow[r] = ridgeRowSet.has(r) ? 1 : 0;
    const rowOffset = r * cols;
    for (let c = 0; c < cols; c++) {
      baseHeights[rowOffset + c] = cordilleraHeight(xs[c], z) - 0.45;
    }
  }

  const ridgeRowCount = ridgeRowSet.size;
  const topoRowCount = rows - ridgeRowCount;
  const floatsPerRow = (cols - 1) * 2 * 3;
  const topoPositions = new Float32Array(topoRowCount * floatsPerRow);
  const ridgePositions = new Float32Array(ridgeRowCount * floatsPerRow);

  let topoOffset = 0;
  let ridgeOffset = 0;

  for (let r = 0; r < rows; r++) {
    const z = zs[r];
    const rowBaseOffset = r * cols;
    const isRidge = isRidgeRow[r] === 1;
    const target = isRidge ? ridgePositions : topoPositions;
    let offset = isRidge ? ridgeOffset : topoOffset;

    for (let c = 0; c < cols - 1; c++) {
      target[offset] = xs[c];
      target[offset + 1] = baseHeights[rowBaseOffset + c];
      target[offset + 2] = z;
      target[offset + 3] = xs[c + 1];
      target[offset + 4] = baseHeights[rowBaseOffset + c + 1];
      target[offset + 5] = z;
      offset += 6;
    }

    if (isRidge) {
      ridgeOffset = offset;
    } else {
      topoOffset = offset;
    }
  }

  const topoPosAttr = new THREE.BufferAttribute(topoPositions, 3);
  topoPosAttr.setUsage(THREE.DynamicDrawUsage);

  const ridgePosAttr = new THREE.BufferAttribute(ridgePositions, 3);
  ridgePosAttr.setUsage(THREE.DynamicDrawUsage);

  const topoGeometry = new THREE.BufferGeometry();
  topoGeometry.setAttribute('position', topoPosAttr);

  const ridgeGeometry = new THREE.BufferGeometry();
  ridgeGeometry.setAttribute('position', ridgePosAttr);

  return {
    rows,
    cols,
    xs,
    zs,
    baseHeights,
    isRidgeRow,
    topoGeometry,
    ridgeGeometry,
  };
}

function updateLineRowY(
  segments: THREE.LineSegments | null,
  isRidgeTarget: boolean,
  field: {
    rows: number;
    cols: number;
    xs: Float32Array;
    zs: Float32Array;
    baseHeights: Float32Array;
    isRidgeRow: Uint8Array;
  },
  rowY: Float32Array,
  t: number,
  px: number,
  pz: number,
) {
  if (!segments) return;
  const posAttr = segments.geometry.getAttribute('position') as THREE.BufferAttribute | undefined;
  if (!posAttr) return;

  const { rows, cols, xs, zs, baseHeights, isRidgeRow } = field;
  let vertexIndex = 0;

  for (let r = 0; r < rows; r++) {
    const isRidge = isRidgeRow[r] === 1;
    if (isRidge !== isRidgeTarget) continue;

    const z = zs[r];
    const rowBaseOffset = r * cols;
    for (let c = 0; c < cols; c++) {
      rowY[c] = baseHeights[rowBaseOffset + c] + waveformDisplacement(xs[c], z, t, px, pz);
    }

    for (let c = 0; c < cols - 1; c++) {
      posAttr.setY(vertexIndex, rowY[c]);
      posAttr.setY(vertexIndex + 1, rowY[c + 1]);
      vertexIndex += 2;
    }
  }

  posAttr.needsUpdate = true;
}

function CordilleraTopoWireframe() {
  const groupRef = useRef<THREE.Group>(null);
  const topoSegRef = useRef<THREE.LineSegments>(null);
  const ridgeSegRef = useRef<THREE.LineSegments>(null);
  const smoothPointer = useRef({ x: 0, z: 0 });
  const rowYRef = useRef<Float32Array | null>(null);
  const elapsedRef = useRef(0);
  const field = useMemo(() => buildCordilleraField(), []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;

    if (!rowYRef.current || rowYRef.current.length !== field.cols) {
      rowYRef.current = new Float32Array(field.cols);
    }

    smoothPointer.current.x = THREE.MathUtils.lerp(
      smoothPointer.current.x,
      state.pointer.x * 5.2,
      0.06,
    );
    smoothPointer.current.z = THREE.MathUtils.lerp(
      smoothPointer.current.z,
      -state.pointer.y * 2.6,
      0.06,
    );

    const px = smoothPointer.current.x;
    const pz = smoothPointer.current.z;
    const rowY = rowYRef.current;

    updateLineRowY(topoSegRef.current, false, field, rowY, t, px, pz);
    updateLineRowY(ridgeSegRef.current, true, field, rowY, t, px, pz);

    const targetY = Math.sin(t * 0.24) * 0.07 + px * 0.025;
    const targetX = 0.42 + Math.cos(t * 0.19) * 0.035 + pz * 0.025;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.04);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.04);
  });

  return (
    <group ref={groupRef} rotation={[0.42, 0, 0.14]} position={[0, -0.35, -0.8]}>
      <lineSegments ref={topoSegRef} geometry={field.topoGeometry} frustumCulled={false}>
        <lineBasicMaterial color="#5E6D68" transparent opacity={0.44} />
      </lineSegments>

      <lineSegments ref={ridgeSegRef} geometry={field.ridgeGeometry} frustumCulled={false}>
        <lineBasicMaterial color="#B83B28" transparent opacity={0.48} />
      </lineSegments>
    </group>
  );
}

let cachedWebGLSupport: boolean | null = null;

function checkWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!gl) {
      cachedWebGLSupport = false;
      return false;
    }
    const loseContext = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context');
    if (loseContext) loseContext.loseContext();
    cachedWebGLSupport = true;
    return true;
  } catch {
    cachedWebGLSupport = false;
    return false;
  }
}

const subscribeNoop = () => () => {};
const getServerSnapshot = () => false;

const FALLBACK_CONTOURS = [
  'M -20 190 Q 220 150 430 170 T 760 120 T 1220 165',
  'M -20 230 Q 210 175 430 198 T 760 135 T 1220 195',
  'M -20 272 Q 225 190 430 225 T 765 148 T 1220 225',
  'M -20 314 Q 230 205 440 250 T 770 168 T 1220 258',
  'M -20 356 Q 235 235 445 278 T 775 195 T 1220 295',
  'M -20 400 Q 245 280 460 315 T 785 235 T 1220 335',
  'M -20 444 Q 250 335 470 358 T 795 285 T 1220 380',
  'M -20 488 Q 260 390 480 404 T 805 340 T 1220 426',
  'M -20 532 Q 265 445 490 452 T 815 400 T 1220 474',
];

export const HeroThreeBackground = memo(function HeroThreeBackground() {
  const hasWebGL = useSyncExternalStore(subscribeNoop, checkWebGL, getServerSnapshot);
  const { ref: containerRef, isInView } = useInView({ rootMargin: '120px' });
  const reduceMotion = useStableReducedMotion();

  const shouldRenderCanvas = hasWebGL && !reduceMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-[2] overflow-hidden"
    >
      {shouldRenderCanvas ? (
        <Canvas
          frameloop={isInView ? 'always' : 'demand'}
          camera={{ position: [0, 0.4, 9.2], fov: 42 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
          className="w-full h-full"
        >
          <CordilleraTopoWireframe />
        </Canvas>
      ) : (
        <svg
          viewBox="0 0 1200 680"
          className="w-full h-full opacity-50"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {FALLBACK_CONTOURS.map((d, idx) => (
            <path
              key={d}
              d={d}
              stroke={idx === 3 || idx === 4 ? '#B83B28' : '#5E6D68'}
              strokeOpacity={idx === 3 || idx === 4 ? 0.36 : 0.38}
              strokeWidth={idx === 3 ? 1.5 : 1}
            />
          ))}
        </svg>
      )}
    </div>
  );
});

export default HeroThreeBackground;
