/* ==========================================================================
   type_0_Studio.exe — Interactive ONDA ANDAR Cover Art Generator (800×800 PNG)
   Upload any local image or pick an archive frame, stamp ONDA's skull overlay
   (cachalot/RANE ghost, red flare, acid green, doodle), apply Source Engine
   face blur, KC2D glacial tint, Xerox B&W, CRT scanlines, & download as PNG!
   ========================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  onUnlockEgg: (id: string, msg?: string) => void;
}

const PRESET_BGS = [
  { label: 'Финский дом (RANE)', src: './assets/photos/finland_house.jpg' },
  { label: 'Заброшенный завод', src: './assets/photos/hero_oneway.jpg' },
  { label: 'Файер на льду', src: './assets/photos/flare_ice.jpg' },
  { label: 'CRT-селфи', src: './assets/photos/crt_selfie.jpg' },
  { label: 'Кошка Маруська', src: './assets/photos/cat_maruska.jpg' },
  { label: 'Моделька на Сурсе', src: './assets/photos/blurred_adidas.jpg' },
  { label: 'Мерзавчик 🔐', src: './assets/photos/merzavchik.jpg' },
  { label: 'Додж неоновый', src: './assets/photos/dodge_neon_stars.jpg' }
];

type SkullStyle = 'ghost' | 'red' | 'green' | 'doodle' | 'none';
type ColorGrade = 'kc2d' | 'raw' | 'xerox' | 'red_weather';

export const Type0StudioApp: React.FC<Props> = ({ onUnlockEgg }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const blobUrlRef = useRef<string | null>(null);
  const [bgSrc, setBgSrc] = useState(PRESET_BGS[0].src);
  const [skull, setSkull] = useState<SkullStyle>('ghost');
  const [skullOpacity, setSkullOpacity] = useState(0.55);
  const [skullScale, setSkullScale] = useState(0.72);
  const [grade, setGrade] = useState<ColorGrade>('kc2d');
  const [sourceBlur, setSourceBlur] = useState(false);
  const [crtLines, setCrtLines] = useState(true);
  const [grain, setGrain] = useState(true);
  const [title, setTitle] = useState('ONDA ANDAR');
  const [subtitle, setSubtitle] = useState('#2016 // TYPE_0');
  const [fontStyle, setFontStyle] = useState<'kc2d' | 'mono' | 'pixel'>('kc2d');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cancelled = false;
    const W = 800;
    const H = 800;

    const loadImg = (src: string) =>
      new Promise<HTMLImageElement>((resolve, reject) => {
        const im = new Image();
        im.crossOrigin = 'anonymous';
        im.onload = () => resolve(im);
        im.onerror = reject;
        im.src = src;
      });

    const skullPath =
      skull === 'red' || skull === 'ghost'
        ? './assets/gfx/skull_red.png'
        : skull === 'green'
          ? './assets/gfx/skull_green.png'
          : skull === 'doodle'
            ? './assets/gfx/doodle_white.png'
            : null;

    Promise.all([loadImg(bgSrc), skullPath ? loadImg(skullPath) : Promise.resolve(null)])
      .then(([bgImg, skImg]) => {
        if (cancelled) return;
        ctx.clearRect(0, 0, W, H);

        // Cover-crop background
        const scale = Math.max(W / bgImg.width, H / bgImg.height);
        const dw = bgImg.width * scale;
        const dh = bgImg.height * scale;
        const dx = (W - dw) / 2;
        const dy = (H - dh) / 2;

        ctx.save();
        if (grade === 'xerox') {
          ctx.filter = 'grayscale(1) contrast(1.42) brightness(1.04)';
        } else if (grade === 'kc2d') {
          ctx.filter = 'contrast(1.12) saturate(0.85)';
        } else if (grade === 'red_weather') {
          ctx.filter = 'contrast(1.18) saturate(1.15)';
        }
        ctx.drawImage(bgImg, dx, dy, dw, dh);
        ctx.restore();

        // Color atmosphere wash
        if (grade === 'kc2d') {
          ctx.fillStyle = 'rgba(12, 138, 198, 0.34)';
          ctx.fillRect(0, 0, W, H);
        } else if (grade === 'red_weather') {
          ctx.fillStyle = 'rgba(182, 20, 38, 0.28)';
          ctx.fillRect(0, 0, W, H);
        }

        // Source Engine face blur ("моделька на Сурсе")
        if (sourceBlur) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(W / 2, H * 0.45, 165, 0, Math.PI * 2);
          ctx.clip();
          ctx.filter = 'blur(22px)';
          ctx.drawImage(bgImg, dx, dy, dw, dh);
          ctx.restore();
        }

        // Skull / Doodle Stamp Overlay
        if (skImg) {
          ctx.save();
          ctx.globalAlpha = skullOpacity;
          if (skull === 'ghost') {
            ctx.filter = 'brightness(1.8) saturate(0.25) blur(1px)';
            ctx.globalCompositeOperation = 'screen';
          }
          const sw = W * skullScale;
          const sh = H * skullScale;
          ctx.drawImage(skImg, (W - sw) / 2, (H - sh) / 2, sw, sh);
          ctx.restore();
        }

        // CRT Scanlines
        if (crtLines) {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
          for (let y = 0; y < H; y += 5) {
            ctx.fillRect(0, y, W, 2);
          }
        }

        // Film grain speckles
        if (grain) {
          ctx.fillStyle = 'rgba(255,255,255,0.08)';
          for (let i = 0; i < 1800; i++) {
            ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2);
          }
        }

        // Subtle vignette
        const vg = ctx.createRadialGradient(W / 2, H / 2, W * 0.28, W / 2, H / 2, W * 0.72);
        vg.addColorStop(0, 'rgba(0,0,0,0)');
        vg.addColorStop(1, 'rgba(0,0,0,0.52)');
        ctx.fillStyle = vg;
        ctx.fillRect(0, 0, W, H);

        // Typography overlay
        if (title.trim()) {
          ctx.save();
          ctx.textAlign = 'center';
          ctx.shadowColor = 'rgba(0,0,0,0.8)';
          ctx.shadowBlur = 16;
          ctx.fillStyle = grade === 'xerox' ? '#ffffff' : '#f2f9ff';
          ctx.font =
            fontStyle === 'kc2d'
              ? '700 72px "Cormorant Garamond", Georgia, serif'
              : fontStyle === 'pixel'
                ? '700 56px "Pixelify Sans", monospace'
                : '700 48px "JetBrains Mono", monospace';
          ctx.fillText(title.trim(), W / 2, H - 84);
          ctx.restore();
        }
        if (subtitle.trim()) {
          ctx.save();
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(230, 245, 255, 0.85)';
          ctx.font = '600 20px "JetBrains Mono", monospace';
          ctx.fillText(subtitle.trim(), W / 2, H - 38);
          ctx.restore();
        }

        // Tiny type_0 corner registration stamp
        ctx.save();
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.font = '700 16px "JetBrains Mono", monospace';
        ctx.fillText('TYPE_0 // TRV', 26, 38);
        ctx.restore();
      })
      .catch(() => {});

    return () => { cancelled = true; };
  }, [bgSrc, skull, skullOpacity, skullScale, grade, sourceBlur, crtLines, grain, title, subtitle, fontStyle]);

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
    };
  }, []);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (blobUrlRef.current) URL.revokeObjectURL(blobUrlRef.current);
    const url = URL.createObjectURL(file);
    blobUrlRef.current = url;
    setBgSrc(url);
    audioEngine.playSfx('click');
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    audioEngine.playSfx('egg');
    onUnlockEgg('type_0_artist', '«Странный художник, рисую маяк» — ты создал обложку в type_0_Studio.exe!');
    const link = document.createElement('a');
    link.download = `onda_type0_${title.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '_') || 'cover'}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#0b1219' }}>
      <div className="explorer-toolbar">
        <div className="address-bar">🎨 type_0_Studio.exe — Генератор обложек ONDA ANDAR (800×800 PNG)</div>
        <button className="wa-btn primary" onClick={handleDownload}>💾 СКАЧАТЬ PNG</button>
      </div>

      <div className="app-split-studio" style={{ flex: 1, minHeight: 0 }}>
        {/* Live 800x800 Canvas Preview */}
        <div style={{
          display: 'grid', placeItems: 'center', padding: 16,
          background: 'repeating-conic-gradient(#0f1822 0% 25%, #0a1118 0% 50%) 50% / 20px 20px',
          overflow: 'hidden'
        }}>
          <canvas
            ref={canvasRef}
            width={800}
            height={800}
            style={{
              width: 'min(420px, 100%)',
              maxHeight: '100%',
              aspectRatio: '1',
              borderRadius: 4,
              border: '1px solid rgba(182,232,255,0.45)',
              boxShadow: '0 16px 40px rgba(0,0,0,0.72)'
            }}
          />
        </div>

        {/* Studio Controls Sidebar */}
        <div style={{
          borderLeft: '1px solid rgba(154,224,255,0.18)', background: '#0d1722',
          padding: 12, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 12, fontSize: 11.5
        }}>
          <div>
            <div className="sm-right-title">1. ФОН (АРХИВ ИЛИ СВОЁ ФОТО)</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, marginTop: 5 }}>
              {PRESET_BGS.map((p) => (
                <button
                  key={p.src}
                  onClick={() => { setBgSrc(p.src); audioEngine.playSfx('click'); }}
                  title={p.label}
                  style={{
                    padding: 1, borderRadius: 3, overflow: 'hidden', cursor: 'pointer', aspectRatio: '1',
                    border: bgSrc === p.src ? '2px solid var(--cyan)' : '1px solid rgba(154,224,255,0.22)',
                    background: '#000'
                  }}
                >
                  <img src={p.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
            <label className="wa-btn" style={{ display: 'block', textAlign: 'center', marginTop: 6 }}>
              📁 Загрузить своё фото с ПК
              <input type="file" accept="image/*" onChange={handleUpload} style={{ display: 'none' }} />
            </label>
          </div>

          <div>
            <div className="sm-right-title">2. ШТАМП ЧЕРЕПА ONDA ANDAR</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginTop: 5 }}>
              {([
                ['ghost', 'Cachalot'],
                ['red', 'Красный'],
                ['green', 'Кислотный'],
                ['doodle', 'Скетч'],
                ['none', 'Без черепа']
              ] as [SkullStyle, string][]).map(([id, lbl]) => (
                <button key={id} className={`wa-btn ${skull === id ? 'primary' : ''}`} style={{ padding: '4px 4px', fontSize: 10 }} onClick={() => setSkull(id)}>
                  {lbl}
                </button>
              ))}
            </div>
            {skull !== 'none' && (
              <div style={{ marginTop: 7, display: 'flex', flexDirection: 'column', gap: 4 }}>
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--ink-muted)' }}>
                  <span>Прозрачность</span><span>{Math.round(skullOpacity * 100)}%</span>
                </label>
                <input type="range" min={0.15} max={1} step={0.05} value={skullOpacity} onChange={(e) => setSkullOpacity(Number(e.target.value))} style={{ accentColor: '#4cd4ff' }} />
                <label style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10.5, color: 'var(--ink-muted)' }}>
                  <span>Размер черепа</span><span>{Math.round(skullScale * 100)}%</span>
                </label>
                <input type="range" min={0.3} max={1.05} step={0.05} value={skullScale} onChange={(e) => setSkullScale(Number(e.target.value))} style={{ accentColor: '#4cd4ff' }} />
              </div>
            )}
          </div>

          <div>
            <div className="sm-right-title">3. ЦВЕТ И ЭФФЕКТЫ</div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, marginTop: 5 }}>
              {([
                ['kc2d', '❄ Лёд KC2D'],
                ['red_weather', '🔴 Red Weather'],
                ['xerox', '📄 Ксерокс Ч/Б'],
                ['raw', '📷 Оригинал']
              ] as [ColorGrade, string][]).map(([id, lbl]) => (
                <button key={id} className={`wa-btn ${grade === id ? 'primary' : ''}`} style={{ padding: '4px', fontSize: 10 }} onClick={() => setGrade(id)}>
                  {lbl}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 6 }}>
              <button className={`dsp-pill ${sourceBlur ? 'on' : ''}`} style={{ flex: 1 }} onClick={() => setSourceBlur((v) => !v)}>
                Блюр лица (Source)
              </button>
              <button className={`dsp-pill ${crtLines ? 'on-green' : ''}`} style={{ flex: 1 }} onClick={() => setCrtLines((v) => !v)}>
                CRT-линии
              </button>
              <button className={`dsp-pill ${grain ? 'on-green' : ''}`} style={{ flex: 1 }} onClick={() => setGrain((v) => !v)}>
                Зерно
              </button>
            </div>
          </div>

          <div>
            <div className="sm-right-title">4. ТИПОГРАФИКА</div>
            <input className="explorer-search" style={{ width: '100%', marginTop: 5 }} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Заголовок релиза" />
            <input className="explorer-search" style={{ width: '100%', marginTop: 5 }} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Подзаголовок (#2016)" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, marginTop: 6 }}>
              <button className={`wa-btn ${fontStyle === 'kc2d' ? 'primary' : ''}`} style={{ fontSize: 10 }} onClick={() => setFontStyle('kc2d')}>KC2D Serif</button>
              <button className={`wa-btn ${fontStyle === 'pixel' ? 'primary' : ''}`} style={{ fontSize: 10 }} onClick={() => setFontStyle('pixel')}>KYOTEN Px</button>
              <button className={`wa-btn ${fontStyle === 'mono' ? 'primary' : ''}`} style={{ fontSize: 10 }} onClick={() => setFontStyle('mono')}>#2016 Mono</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
