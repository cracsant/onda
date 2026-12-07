/* ==========================================================================
   DCIM_ARCHIVE — Windows Vista Photo Gallery, Live 2026 Posters & Merch
   ========================================================================== */

import React, { useState } from 'react';
import { CONCERTS, PHOTOS } from '../data/ondaData';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  onUnlockEgg: (id: string, msg?: string) => void;
}

type Cat = 'all' | 'portraits' | 'clips' | 'artifacts' | 'posters' | 'live2026';

export const PhotoArchiveApp: React.FC<Props> = ({ onUnlockEgg }) => {
  const [cat, setCat] = useState<Cat>('all');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const list = PHOTOS.filter((p) => cat === 'all' || p.cat === cat);
  const current = list[selectedIdx] || list[0];

  const selectPhoto = (idx: number) => {
    setSelectedIdx(idx);
    audioEngine.playSfx('click');
    const p = list[idx];
    if (p?.easterEgg === 'maruska') {
      onUnlockEgg('maruska', 'Мяу от Маруськи! Звезда обложки type_0 «30 min autumn gameplay» найдена 🐾');
    } else if (p?.easterEgg === 'pvz') {
      onUnlockEgg('pvz', '«Привет! Мы дропнули мерч на сайт. С уважением, зомби» 🧟');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="explorer-toolbar" style={{ flexWrap: 'wrap', gap: 5 }}>
        {([
          ['all', 'Все (24)'],
          ['portraits', 'Портреты & Лайв'],
          ['clips', 'Клипы'],
          ['artifacts', 'Финляндия & Артефакты'],
          ['posters', 'Афиши & Мерч'],
          ['live2026', '🎤 Концерты 2026 & COME H☠ME']
        ] as [Cat, string][]).map(([id, label]) => (
          <button
            key={id}
            className={`wa-btn ${cat === id ? 'primary' : ''}`}
            onClick={() => { setCat(id); setSelectedIdx(0); audioEngine.playSfx('click'); }}
          >
            {label}
          </button>
        ))}
      </div>

      {cat === 'live2026' ? (
        <div style={{ flex: 1, overflowY: 'auto', padding: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: 10, marginBottom: 16 }}>
            {CONCERTS.map((c) => (
              <div key={c.city + c.date} style={{ borderRadius: 6, overflow: 'hidden', background: 'rgba(12,24,36,0.86)', border: '1px solid rgba(154,224,255,0.22)', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 215, background: '#07111b', padding: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
                  <img src={c.poster} alt={c.city} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  <span className="pill-tag red" style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(10, 14, 20, 0.9)', boxShadow: '0 2px 8px rgba(0,0,0,0.65)' }}>{c.status}</span>
                </div>
                <div style={{ padding: 10, flex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--cyan)' }}>{c.date} · {c.venue}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 19, fontWeight: 700, lineHeight: 1.15, marginTop: 2 }}>{c.city}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', lineHeight: 1.45, marginTop: 5 }}>{c.detail}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: 14, borderRadius: 6, background: 'rgba(12,24,36,0.85)', border: '1px solid rgba(255,43,61,0.42)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 10 }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 700 }}>МЕРЧ COME H☠ME (onda-andar.ru)</div>
              <span className="pill-tag red">SOLD OUT · 27.05.2026</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
              <img src="./assets/photos/merch_comehome_tee.jpg" alt="COME HOME tee" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
              <img src="./assets/photos/merch_gloves_worn.jpg" alt="COME HOME gloves" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
              <img src="./assets/photos/merch_comehome_model.jpg" alt="COME HOME lookbook" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-muted)', marginTop: 10 }}>
              Футболка шелкография 3690 ₽ · Перчатки без пальцев с черепом 1980 ₽ · Стикерпак от 5000 ₽ · Дизайн: type_0
            </div>
          </div>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column' }}>
          {/* Main Stage */}
          <div className="app-split-photo" style={{ flex: 1, minHeight: 0, background: '#03080e', overflow: 'hidden' }}>
            <div style={{ position: 'relative', display: 'grid', placeItems: 'center', padding: 14, overflow: 'hidden' }}>
              {current && (
                <img
                  src={current.src}
                  alt={current.title}
                  style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: 3, boxShadow: '0 10px 34px rgba(0,0,0,0.75)' }}
                />
              )}
              <button
                className="wa-btn"
                style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
                onClick={() => selectPhoto((selectedIdx - 1 + list.length) % list.length)}
              >
                ←
              </button>
              <button
                className="wa-btn"
                style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)' }}
                onClick={() => selectPhoto((selectedIdx + 1) % list.length)}
              >
                →
              </button>
            </div>

            {current && (
              <div style={{
                borderLeft: '1px solid rgba(154,224,255,0.16)', background: 'rgba(8,16,24,0.94)',
                padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflowY: 'auto'
              }}>
                <div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--cyan)' }}>{current.id}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-dim)', marginBottom: 8 }}>DATE: {current.date}</div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 23, fontWeight: 700, lineHeight: 1.1, marginBottom: 8 }}>
                    {current.title}
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.55 }}>{current.caption}</p>
                </div>
                {current.trackSlug && (
                  <button
                    className="wa-btn primary"
                    style={{ marginTop: 12 }}
                    onClick={() => audioEngine.loadAndPlay(current.trackSlug!, true)}
                  >
                    ▶ СЛУШАТЬ СВЯЗАННЫЙ ТРЕК
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Bottom Filmstrip */}
          <div style={{
            height: 82, flexShrink: 0, background: 'rgba(6,13,20,0.96)',
            borderTop: '1px solid rgba(154,224,255,0.2)', padding: '8px 10px',
            display: 'flex', gap: 8, overflowX: 'auto', alignItems: 'center'
          }}>
            {list.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => selectPhoto(idx)}
                style={{
                  padding: 2, borderRadius: 4, flexShrink: 0, width: 74, height: 58,
                  border: idx === selectedIdx ? '2px solid var(--cyan)' : '1px solid rgba(154,224,255,0.2)',
                  background: '#000', cursor: 'pointer', overflow: 'hidden'
                }}
                title={p.title}
              >
                <img src={p.src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
