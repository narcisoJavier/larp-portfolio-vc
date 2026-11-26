"use client";
import React, { memo, useMemo, useRef, useState, useEffect, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '@/hooks/useInView';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';

interface ProjectShowcase3DProps {
  iconSrc: string;
  title: string;
  variant?: 'lead' | 'card' | 'compact';
  shellColor?: string;
  restPose?: [number, number, number];
}

let cachedWebGL: boolean | null = null;
function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  if (cachedWebGL !== null) return cachedWebGL;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2') ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    if (!gl) {
      cachedWebGL = false;
      return false;
    }
    const lose = (gl as WebGLRenderingContext).getExtension('WEBGL_lose_context');
    if (lose) lose.loseContext();
    cachedWebGL = true;
    return true;
  } catch {
    cachedWebGL = false;
    return false;
  }
}

const subscribeNoop = () => () => {};
const getServerSnapshot = () => false;

/** Procedural subtle kiln-glaze wave bump map for glazed ceramic bevel highlights. */
function createCeramicGlazeBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  for (let y = 0; y < canvas.height; y++) {
    const wave = Math.sin((y / canvas.height) * Math.PI * 14) * 14 + Math.cos((y / canvas.height) * Math.PI * 6) * 8;
    const band = Math.max(0, Math.min(255, Math.round(128 + wave)));
    ctx.fillStyle = `rgb(${band}, ${band}, ${band})`;
    ctx.fillRect(0, y, canvas.width, 1);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2);
  texture.needsUpdate = true;
  return texture;
}

/** 1:1 rounded square ShapeGeometry with normalized 0..1 UVs so square logos map cleanly. */
function createRoundedSquareGeometry(size: number, radius: number): THREE.ShapeGeometry {
  const shape = new THREE.Shape();
  const half = size / 2;
  const r = Math.min(radius, half);

  shape.moveTo(-half + r, -half);
  shape.lineTo(half - r, -half);
  shape.quadraticCurveTo(half, -half, half, -half + r);
  shape.lineTo(half, half - r);
  shape.quadraticCurveTo(half, half, half - r, half);
  shape.lineTo(-half + r, half);
  shape.quadraticCurveTo(-half, half, -half, half - r);
  shape.lineTo(-half, -half + r);
  shape.quadraticCurveTo(-half, -half, -half + r, -half);

  const geometry = new THREE.ShapeGeometry(shape, 28);
  const pos = geometry.attributes.position;
  const uv = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + half) / size;
    uv[i * 2 + 1] = (pos.getY(i) + half) / size;
  }

  geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geometry.computeVertexNormals();
  return geometry;
}

interface GlossyIconTileProps {
  iconSrc: string;
  shellColor: string;
  restPose: [number, number, number];
  pointerRef: React.MutableRefObject<{ x: number; y: number; active: boolean }>;
  reduceMotion: boolean;
  onTextureReady?: (src: string) => void;
}

function GlossyPrintedIconTile({
  iconSrc,
  shellColor,
  restPose,
  pointerRef,
  reduceMotion,
  onTextureReady,
}: GlossyIconTileProps) {
  const groupRef = useRef<THREE.Group>(null);
  const elapsedRef = useRef(0);
  const onReadyRef = useRef(onTextureReady);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    onReadyRef.current = onTextureReady;
  }, [onTextureReady]);

  const tileSize = 2.38;
  const depth = 0.48;
  const outerRadius = 0.48;

  const faceSize = 1.94;
  const faceRadius = 0.34;

  const bezelGeom = useMemo(
    () => createRoundedSquareGeometry(faceSize + 0.08, faceRadius + 0.03),
    [faceSize, faceRadius],
  );

  const faceGeom = useMemo(
    () => createRoundedSquareGeometry(faceSize, faceRadius),
    [faceSize, faceRadius],
  );

  const layerBumpTexture = useMemo(() => createCeramicGlazeBumpTexture(), []);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();

    loader.load(
      iconSrc,
      (tex) => {
        if (!active) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        setTexture(tex);
        onReadyRef.current?.(iconSrc);
      },
      undefined,
      () => {
        if (active) setTexture(null);
      },
    );

    return () => {
      active = false;
    };
  }, [iconSrc]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const [rx, ry, rz] = restPose;

    if (reduceMotion) {
      groupRef.current.rotation.set(rx, ry, rz);
      groupRef.current.position.y = 0.06;
      return;
    }

    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;
    const phase = ry * 10;
    const p = pointerRef.current;

    const restRotX = rx + Math.cos(t * 0.52 + phase) * 0.04;
    const restRotY = ry + Math.sin(t * 0.65 + phase) * 0.085;
    const restRotZ = rz + Math.sin(t * 0.42 + phase) * 0.015;

    const targetRotX = p.active ? -p.y * 0.3 : restRotX;
    const targetRotY = p.active ? p.x * 0.42 : restRotY;
    const targetRotZ = p.active ? rz * 0.4 : restRotZ;
    const targetY = p.active ? 0.12 : 0.06 + Math.sin(t * 1.05 + phase) * 0.04;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.09);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.09);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.09);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.085);
  });

  const frontZ = depth / 2;

  return (
    <group ref={groupRef} rotation={restPose} position={[0, 0.06, 0]}>
      {/* Kiln-Fired Glazed Ceramic Body with Subtle Glaze Wave Bump */}
      <RoundedBox args={[tileSize, tileSize, depth]} radius={outerRadius} smoothness={10}>
        <meshPhysicalMaterial
          color={shellColor}
          roughness={0.09}
          metalness={0.02}
          clearcoat={1}
          clearcoatRoughness={0.04}
          ior={1.54}
          reflectivity={1}
          bumpMap={layerBumpTexture ?? undefined}
          bumpScale={0.008}
        />
      </RoundedBox>

      {/* Raw Unglazed Stoneware Foot-Ring Bevel at Back Edge */}
      <RoundedBox
        args={[tileSize + 0.04, tileSize + 0.04, depth * 0.34]}
        radius={outerRadius + 0.01}
        smoothness={8}
        position={[0, 0, -depth * 0.22]}
      >
        <meshStandardMaterial color="#B7ACA0" roughness={0.86} metalness={0} />
      </RoundedBox>

      {/* Recessed Chamfered Collar Rim Around the Logo Inlay */}
      <mesh geometry={bezelGeom} position={[0, 0, frontZ + 0.002]}>
        <meshStandardMaterial color="#151E1C" transparent opacity={0.28} roughness={0.35} />
      </mesh>

      {/* Crisp Project Logo / App Icon Printed Inside the Recessed Bezel */}
      <mesh geometry={faceGeom} position={[0, 0, frontZ + 0.005]}>
        {texture ? (
          <meshBasicMaterial key="mapped-logo" map={texture} toneMapped={false} />
        ) : (
          <meshStandardMaterial key="loading-logo" color={shellColor} roughness={0.25} />
        )}
      </mesh>

      {/* Translucent Glossy Clearcoat Specular Dome Over the Logo */}
      <mesh geometry={faceGeom} position={[0, 0, frontZ + 0.011]}>
        <meshPhysicalMaterial
          color="#FFFFFF"
          transparent
          opacity={0.14}
          roughness={0.04}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.03}
          ior={1.52}
          reflectivity={1}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export const ProjectShowcase3D = memo(function ProjectShowcase3D({
  iconSrc,
  title,
  variant = 'card',
  shellColor = '#141414',
  restPose = [0.1, -0.22, 0],
}: ProjectShowcase3DProps) {
  const hasWebGL = useSyncExternalStore(subscribeNoop, detectWebGL, getServerSnapshot);
  const { ref: containerRef, isInView } = useInView({ rootMargin: '420px' });
  const reduceMotion = useStableReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny, active: true };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0, active: false };
  };

  const stageClass =
    variant === 'lead'
      ? 'h-[260px] sm:h-[330px] md:h-full md:min-h-[340px]'
      : variant === 'card'
        ? 'h-[196px] sm:h-[212px] w-full'
        : 'w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] shrink-0';

  const cameraZ = variant === 'lead' ? 4.35 : variant === 'card' ? 4.45 : 4.15;
  const showCanvas = hasWebGL && isInView && loadedSrc === iconSrc;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      aria-label={`Interactive glazed ceramic 3D icon tile for ${title}`}
      className={`relative ${stageClass} touch-pan-y bg-gradient-to-br from-[#DFE5DF] via-[#D2DAD3] to-[#C4CEC6] overflow-hidden select-none`}
    >
      {/* Immediate Glossy Ceramic Squircle Layer (prevents blank grey frame during WebGL warmup) */}
      <div
        aria-hidden={showCanvas}
        className={`w-full h-full flex items-center justify-center p-4 transition-opacity duration-300 ${
          showCanvas ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div
          style={{ backgroundColor: shellColor }}
          className={`relative aspect-square ${
            variant === 'compact' ? 'w-[76px] rounded-[18px]' : 'h-[78%] rounded-[26px]'
          } overflow-hidden shadow-[0_14px_26px_rgba(21,30,28,0.22)] ring-1 ring-black/10`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={iconSrc}
            alt={`${title} logo`}
            loading={variant === 'lead' ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />
        </div>
      </div>

      {hasWebGL && isInView && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            showCanvas ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Canvas
            frameloop={reduceMotion ? 'demand' : 'always'}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.04, cameraZ], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="w-full h-full"
          >
            <ambientLight intensity={0.75} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFFBF4" />
            <directionalLight position={[-4, -2, 4]} intensity={0.5} color="#EAF0F8" />

            <Environment resolution={128}>
              <Lightformer
                form="rect"
                intensity={2.8}
                color="#FFFFFF"
                scale={[7, 2.2, 1]}
                position={[0, 4.5, 3.2]}
                rotation={[Math.PI / 3, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={1.8}
                color="#FFF6EA"
                scale={[3.5, 6, 1]}
                position={[-4.8, 1.2, 2.5]}
                rotation={[0, Math.PI / 2.4, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.4}
                color="#FFFFFF"
                scale={3.2}
                position={[4.2, -1.2, 2.8]}
                rotation={[0, -Math.PI / 3, 0]}
              />
            </Environment>

            <GlossyPrintedIconTile
              iconSrc={iconSrc}
              shellColor={shellColor}
              restPose={restPose}
              pointerRef={pointerRef}
              reduceMotion={reduceMotion}
              onTextureReady={setLoadedSrc}
            />

            <ContactShadows
              position={[0, -1.42, 0]}
              opacity={0.34}
              scale={5.2}
              blur={2.1}
              far={2.6}
              color="#221E1A"
            />
          </Canvas>
        </div>
      )}
    </div>
  );
});

export default ProjectShowcase3D;
