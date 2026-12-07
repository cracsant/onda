/* ==========================================================================
   ONDA OS // 2003 — Fullscreen 3D WebGL Screensaver («06:00 AURORA»)
   Vista Aurora undulating glacial ribbons + rotating 3D skull medallions
   pulsing to real Web Audio bass energy. Full GPU disposal & 250ms entry grace.
   ========================================================================== */

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { audioEngine, AudioStateSnapshot } from '../audio/AudioEngine';

interface Props {
  audioState: AudioStateSnapshot;
  onExit: () => void;
}

export const Screensaver3D: React.FC<Props> = ({ audioState, onExit }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const exitRef = useRef(onExit);
  const armedAtRef = useRef(Date.now() + 260);

  useEffect(() => {
    exitRef.current = onExit;
  }, [onExit]);

  const tryExit = () => {
    if (Date.now() >= armedAtRef.current) exitRef.current();
  };

  useEffect(() => {
    const onKey = () => tryExit();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x02060c);
    scene.fog = new THREE.FogExp2(0x02060c, 0.045);

    const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 14);

    scene.add(new THREE.AmbientLight(0x88d4f5, 0.8));
    const p1 = new THREE.PointLight(0x4cd4ff, 4, 30);
    p1.position.set(6, 5, 8);
    scene.add(p1);
    const p2 = new THREE.PointLight(0xff2b3d, 3.6, 30);
    p2.position.set(-6, -4, 7);
    scene.add(p2);

    const ribbons: THREE.Mesh[] = [];
    const colors = [0x4cd4ff, 0x38ff14, 0xff2b3d];
    for (let r = 0; r < 3; r++) {
      const geo = new THREE.PlaneGeometry(34, 4.5, 48, 8);
      const mat = new THREE.MeshBasicMaterial({
        color: colors[r],
        wireframe: true,
        transparent: true,
        opacity: 0.22
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, (r - 1) * 3.2, -4 - r * 2.5);
      mesh.rotation.x = -0.35 + r * 0.14;
      scene.add(mesh);
      ribbons.push(mesh);
    }

    const loader = new THREE.TextureLoader();
    const redTex = loader.load('./assets/gfx/skull_red.png');
    const grnTex = loader.load('./assets/gfx/skull_green.png');
    const skullGeo = new THREE.PlaneGeometry(2.2, 2.2);
    const redMat = new THREE.MeshBasicMaterial({ map: redTex, transparent: true, opacity: 0.86, side: THREE.DoubleSide });
    const grnMat = new THREE.MeshBasicMaterial({ map: grnTex, transparent: true, opacity: 0.86, side: THREE.DoubleSide });
    const skulls: { mesh: THREE.Mesh; speed: number; baseY: number; phase: number }[] = [];

    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(skullGeo, i % 3 === 0 ? grnMat : redMat);
      const baseY = (Math.random() - 0.5) * 9;
      mesh.position.set((Math.random() - 0.5) * 18, baseY, (Math.random() - 0.5) * 8);
      scene.add(mesh);
      skulls.push({ mesh, speed: 0.35 + Math.random() * 0.65, baseY, phase: Math.random() * Math.PI * 2 });
    }

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const bass = audioEngine.getBassEnergy();

      ribbons.forEach((mesh, idx) => {
        const pos = mesh.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const y = pos.getY(i);
          const z = Math.sin(x * 0.25 + t * (1.2 + idx * 0.3) + idx) * (1.2 + bass * 2.2) + Math.cos(y * 0.6 + t) * 0.5;
          pos.setZ(i, z);
        }
        pos.needsUpdate = true;
      });

      skulls.forEach((s) => {
        s.mesh.rotation.y = t * s.speed + s.phase;
        s.mesh.rotation.z = Math.sin(t * 0.7 + s.phase) * 0.2;
        s.mesh.position.y = s.baseY + Math.sin(t * 0.9 + s.phase) * 0.8;
        const sc = 0.85 + bass * 0.55;
        s.mesh.scale.set(sc, sc, 1);
      });

      camera.position.x = Math.sin(t * 0.25) * 2.2;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      ribbons.forEach((m) => {
        m.geometry.dispose();
        (m.material as THREE.Material).dispose();
      });
      skullGeo.dispose();
      redMat.dispose();
      grnMat.dispose();
      redTex.dispose();
      grnTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      onClick={tryExit}
      style={{ position: 'fixed', inset: 0, zIndex: 9500, cursor: 'pointer', background: '#02060c' }}
      title="Кликни в любом месте, чтобы вернуться на рабочий стол"
    >
      <div ref={mountRef} style={{ position: 'absolute', inset: 0 }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 20
      }}>
        <div style={{
          fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 'clamp(3.2rem, 8vw, 6.4rem)',
          fontWeight: 700, letterSpacing: '0.12em', color: '#f0f9ff', textShadow: '0 0 36px rgba(76,212,255,0.65)'
        }}>
          06:00
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, letterSpacing: '0.2em', color: '#4cd4ff', marginTop: 4 }}>
          ONDA ANDAR // {audioState.isPlaying ? `NOW PLAYING: ${audioState.track.title.toUpperCase()}` : 'SLEEP MODE AURORA'}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'rgba(200,232,250,0.55)', marginTop: 18 }}>
          НАЖМИ ЛЮБУЮ КЛАВИШУ ИЛИ КЛИКНИ ДЛЯ ВОЗВРАТА В ONDA OS
        </div>
      </div>
    </div>
  );
};
