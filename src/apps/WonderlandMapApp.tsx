/* ==========================================================================
   wonderland33.map — Interactive Cartography Viewer (04.12.2026 Teaser)
   ========================================================================== */

import React, { useState } from 'react';
import { WONDERLAND_STOPS } from '../data/ondaData';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  visited: Set<string>;
  onVisit: (id: string) => void;
}

export const WonderlandMapApp: React.FC<Props> = ({ visited, onVisit }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [invertDark, setInvertDark] = useState(true);

  const active = WONDERLAND_STOPS.find((s) => s.id === activeId);

  const pick = (id: string) => {
    setActiveId(id);
    onVisit(id);
    audioEngine.playSfx('click');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="explorer-toolbar">
        <div className="address-bar">🗺️ wonderland33.map // @spikesms2016 (04.12.2026) — Исследовано {visited.size}/7</div>
        <button className="wa-btn" onClick={() => setInvertDark((v) => !v)}>
          {invertDark ? '☀ БУМАГА' : '🌙 НОЧЬ'}
        </button>
      </div>

      <div className="app-split-map" style={{ flex: 1, minHeight: 0 }}>
        <div style={{ position: 'relative', background: invertDark ? '#060c12' : '#f4f6f7', display: 'grid', placeItems: 'center', overflow: 'hidden', borderRight: '1px solid rgba(154,224,255,0.18)' }}>
          <div style={{ position: 'relative', width: '100%', maxWidth: 560 }}>
            <img
              src="./assets/photos/wonderland33_map.jpg"
              alt="Карта wonderland33"
              style={{
                width: '100%', height: 'auto', display: 'block',
                filter: invertDark ? 'invert(0.93) hue-rotate(180deg) contrast(1.15)' : 'contrast(1.06)',
                transition: 'filter 0.3s'
              }}
            />
            {WONDERLAND_STOPS.map((loc, idx) => {
              const isVis = visited.has(loc.id);
              const isAct = activeId === loc.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => pick(loc.id)}
                  title={loc.label}
                  style={{
                    position: 'absolute',
                    left: `${loc.x}%`,
                    top: `${loc.y}%`,
                    transform: `translate(-50%, -50%) scale(${isAct ? 1.25 : 1})`,
                    width: 26,
                    height: 26,
                    borderRadius: '50%',
                    border: `2px solid ${isVis ? '#38ff14' : '#ff2b3d'}`,
                    background: isAct ? (isVis ? '#38ff14' : '#ff2b3d') : 'rgba(6, 12, 18, 0.88)',
                    color: isAct ? '#04090d' : isVis ? '#38ff14' : '#fff',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 10,
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: isVis ? '0 0 12px rgba(56,255,20,0.45)' : '0 0 12px rgba(255,43,61,0.65)',
                    transition: 'transform 0.2s'
                  }}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        <div style={{ padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflowY: 'auto' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 12, color: 'var(--flare)' }}>COMING SOON // 2026–2027</div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 28, fontWeight: 700, margin: '4px 0 8px' }}>wonderland33</div>
            <div style={{
              padding: 12, borderRadius: 5, background: 'rgba(14,26,38,0.8)',
              border: '1px solid rgba(154,224,255,0.2)', minHeight: 130
            }}>
              {active ? (
                <>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--cyan)', fontWeight: 700, marginBottom: 6 }}>
                    {active.label.toUpperCase()} — {active.ru}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.55 }}>{active.desc}</div>
                </>
              ) : (
                <div style={{ fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                  Кликай по 7 точкам на оригинальном рисунке Ивана (выложен в Telegram 4 декабря 2026), чтобы пройти весь маршрут до открытой двери <strong style={{ color: '#fff' }}>come home</strong> и открыть секрет!
                </div>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 12 }}>
            {WONDERLAND_STOPS.map((loc) => (
              <button
                key={loc.id}
                className="wa-btn"
                style={{
                  fontSize: 10,
                  borderColor: visited.has(loc.id) ? '#38ff14' : undefined,
                  color: visited.has(loc.id) ? '#38ff14' : undefined
                }}
                onClick={() => pick(loc.id)}
              >
                {visited.has(loc.id) ? '✓ ' : ''}{loc.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
