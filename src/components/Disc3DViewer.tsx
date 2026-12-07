/* ==========================================================================
   ONDA OS // 2003 — Interactive Three.js 3D Spinning Optical CD-R Disc
   Grab and tilt the holographic CD-R in 3D space; ResizeObserver-aware,
   full GPU disposal, and graceful 2D fallback if WebGL is unavailable.
   ========================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SpeedMode } from '../audio/AudioEngine';

interface Props {
  coverUrl: string;
  isPlaying: boolean;
  speedMode: SpeedMode;
}

export const Disc3DViewer: React.FC<Props> = ({ coverUrl, isPlaying, speedMode }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const playingRef = useRef(isPlaying);
  const speedRef = useRef(speedMode);
  const labelMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const mountedRef = useRef(true);
  const [fallback2d, setFallback2d] = useState(false);

  useEffect(() => {
    playingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speedMode;
  }, [speedMode]);

  useEffect(() => {
    if (!labelMatRef.current) return;
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.load(coverUrl, (tex) => {
      if (cancelled || !mountedRef.current || !labelMatRef.current) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      const old = labelMatRef.current.map;
      labelMatRef.current.map = tex;
      labelMatRef.current.needsUpdate = true;
      if (old && old !== tex) old.dispose();
    });
    return () => { cancelled = true; };
  }, [coverUrl]);

  useEffect(() => {
    mountedRef.current = true;
    const el = mountRef.current;
    if (!el) return;

    const w = el.clientWidth || 260;
    const h = el.clientHeight || 225;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFallback2d(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, w / h, 0.1, 50);
    camera.position.set(0, 0, 5.2);

    scene.add(new THREE.AmbientLight(0xd8eefc, 0.95));
    const keyLight = new THREE.DirectionalLight(0x7be0ff, 2.2);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xff2c40, 2.6, 14);
    rimLight.position.set(-3.2, -1.8, 3.2);
    scene.add(rimLight);

    const aeroLight = new THREE.PointLight(0x38ff14, 1.1, 10);
    aeroLight.position.set(2.5, -2.5, 2.5);
    scene.add(aeroLight);

    const discGroup = new THREE.Group();
    scene.add(discGroup);

    const ringGeo = new THREE.RingGeometry(0.46, 1.62, 64);
    const loader = new THREE.TextureLoader();
    const initialTex = loader.load(coverUrl);
    initialTex.colorSpace = THREE.SRGBColorSpace;

    const pos = ringGeo.attributes.position;
    const uv = ringGeo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      uv.setXY(i, (x / 3.24) + 0.5, (y / 3.24) + 0.5);
    }

    const labelMat = new THREE.MeshStandardMaterial({
      map: initialTex,
      metalness: 0.32,
      roughness: 0.22,
      side: THREE.FrontSide
    });
    labelMatRef.current = labelMat;
    const topLabel = new THREE.Mesh(ringGeo, labelMat);
    topLabel.position.z = 0.032;
    discGroup.add(topLabel);

    const backGeo = new THREE.RingGeometry(0.46, 1.62, 64);
    const backMat = new THREE.MeshPhysicalMaterial({
      color: 0xaad9f5,
      metalness: 0.92,
      roughness: 0.12,
      iridescence: 1.0,
      iridescenceIOR: 1.5,
      side: THREE.BackSide
    });
    const backFace = new THREE.Mesh(backGeo, backMat);
    backFace.position.z = -0.032;
    discGroup.add(backFace);

    const edgeGeo = new THREE.CylinderGeometry(1.63, 1.63, 0.064, 64, 1, true);
    edgeGeo.rotateX(Math.PI / 2);
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xcbe9fa,
      metalness: 0.9,
      roughness: 0.18
    });
    discGroup.add(new THREE.Mesh(edgeGeo, edgeMat));

    const hubGeo = new THREE.RingGeometry(0.24, 0.47, 48);
    const hubMat = new THREE.MeshPhysicalMaterial({
      color: 0xe6f7ff,
      metalness: 0.25,
      roughness: 0.08,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide
    });
    const hub = new THREE.Mesh(hubGeo, hubMat);
    hub.position.z = 0.033;
    discGroup.add(hub);

    const sheenGeo = new THREE.RingGeometry(0.47, 1.62, 64);
    const sheenMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      metalness: 0.85,
      roughness: 0.1,
      iridescence: 1.0,
      transparent: true,
      opacity: 0.18,
      side: THREE.FrontSide
    });
    const sheen = new THREE.Mesh(sheenGeo, sheenMat);
    sheen.position.z = 0.036;
    discGroup.add(sheen);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let rotX = 0.22;
    let rotY = -0.28;
    let spinZ = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      try {
        (e.target as HTMLElement).setPointerCapture(e.pointerId);
      } catch { /* ignore */ }
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      rotY += dx * 0.012;
      rotX = Math.max(-1.2, Math.min(1.2, rotX + dy * 0.012));
    };
    const onUp = () => { dragging = false; };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);

    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver((entries) => {
          const rect = entries[0]?.contentRect;
          if (!rect || rect.width < 20 || rect.height < 20) return;
          camera.aspect = rect.width / rect.height;
          camera.updateProjectionMatrix();
          renderer.setSize(rect.width, rect.height);
        })
      : null;
    ro?.observe(el);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      if (playingRef.current) {
        const mult = speedRef.current === 'slowed' ? 0.55 : speedRef.current === 'speedup' ? 1.75 : 1.0;
        spinZ -= dt * 2.1 * mult;
      } else {
        spinZ -= dt * 0.16;
      }

      if (!dragging) {
        rotX += (0.2 + Math.sin(t * 0.9) * 0.08 - rotX) * 0.03;
        rotY += (-0.22 + Math.cos(t * 0.7) * 0.14 - rotY) * 0.03;
      }

      discGroup.rotation.set(rotX, rotY, spinZ);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (labelMat.map) labelMat.map.dispose();
      initialTex.dispose();
      ringGeo.dispose();
      labelMat.dispose();
      backGeo.dispose();
      backMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      hubGeo.dispose();
      hubMat.dispose();
      sheenGeo.dispose();
      sheenMat.dispose();
      labelMatRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  if (fallback2d) {
    return (
      <div style={{ width: '100%', height: '100%', minHeight: 200, display: 'grid', placeItems: 'center' }}>
        <div style={{
          width: 180, height: 180, borderRadius: '50%', overflow: 'hidden',
          border: '3px solid rgba(182, 232, 255, 0.7)', position: 'relative',
          boxShadow: '0 0 28px rgba(76, 212, 255, 0.35)'
        }}>
          <img src={coverUrl} alt="CD-R" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{
            position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
            width: 34, height: 34, borderRadius: '50%', background: '#071019', border: '6px solid rgba(220,245,255,0.55)'
          }} />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{ width: '100%', height: '100%', minHeight: 200, position: 'relative' }}
      title="Зажми и крути 3D CD-R мышкой!"
    />
  );
};
