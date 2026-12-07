/* ==========================================================================
   MyNokia_Winamp.exe — Upgraded Tactile Winamp 2.91 × Nokia S60 DSP Player
   Features: 3 live switchable skins (Glacial Aero / Nokia S60 / Blood #2016),
   Windowshade compact mode, Drag & Drop track dropzone, live 60fps FFT + Osc,
   Real-Time Slowed + Reverb + Nokia 3310 + Cachalot Deep DSP, 46 MP3s & Lyrics.
   ========================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import { audioEngine, AudioStateSnapshot, FilterMode, SpeedMode } from '../audio/AudioEngine';
import { TRACKS } from '../data/ondaData';
import wavePeaksRaw from '../data/wavePeaks.json';

const wavePeaks = wavePeaksRaw as Record<string, { d: number; p: number[] }>;

type WinampSkin = 'glacial' | 'nokia' | 'blood';

interface Props {
  audioState: AudioStateSnapshot;
  onUnlockEgg: (id: string, msg?: string) => void;
  onCollapseShade?: (shaded: boolean) => void;
}

function fmt(sec: number): string {
  if (!isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

const SKIN_STYLES: Record<WinampSkin, {
  bg: string; lcdBg: string; lcdBorder: string; text: string; sub: string; bar1: string; bar2: string; bar3: string; label: string;
}> = {
  glacial: {
    bg: 'linear-gradient(180deg, #101d28 0%, #070e15 100%)',
    lcdBg: '#030a08',
    lcdBorder: '#244b40',
    text: '#38ff14',
    sub: '#64d2ef',
    bar1: '#1ab7e8',
    bar2: '#38ff14',
    bar3: '#ff2b3d',
    label: 'AERO'
  },
  nokia: {
    bg: 'linear-gradient(180deg, #3c4854 0%, #1d252d 100%)',
    lcdBg: '#8bac0f',
    lcdBorder: '#2e3c0e',
    text: '#0f380f',
    sub: '#214c17',
    bar1: '#0f380f',
    bar2: '#235118',
    bar3: '#092209',
    label: 'NOKIA'
  },
  blood: {
    bg: 'linear-gradient(180deg, #1b0a0d 0%, #090304 100%)',
    lcdBg: '#090203',
    lcdBorder: '#57151f',
    text: '#ff384b',
    sub: '#ff96a0',
    bar1: '#8e111f',
    bar2: '#ff2b3d',
    bar3: '#ffffff',
    label: '#2016'
  }
};

export const WinampApp: React.FC<Props> = ({ audioState, onUnlockEgg, onCollapseShade }) => {
  const visRef = useRef<HTMLCanvasElement | null>(null);
  const seekRef = useRef<HTMLCanvasElement | null>(null);
  const [skin, setSkin] = useState<WinampSkin>('glacial');
  const [shaded, setShaded] = useState(false);
  const [visMode, setVisMode] = useState<'spectrum' | 'osc'>('spectrum');
  const [tab, setTab] = useState<'playlist' | 'lyrics'>('playlist');
  const [query, setQuery] = useState('');
  const [openTips, setOpenTips] = useState<Record<number, boolean>>({});
  const [dragOver, setDragOver] = useState(false);
  const peakHoldRef = useRef<Float32Array>(new Float32Array(32));

  const sk = SKIN_STYLES[skin];

  useEffect(() => {
    setOpenTips({});
  }, [audioState.currentSlug]);

  // Real-time 60fps Web Audio AnalyserNode visualization
  useEffect(() => {
    let raf = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      const c = visRef.current;
      if (!c) return;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      const w = c.width;
      const h = c.height;
      ctx.fillStyle = sk.lcdBg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = skin === 'nokia' ? 'rgba(15, 56, 15, 0.14)' : 'rgba(56, 255, 20, 0.08)';
      ctx.lineWidth = 1;
      for (let y = 12; y < h; y += 12) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (visMode === 'spectrum') {
        const freq = audioEngine.getFrequencyData();
        const bars = 32;
        const bw = (w - 8) / bars;
        const peaks = peakHoldRef.current;

        for (let i = 0; i < bars; i++) {
          const v = (freq[i * 2] || 0) / 255;
          const bh = Math.max(2, v * (h - 6));
          if (bh > peaks[i]) peaks[i] = bh;
          else peaks[i] = Math.max(2, peaks[i] - 0.55);

          const x = 4 + i * bw;
          const grad = ctx.createLinearGradient(0, h, 0, 0);
          grad.addColorStop(0, sk.bar1);
          grad.addColorStop(0.55, sk.bar2);
          grad.addColorStop(1, sk.bar3);
          ctx.fillStyle = grad;
          ctx.fillRect(x, h - 2 - bh, Math.max(3, bw - 2), bh);

          ctx.fillStyle = skin === 'nokia' ? '#0f380f' : '#ffffff';
          ctx.fillRect(x, h - 3 - peaks[i], Math.max(3, bw - 2), 2);
        }
      } else {
        const wave = audioEngine.getWaveformData();
        ctx.strokeStyle = sk.text;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        const step = w / wave.length;
        for (let i = 0; i < wave.length; i++) {
          const y = ((wave[i] - 128) / 128) * (h * 0.42) + h / 2;
          if (i === 0) ctx.moveTo(0, y);
          else ctx.lineTo(i * step, y);
        }
        ctx.stroke();
      }
    };
    render();
    return () => cancelAnimationFrame(raf);
  }, [visMode, skin, sk]);

  useEffect(() => {
    const c = seekRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const w = c.width;
    const h = c.height;
    ctx.clearRect(0, 0, w, h);

    const wp = wavePeaks[audioState.currentSlug];
    const peaks = wp ? wp.p : Array(72).fill(24);
    const prog = audioState.duration > 0 ? audioState.currentTime / audioState.duration : 0;
    const n = peaks.length;
    const gap = 1.5;
    const bw = Math.max(2, (w - (n - 1) * gap) / n);

    for (let i = 0; i < n; i++) {
      const frac = i / n;
      const bh = Math.max(3, (peaks[i] / 100) * (h - 4));
      const x = i * (bw + gap);
      ctx.fillStyle = frac <= prog ? (frac > prog - 0.03 ? '#ff2b3d' : sk.bar2) : 'rgba(130, 175, 200, 0.32)';
      ctx.fillRect(x, (h - bh) / 2, bw, bh);
    }
  }, [audioState.currentSlug, audioState.currentTime, audioState.duration, sk.bar2]);

  const handleSeekClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audioEngine.seek(frac * (audioState.duration || 30));
  };

  const cycleSkin = () => {
    const order: WinampSkin[] = ['glacial', 'nokia', 'blood'];
    const next = order[(order.indexOf(skin) + 1) % order.length];
    setSkin(next);
    audioEngine.playSfx('click');
  };

  const toggleShade = () => {
    const next = !shaded;
    setShaded(next);
    onCollapseShade?.(next);
    audioEngine.playSfx('click');
  };

  const cycleSpeed = () => {
    const order: SpeedMode[] = ['normal', 'slowed', 'speedup'];
    const next = order[(order.indexOf(audioState.speedMode) + 1) % order.length];
    audioEngine.setSpeedMode(next);
    audioEngine.playSfx('click');
    if (next !== 'normal') {
      onUnlockEgg('dsp_reverb', `Живой DSP активирован: ${next === 'slowed' ? '0.82× SLOWED TAPE' : '1.18× SPEED UP'}!`);
    }
  };

  const toggleReverb = () => {
    const next = !audioState.reverbOn;
    audioEngine.setReverb(next);
    audioEngine.playSfx('click');
    if (next) {
      onUnlockEgg('dsp_reverb', 'Включён реальный Web Audio Convolution Reverb (Ледяной зал)!');
    }
  };

  const cycleFilter = () => {
    const order: FilterMode[] = ['clean', 'nokia', 'deep'];
    const next = order[(order.indexOf(audioState.filterMode) + 1) % order.length];
    audioEngine.setFilterMode(next);
    audioEngine.playSfx('click');
    if (next !== 'clean') {
      onUnlockEgg(
        'dsp_reverb',
        next === 'nokia'
          ? 'Фильтр NOKIA 3310 (1450 Гц Bandpass) — привет MyNokia Tool 1!'
          : 'Фильтр CACHALOT DEEP (420 Гц Lowpass) — погружение под лёд!'
      );
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const slug = e.dataTransfer.getData('text/onda-track');
    if (slug) {
      audioEngine.playSfx('cd');
      audioEngine.loadAndPlay(slug, true);
    }
  };

  const filtered = TRACKS.filter((t) => {
    const q = query.trim().toLowerCase();
    return !q || `${t.title} ${t.album} ${t.artist}`.toLowerCase().includes(q);
  });

  const tr = audioState.track;

  return (
    <div
      className="winamp-shell"
      style={{
        background: sk.bg,
        outline: dragOver ? '2px dashed #4cd4ff' : 'none',
        outlineOffset: -4
      }}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(false);
      }}
      onDrop={handleDrop}
    >
      {/* Top Winamp Strip: Skin Switcher + Windowshade Toggle */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 10 }}>
        <span style={{ color: 'var(--ink-muted)', letterSpacing: '0.08em' }}>
          WINAMP 2.91 // {sk.label} {dragOver ? '· 💿 ОТПУСТИ ТРЕК!' : ''}
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          <button className="wa-btn" style={{ padding: '2px 7px', fontSize: 9.5 }} onClick={cycleSkin} title="Сменить скин плеера">
            🎨 СКИН: {sk.label}
          </button>
          <button className="wa-btn" style={{ padding: '2px 7px', fontSize: 9.5 }} onClick={toggleShade} title="Режим полоски Windowshade">
            {shaded ? '▾ РАЗВЕРНУТЬ' : '═ ПОЛОСКА'}
          </button>
        </div>
      </div>

      {/* LCD Screen */}
      <div
        className="winamp-lcd"
        style={{
          background: sk.lcdBg,
          borderColor: sk.lcdBorder,
          gridTemplateColumns: shaded ? '1fr auto' : '56px 1fr'
        }}
      >
        {!shaded && <img className="winamp-cover" src={tr.cover} alt={tr.title} />}
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <div className="winamp-marquee" style={{ color: sk.text, textShadow: skin === 'nokia' ? 'none' : `0 0 8px ${sk.text}88` }}>
              {audioState.isPlaying ? '▶ ' : '■ '}
              {tr.title} — {tr.artist}
            </div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 15, color: sk.text, flexShrink: 0 }}>
              {fmt(audioState.currentTime)}
            </div>
          </div>

          {!shaded && (
            <>
              <div className="winamp-sub" style={{ color: sk.sub }}>
                <span>{tr.album} ({tr.date.slice(0, 4)}) · {tr.streams}</span>
                <span>{fmt(audioState.duration)} · 128KBPS</span>
              </div>
              <canvas
                ref={visRef}
                className="winamp-vis-canvas"
                width={280}
                height={52}
                style={{ background: sk.lcdBg, borderColor: sk.lcdBorder }}
                onClick={() => setVisMode((m) => (m === 'spectrum' ? 'osc' : 'spectrum'))}
                title="Кликни: переключить Спектроанализатор / Осциллограф"
              />
            </>
          )}
        </div>

        {shaded && (
          <div style={{ display: 'flex', gap: 4 }}>
            <button className="wa-btn" style={{ padding: '4px 7px' }} onClick={() => audioEngine.prev()}>⏮</button>
            <button className="wa-btn primary" style={{ padding: '4px 9px' }} onClick={() => audioEngine.togglePlay()}>
              {audioState.isPlaying ? '❚❚' : '▶'}
            </button>
            <button className="wa-btn" style={{ padding: '4px 7px' }} onClick={() => audioEngine.next()}>⏭</button>
          </div>
        )}
      </div>

      {!shaded && (
        <>
          <canvas
            ref={seekRef}
            className="winamp-seek"
            width={360}
            height={24}
            onClick={handleSeekClick}
            title="Кликни по волне для перемотки"
          />

          <div className="winamp-controls">
            <button className="wa-btn" onClick={() => audioEngine.prev()} title="Предыдущий ([)">⏮</button>
            <button className="wa-btn primary" onClick={() => audioEngine.togglePlay()} title="Старт / Пауза (Space)">
              {audioState.isPlaying ? '❚❚ ПАУЗА' : '▶ ИГРАТЬ'}
            </button>
            <button className="wa-btn" onClick={() => audioEngine.stop()} title="Стоп">■</button>
            <button className="wa-btn" onClick={() => audioEngine.next()} title="Следующий (])">⏭</button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={audioState.volume}
              onChange={(e) => audioEngine.setVolume(Number(e.target.value))}
              style={{ flex: 1, accentColor: '#4cd4ff', cursor: 'pointer' }}
              aria-label="Громкость"
            />
          </div>

          {/* Live Web Audio DSP Rack */}
          <div className="dsp-rack">
            <button
              className={`dsp-pill ${audioState.speedMode !== 'normal' ? 'on' : ''}`}
              onClick={cycleSpeed}
              title="Скорость и аналоговый питч кассеты"
            >
              ⚡ {audioState.speedMode === 'slowed' ? '0.82× SLOW' : audioState.speedMode === 'speedup' ? '1.18× FAST' : '1.0× SPEED'}
            </button>
            <button
              className={`dsp-pill ${audioState.reverbOn ? 'on-green' : ''}`}
              onClick={toggleReverb}
              title="Реальный Web Audio Convolution Reverb"
            >
              ❄ REVERB: {audioState.reverbOn ? 'ON' : 'OFF'}
            </button>
            <button
              className={`dsp-pill ${audioState.filterMode !== 'clean' ? 'on' : ''}`}
              onClick={cycleFilter}
              title="Цифровые фильтры в реальном времени"
            >
              🎛 {audioState.filterMode === 'nokia' ? 'NOKIA 3310' : audioState.filterMode === 'deep' ? 'CACHALOT' : 'DSP: CLEAN'}
            </button>
          </div>

          <div className="winamp-tabs">
            <button className={`wa-btn ${tab === 'playlist' ? 'primary' : ''}`} onClick={() => setTab('playlist')}>
              ПЛЕЙЛИСТ (46)
            </button>
            <button className={`wa-btn ${tab === 'lyrics' ? 'primary' : ''}`} onClick={() => setTab('lyrics')}>
              ТЕКСТ &amp; ЛОР
            </button>
          </div>

          {tab === 'playlist' ? (
            <div className="winamp-scroll">
              <input
                className="explorer-search"
                style={{ width: '100%', marginBottom: 6 }}
                placeholder="Поиск по 46 локальным MP3..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {filtered.map((t, i) => {
                const active = t.slug === audioState.currentSlug;
                return (
                  <div
                    key={t.slug}
                    className={`row-item ${active ? 'playing' : ''}`}
                    style={{ gridTemplateColumns: '24px 1fr auto', padding: '5px 7px', fontSize: 11 }}
                    onClick={() => audioEngine.loadAndPlay(t.slug, true)}
                  >
                    <span style={{ color: active ? '#38ff14' : 'var(--ink-dim)' }}>
                      {active && audioState.isPlaying ? '▶' : String(i + 1).padStart(2, '0')}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{t.title}</div>
                      <div style={{ fontSize: 9.5, color: 'var(--ink-muted)' }}>{t.album} · {t.streams}</div>
                    </div>
                    <span style={{ fontSize: 10, color: 'var(--ink-dim)' }}>{t.duration}</span>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="winamp-scroll" style={{ padding: 10, fontFamily: 'var(--font-ui)' }}>
              <div style={{ fontSize: 11.5, color: 'var(--cyan)', marginBottom: 8, padding: '6px 8px', background: 'rgba(76,212,255,0.1)', borderLeft: '2px solid var(--cyan)' }}>
                {tr.note}
              </div>
              {tr.lyrics.map((row, idx) => {
                if (!row.line) return <div key={idx} style={{ height: 8 }} />;
                if (row.tip) {
                  return (
                    <div key={idx} style={{ marginBottom: 4 }}>
                      <span
                        onClick={() => setOpenTips((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        style={{
                          display: 'inline-block',
                          fontSize: 12.5,
                          background: 'rgba(255,43,61,0.18)',
                          borderBottom: '1px dashed #ff2b3d',
                          padding: '1px 4px',
                          cursor: 'pointer'
                        }}
                        title="Кликни — показать разбор пасхалки"
                      >
                        {row.line}
                      </span>
                      {openTips[idx] && (
                        <div style={{ margin: '4px 0 6px', padding: '6px 8px', fontSize: 11.5, background: 'rgba(10,20,30,0.9)', border: '1px solid #ff2b3d', borderRadius: 3 }}>
                          ☠ {row.tip}
                        </div>
                      )}
                    </div>
                  );
                }
                return <div key={idx} style={{ fontSize: 12.5, lineHeight: 1.55, color: '#e2eff8' }}>{row.line}</div>;
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
