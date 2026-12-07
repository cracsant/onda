/* ==========================================================================
   DOSSIER_2003.chm — Crisp Archival Paper & Vista Help Encyclopedia Viewer
   Contrasts cleanly with dark Winamp & Console for true multi-app OS realism.
   ========================================================================== */

import React, { useState } from 'react';
import { LORE_CHAPTERS, TIMELINE, TOP_STREAMS, TRACK_MAP } from '../data/ondaData';
import { audioEngine } from '../audio/AudioEngine';

type Tab = 'bio' | 'spotify' | 'timeline' | 'lore';

export const DossierApp: React.FC = () => {
  const [tab, setTab] = useState<Tab>('bio');
  const [eraIdx, setEraIdx] = useState(4);
  const maxStream = TOP_STREAMS[0].streams;
  const curEra = TIMELINE[eraIdx];

  return (
    <div className="vista-light-app">
      <div className="vista-light-toolbar" style={{ gap: 6, flexWrap: 'wrap' }}>
        {([
          ['bio', '👤 Личное дело'],
          ['spotify', '📈 Spotify 122.18M'],
          ['timeline', '⏳ Хронология 2003–26'],
          ['lore', '📖 Кодекс Лора']
        ] as [Tab, string][]).map(([id, label]) => (
          <button
            key={id}
            className={`vista-btn ${tab === id ? 'primary' : ''}`}
            onClick={() => { setTab(id); audioEngine.playSfx('click'); }}
          >
            {label}
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: 18, background: '#f4f8fb', color: '#0c1b28' }}>
        {tab === 'bio' && (
          <div className="app-split-bio">
            <div>
              <img
                src="./assets/photos/randy_comehome.jpg"
                alt="Иван Матвейкин"
                style={{ width: '100%', borderRadius: 5, border: '1px solid #a8c2d6', marginBottom: 10, boxShadow: '0 4px 14px rgba(0,0,0,0.12)' }}
              />
              <div style={{ padding: 10, borderRadius: 4, background: '#e7f0f7', border: '1px solid #c2d6e5', fontFamily: 'var(--font-mono)', fontSize: 10.5, lineHeight: 1.65, color: '#1b354a' }}>
                <div><b>TG:</b> @spikesms2016 (65.1K)</div>
                <div><b>IG:</b> @onda_andar2003</div>
                <div><b>SITE:</b> onda-andar.ru</div>
                <div><b>LABEL:</b> TRV · <b>ALT:</b> type_0</div>
              </div>
            </div>

            <div>
              <div style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 34, fontWeight: 700, lineHeight: 0.95, color: '#071420' }}>
                ONDA ANDAR <span style={{ fontStyle: 'italic', color: '#0d6e9c', fontSize: 23 }}>sv. «злые духи»</span>
              </div>
              <blockquote style={{
                margin: '12px 0', padding: '10px 14px', borderLeft: '3px solid #d91c2e',
                background: '#fdecef', fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 21, color: '#1b0d10'
              }}>
                «Onda andar вышел и шипы мёртв (Внатуре)» — Неон Фараон, 2024
              </blockquote>
              <p style={{ fontSize: 13.5, color: '#334c60', lineHeight: 1.65 }}>
                <strong style={{ color: '#071420' }}>Иван Матвейкин</strong> (род. 24 марта 2003, Санкт-Петербург) — российский музыкант, продюсер, звукорежиссёр и графический дизайнер. Начал в 2020 году на SoundCloud под псевдонимом <strong style={{ color: '#071420' }}>ШИПЫ</strong> внутри объединения <strong style={{ color: '#071420' }}>#2016 (Miami Squad)</strong>. В октябре 2024 перезапустил проект как <strong style={{ color: '#071420' }}>ONDA ANDAR</strong>, совместив клауд-рэп, витчхаус, эмбиент и эстетику нулевых.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, marginTop: 12 }}>
                {[
                  ['Лейбл TRV', 'Соседи по ростеру: Тёмный Принц, Королевский XVII, Keyoo, потемкин окраин.'],
                  ['Дизайн-проект type_0', 'Сам сводит треки, делает обложки, мерч COME H☠ME и дропает уютные синглы вроде «park music =)))))».'],
                  ['Прорыв 2025–2026', '122.18M прослушиваний на Spotify, премия «Фрешмен месяца» на РЗТ, разборы на The Flow.'],
                  ['Сцена & География', 'Солд-ауты в Москве (УРБАН ×2) и СПб (Космонавт), выездной рейв TRV × KYOTEN в Токио с Jun Inagawa.']
                ].map(([k, v]) => (
                  <div key={k} style={{ padding: 10, borderRadius: 4, background: '#ffffff', border: '1px solid #c9dae8' }}>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#0d6e9c', fontWeight: 700, marginBottom: 4 }}>{k}</div>
                    <div style={{ fontSize: 12, color: '#3b5468', lineHeight: 1.5 }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'spotify' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 10, marginBottom: 14, paddingBottom: 10, borderBottom: '1px solid #c5d7e6' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#0d6e9c', fontWeight: 700 }}>ВЕРИФИЦИРОВАННАЯ СТАТИСТИКА KWORB · ДЕКАБРЬ 2026</div>
                <div style={{ fontSize: 12, color: '#496378' }}>Клик по строчке запускает трек в MyNokia_Winamp.exe</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 32, fontWeight: 700, color: '#0a5e88', lineHeight: 1 }}>122 181 400</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#148420', fontWeight: 700 }}>+596 595 / ДЕНЬ</div>
              </div>
            </div>
            {TOP_STREAMS.map((s, idx) => {
              const pct = Math.max(8, Math.round((s.streams / maxStream) * 100));
              return (
                <div
                  key={s.slug}
                  onClick={() => audioEngine.loadAndPlay(s.slug, true)}
                  className="dossier-stream-row"
                  style={{
                    alignItems: 'center', gap: 12,
                    padding: '8px 10px', borderRadius: 4, cursor: 'pointer', marginBottom: 5,
                    background: '#ffffff', border: '1px solid #cfe0ec'
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, fontWeight: 600, color: '#0c1d2c', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {String(idx + 1).padStart(2, '0')}. {s.title}
                  </span>
                  <div style={{ height: 10, background: '#dde9f2', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${pct}%`, background: 'linear-gradient(90deg, #1698d4, #e32436)' }} />
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, textAlign: 'right', color: '#466175' }}>
                    <b style={{ color: '#091824' }}>{s.label}</b> <small>(+{(s.daily / 1000).toFixed(0)}K)</small>
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'timeline' && (
          <div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
              {TIMELINE.map((item, idx) => (
                <button
                  key={item.year}
                  className={`vista-btn ${eraIdx === idx ? 'primary' : ''}`}
                  onClick={() => { setEraIdx(idx); audioEngine.playSfx('click'); }}
                >
                  {item.year}
                </button>
              ))}
            </div>
            <div className="app-split-era" style={{ padding: 14, borderRadius: 5, background: '#ffffff', border: '1px solid #c6d8e6' }}>
              <img src={curEra.photo} alt={curEra.title} style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: 4 }} />
              <div>
                <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 13, color: '#d91c2e' }}>{curEra.year} // {curEra.tag}</div>
                <h3 style={{ margin: '4px 0 8px', fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 28, lineHeight: 1.05, color: '#071420' }}>{curEra.title}</h3>
                <p style={{ margin: '0 0 14px', fontSize: 13.5, color: '#375063', lineHeight: 1.6 }}>{curEra.text}</p>
                <button className="vista-btn primary" onClick={() => audioEngine.loadAndPlay(curEra.trackSlug, true)}>
                  ▶ Саундтрек эры: {TRACK_MAP[curEra.trackSlug]?.title}
                </button>
              </div>
            </div>
          </div>
        )}

        {tab === 'lore' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: 14 }}>
            {LORE_CHAPTERS.map((c) => (
              <div key={c.num} style={{ borderRadius: 5, overflow: 'hidden', background: '#ffffff', border: '1px solid #c6d8e6', display: 'flex', flexDirection: 'column' }}>
                <div style={{ height: 140, position: 'relative', overflow: 'hidden' }}>
                  <img src={c.photo} alt={c.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  <span className="pill-tag red" style={{ position: 'absolute', top: 8, left: 8, background: 'rgba(12,18,24,0.88)', color: '#ff6b78' }}>{c.num} // {c.tag}</span>
                </div>
                <div style={{ padding: 12, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 700, lineHeight: 1.1, color: '#081622' }}>{c.title}</div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: '#0d6e9c', fontSize: 14, margin: '6px 0' }}>{c.quote}</div>
                    <div style={{ fontSize: 12, color: '#3c5568', lineHeight: 1.5 }}>{c.body}</div>
                  </div>
                  <button className="vista-btn" onClick={() => audioEngine.loadAndPlay(c.trackSlug, true)}>
                    ▶ Послушать отсылку ({TRACK_MAP[c.trackSlug]?.title})
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
