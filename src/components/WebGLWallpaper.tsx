/* ==========================================================================
   ONDA OS // 2003 — Three.js Live Interactive WebGL Wallpaper Engine
   Custom GLSL glacial refraction + bass-reactive ice ripple + CRT scanlines
   + 3D perspective drifting arctic snow / CS 1.6 de_survivor blizzard.
   Includes clean GPU resource disposal & graceful CSS fallback if WebGL fails.
   ========================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { WallpaperDef } from '../data/ondaData';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  wallpaper: WallpaperDef;
  crtMode: boolean;
  sleepMode: boolean;
  moodTint?: [number, number, number] | null;
}

const VERT_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const FRAG_SHADER = `
  uniform sampler2D uTex;
  uniform float uTime;
  uniform float uBass;
  uniform vec2 uMouse;
  uniform vec2 uRes;
  uniform vec2 uTexRes;
  uniform vec3 uTint;
  uniform float uCrt;
  uniform float uSleep;
  varying vec2 vUv;

  vec2 coverUv(vec2 uv, vec2 res, vec2 texRes) {
    float rs = res.x / max(res.y, 1.0);
    float ts = texRes.x / max(texRes.y, 1.0);
    vec2 s = rs > ts ? vec2(1.0, ts / rs) : vec2(rs / ts, 1.0);
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 uv = vUv;

    vec2 parallax = (uMouse - 0.5) * 0.022;
    vec2 cuv = coverUv(uv, uRes, uTexRes) + parallax;

    float dist = distance(uv, vec2(0.5, 0.5));
    float ripple = sin(dist * 24.0 - uTime * 3.4) * (0.002 + uBass * 0.012);
    cuv += normalize(uv - 0.5 + 0.0001) * ripple;

    float ca = 0.0018 + uCrt * 0.0045 + uBass * 0.005;
    float r = texture2D(uTex, cuv + vec2(ca, 0.0)).r;
    float g = texture2D(uTex, cuv).g;
    float b = texture2D(uTex, cuv - vec2(ca, 0.0)).b;
    vec3 col = vec3(r, g, b);

    float vig = smoothstep(1.18, 0.25, dist);
    col = mix(col, col * (0.55 + uTint * 0.9), 0.36);
    col *= (0.48 + 0.52 * vig);

    float aurora = smoothstep(0.6, 1.0, uv.y) * (0.09 + 0.06 * sin(uv.x * 5.0 + uTime * 0.6));
    col += uTint * aurora;

    if (uCrt > 0.01) {
      float scan = 0.84 + 0.16 * sin(gl_FragCoord.y * 1.9);
      col *= mix(1.0, scan, uCrt);
      vec3 crtGreen = vec3(col.r * 0.45, col.g * 1.15 + 0.04, col.b * 0.58);
      col = mix(col, crtGreen, uCrt * 0.62);
    }

    col *= mix(1.0, 0.38, uSleep);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const WebGLWallpaper: React.FC<Props> = ({ wallpaper, crtMode, sleepMode, moodTint }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  const uniformsRef = useRef<{
    uTex: { value: THREE.Texture };
    uTime: { value: number };
    uBass: { value: number };
    uMouse: { value: THREE.Vector2 };
    uRes: { value: THREE.Vector2 };
    uTexRes: { value: THREE.Vector2 };
    uTint: { value: THREE.Vector3 };
    uCrt: { value: number };
    uSleep: { value: number };
  } | null>(null);
  const snowMatRef = useRef<THREE.PointsMaterial | null>(null);
  const blizzardRef = useRef<boolean>(Boolean(wallpaper.blizzard));
  const targetCrtRef = useRef(crtMode ? 1 : 0);
  const targetSleepRef = useRef(sleepMode ? 1 : 0);
  const targetTintRef = useRef(new THREE.Vector3(...(moodTint || wallpaper.tint)));
  const mountedRef = useRef(true);

  useEffect(() => {
    const t = moodTint || wallpaper.tint;
    targetTintRef.current.set(t[0], t[1], t[2]);
  }, [moodTint, wallpaper.tint]);

  useEffect(() => {
    targetCrtRef.current = crtMode ? 1 : 0;
  }, [crtMode]);

  useEffect(() => {
    targetSleepRef.current = sleepMode ? 1 : 0;
  }, [sleepMode]);

  useEffect(() => {
    blizzardRef.current = Boolean(wallpaper.blizzard);
    let cancelled = false;
    if (uniformsRef.current) {
      const loader = new THREE.TextureLoader();
      loader.load(wallpaper.image, (tex) => {
        if (cancelled || !mountedRef.current || !uniformsRef.current) {
          tex.dispose();
          return;
        }
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        const old = uniformsRef.current.uTex.value;
        uniformsRef.current.uTex.value = tex;
        const img = tex.image as HTMLImageElement;
        if (img && img.width) {
          uniformsRef.current.uTexRes.value.set(img.width, img.height);
        }
        if (old && old !== tex) old.dispose();
      });
    }
    if (snowMatRef.current) {
      snowMatRef.current.color.setHex(wallpaper.snowColor);
    }
    return () => { cancelled = true; };
  }, [wallpaper]);

  useEffect(() => {
    mountedRef.current = true;
    const el = containerRef.current;
    if (!el) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: false, powerPreference: 'high-performance' });
    } catch {
      setFallbackMode(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.zIndex = '0';
    renderer.domElement.style.pointerEvents = 'none';
    el.appendChild(renderer.domElement);

    const bgScene = new THREE.Scene();
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const placeholder = new THREE.DataTexture(new Uint8Array([10, 22, 34, 255]), 1, 1);
    placeholder.needsUpdate = true;

    const uniforms = {
      uTex: { value: placeholder as THREE.Texture },
      uTime: { value: 0 },
      uBass: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uTexRes: { value: new THREE.Vector2(16, 9) },
      uTint: { value: new THREE.Vector3(wallpaper.tint[0], wallpaper.tint[1], wallpaper.tint[2]) },
      uCrt: { value: crtMode ? 1 : 0 },
      uSleep: { value: sleepMode ? 1 : 0 }
    };
    uniformsRef.current = uniforms;

    const loader = new THREE.TextureLoader();
    loader.load(wallpaper.image, (tex) => {
      if (!mountedRef.current) {
        tex.dispose();
        return;
      }
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      const old = uniforms.uTex.value;
      uniforms.uTex.value = tex;
      const img = tex.image as HTMLImageElement;
      if (img && img.width) uniforms.uTexRes.value.set(img.width, img.height);
      if (old && old !== tex) old.dispose();
    });

    const quadGeo = new THREE.PlaneGeometry(2, 2);
    const quadMat = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      depthWrite: false
    });
    bgScene.add(new THREE.Mesh(quadGeo, quadMat));

    const snowScene = new THREE.Scene();
    const snowCam = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    snowCam.position.z = 8;

    const count = 420;
    const positions = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 22;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      speeds[i] = 0.012 + Math.random() * 0.024;
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const snowMat = new THREE.PointsMaterial({
      color: wallpaper.snowColor,
      size: 0.085,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    snowMatRef.current = snowMat;
    const points = new THREE.Points(snowGeo, snowMat);
    snowScene.add(points);

    const mouseTarget = new THREE.Vector2(0.5, 0.5);
    const onMove = (e: MouseEvent) => {
      mouseTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uRes.value.set(window.innerWidth, window.innerHeight);
      snowCam.aspect = window.innerWidth / window.innerHeight;
      snowCam.updateProjectionMatrix();
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('resize', onResize);

    renderer.autoClear = false;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      uniforms.uTime.value += dt;

      const bass = audioEngine.getBassEnergy();
      uniforms.uBass.value += (bass - uniforms.uBass.value) * 0.18;
      uniforms.uMouse.value.lerp(mouseTarget, 0.06);
      uniforms.uCrt.value += (targetCrtRef.current - uniforms.uCrt.value) * 0.12;
      uniforms.uSleep.value += (targetSleepRef.current - uniforms.uSleep.value) * 0.08;
      uniforms.uTint.value.lerp(targetTintRef.current, 0.045);

      const posAttr = snowGeo.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const mult = blizzardRef.current ? 4.4 : 1.0 + uniforms.uBass.value * 2.2;
      const wind = blizzardRef.current ? -0.14 : 0.008;

      for (let i = 0; i < count; i++) {
        arr[i * 3 + 1] -= speeds[i] * mult;
        arr[i * 3] += wind + Math.sin(uniforms.uTime.value + i) * 0.004;
        if (arr[i * 3 + 1] < -7.5) {
          arr[i * 3 + 1] = 7.5;
          arr[i * 3] = (Math.random() - 0.5) * 22;
        }
        if (arr[i * 3] < -11.5) arr[i * 3] = 11.5;
        if (arr[i * 3] > 11.5) arr[i * 3] = -11.5;
      }
      posAttr.needsUpdate = true;

      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.clearDepth();
      renderer.render(snowScene, snowCam);
    };
    animate();

    return () => {
      mountedRef.current = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      if (uniforms.uTex.value) uniforms.uTex.value.dispose();
      placeholder.dispose();
      quadGeo.dispose();
      quadMat.dispose();
      snowGeo.dispose();
      snowMat.dispose();
      uniformsRef.current = null;
      snowMatRef.current = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          backgroundImage: `url(${wallpaper.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: `${crtMode ? 'hue-rotate(60deg) contrast(1.15)' : ''} brightness(${sleepMode ? 0.35 : 0.62})`,
          pointerEvents: 'none'
        }}
      />
    );
  }

  return <div ref={containerRef} aria-hidden="true" />;
};
