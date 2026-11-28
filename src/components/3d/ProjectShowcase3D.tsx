"use client";
import React, { memo, useMemo, useRef, useState, useEffect, useSyncExternalStore } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useInView } from '@/hooks/useInView';
import { useStableReducedMotion } from '@/hooks/useStableReducedMotion';

interface ProjectShowcase3DProps {
  iconSrc: string;
  title: string;
  variant?: 'stage' | 'lead' | 'card' | 'compact';
  shellColor?: string;
  restPose?: [number, number, number];
  lightBackdrop?: boolean;
  preloadIconSrcs?: string[];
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

const TEXTURE_CACHE = new Map<string, THREE.Texture>();

/** Procedural subtle kiln-glaze wave bump map for glazed ceramic bevel highlights. */
function createCeramicGlazeBumpTexture(): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  for (let y = 0; y < canvas.height; y++) {
    const wave =
      Math.sin((y / canvas.height) * Math.PI * 14) * 14 +
      Math.cos((y / canvas.height) * Math.PI * 6) * 8;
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
  const shellMatRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const elapsedRef = useRef(0);
  const prevIconSrcRef = useRef(iconSrc);
  const spinImpulseRef = useRef(0);
  const onReadyRef = useRef(onTextureReady);
  const [asyncTexture, setAsyncTexture] = useState<{
    src: string;
    tex: THREE.Texture;
  } | null>(null);

  const targetColor = useMemo(() => new THREE.Color(shellColor), [shellColor]);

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
    if (TEXTURE_CACHE.has(iconSrc)) {
      return;
    }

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
        TEXTURE_CACHE.set(iconSrc, tex);
        setAsyncTexture({ src: iconSrc, tex });
        onReadyRef.current?.(iconSrc);
      },
      undefined,
      () => {
        if (active) setAsyncTexture(null);
      },
    );

    return () => {
      active = false;
    };
  }, [iconSrc]);

  const cachedTexture = TEXTURE_CACHE.get(iconSrc) ?? null;
  const texture = cachedTexture ?? (asyncTexture?.src === iconSrc ? asyncTexture.tex : null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const [rx, ry, rz] = restPose;

    if (prevIconSrcRef.current !== iconSrc) {
      prevIconSrcRef.current = iconSrc;
      if (!reduceMotion) {
        spinImpulseRef.current = Math.PI * 1.15;
      }
    }

    if (shellMatRef.current) {
      shellMatRef.current.color.lerp(targetColor, reduceMotion ? 1 : 0.14);
    }

    if (reduceMotion) {
      spinImpulseRef.current = 0;
      groupRef.current.rotation.set(rx, ry, rz);
      groupRef.current.position.y = 0.06;
      return;
    }

    elapsedRef.current += Math.min(delta, 0.05);
    const t = elapsedRef.current;
    const phase = ry * 10;
    const p = pointerRef.current;

    spinImpulseRef.current = THREE.MathUtils.lerp(spinImpulseRef.current, 0, 0.11);

    const restRotX = rx + Math.cos(t * 0.52 + phase) * 0.04;
    const restRotY = ry + Math.sin(t * 0.65 + phase) * 0.085;
    const restRotZ = rz + Math.sin(t * 0.42 + phase) * 0.015;

    const targetRotX = p.active ? -p.y * 0.3 : restRotX;
    const targetRotY = (p.active ? p.x * 0.42 : restRotY) + spinImpulseRef.current;
    const targetRotZ = p.active ? rz * 0.4 : restRotZ;
    const targetY = p.active ? 0.12 : 0.06 + Math.sin(t * 1.05 + phase) * 0.04;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.09);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.11);
    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.09);
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.085);
  });

  const frontZ = depth / 2;

  return (
    <group ref={groupRef} rotation={restPose} position={[0, 0.06, 0]}>
      {/* Kiln-Fired Glazed Ceramic Body with Subtle Glaze Wave Bump */}
      <RoundedBox args={[tileSize, tileSize, depth]} radius={outerRadius} smoothness={10}>
        <meshPhysicalMaterial
          ref={shellMatRef}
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
          <meshBasicMaterial key={iconSrc} map={texture} toneMapped={false} />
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

function StageViewportSync({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const setSize = useThree((s) => s.setSize);
  const invalidate = useThree((s) => s.invalidate);
  const lastSizeRef = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rafId = 0;
    const sync = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const last = lastSizeRef.current;
      if (Math.abs(rect.width - last.w) < 1 && Math.abs(rect.height - last.h) < 1) {
        return;
      }
      lastSizeRef.current = { w: rect.width, h: rect.height };
      setSize(rect.width, rect.height, rect.top, rect.left);
      invalidate();
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(sync);
    };

    sync();
    const ro = new ResizeObserver(scheduleSync);
    ro.observe(el);
    window.addEventListener('resize', scheduleSync, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', scheduleSync);
    };
  }, [containerRef, setSize, invalidate]);

  return null;
}

export const ProjectShowcase3D = memo(function ProjectShowcase3D({
  iconSrc,
  title,
  variant = 'card',
  shellColor = '#141414',
  restPose = [0.1, -0.22, 0],
  lightBackdrop = false,
  preloadIconSrcs,
}: ProjectShowcase3DProps) {
  const hasWebGL = useSyncExternalStore(subscribeNoop, detectWebGL, getServerSnapshot);
  const { ref: containerRef, isInView, hasEntered } = useInView({ rootMargin: '420px' });
  const reduceMotion = useStableReducedMotion();
  const pointerRef = useRef({ x: 0, y: 0, active: false });
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!hasWebGL || !hasEntered || !preloadIconSrcs?.length) return;
    let active = true;
    const loader = new THREE.TextureLoader();

    for (const src of preloadIconSrcs) {
      if (!src || TEXTURE_CACHE.has(src)) continue;
      loader.load(src, (tex) => {
        if (!active || TEXTURE_CACHE.has(src)) {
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
        TEXTURE_CACHE.set(src, tex);
      });
    }

    return () => {
      active = false;
    };
  }, [hasWebGL, hasEntered, preloadIconSrcs]);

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
    variant === 'stage'
      ? 'h-[320px] sm:h-[380px] lg:h-full lg:min-h-[460px] w-full'
      : variant === 'lead'
        ? 'h-[260px] sm:h-[330px] md:h-full md:min-h-[340px]'
        : variant === 'card'
          ? 'h-[196px] sm:h-[212px] w-full'
          : 'w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] shrink-0';

  const bgClass =
    variant === 'stage'
      ? 'bg-transparent'
      : 'bg-gradient-to-br from-[#DFE5DF] via-[#D2DAD3] to-[#C4CEC6]';

  const cameraZ =
    variant === 'stage' ? 5.35 : variant === 'lead' ? 4.35 : variant === 'card' ? 4.45 : 4.15;

  const showCanvas = hasWebGL && hasEntered && (loadedSrc === iconSrc || TEXTURE_CACHE.has(iconSrc));

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
      aria-label={`Interactive glazed ceramic 3D icon tile for ${title}`}
      className={`relative ${stageClass} touch-pan-y ${bgClass} overflow-hidden select-none`}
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
            variant === 'compact'
              ? 'w-[76px] rounded-[18px]'
              : variant === 'stage'
                ? 'h-[54%] rounded-[28px]'
                : 'h-[78%] rounded-[26px]'
          } overflow-hidden shadow-[0_14px_26px_rgba(21,30,28,0.22)] ring-1 ring-black/10`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={iconSrc}
            alt={`${title} logo`}
            loading={variant === 'lead' || variant === 'stage' ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-white/25" />
        </div>
      </div>

      {hasWebGL && hasEntered && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            showCanvas ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <Canvas
            frameloop={reduceMotion || !isInView ? 'demand' : 'always'}
            resize={{ scroll: false, offsetSize: true, debounce: { scroll: 50, resize: 80 } }}
            eventSource={containerRef as React.RefObject<HTMLElement>}
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.04, cameraZ], fov: 38 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            className="w-full h-full block"
          >
            <StageViewportSync containerRef={containerRef} />
            <ambientLight intensity={0.78} />
            <directionalLight position={[4, 6, 5]} intensity={1.45} color="#FFFBF4" />
            <directionalLight position={[-4, -2, 4]} intensity={0.55} color="#EAF0F8" />

            <Environment resolution={64}>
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
              key={lightBackdrop ? 'light' : 'dark'}
              position={[0, -1.42, 0]}
              opacity={lightBackdrop ? 0.22 : variant === 'stage' ? 0.52 : 0.34}
              frames={1}
              resolution={256}
              scale={5.2}
              blur={2.1}
              far={2.6}
              color={lightBackdrop ? '#443420' : '#0B1110'}
            />
          </Canvas>
        </div>
      )}
    </div>
  );
});

export default ProjectShowcase3D;
