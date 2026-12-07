/* ==========================================================================
   МОИ_МЫСЛИ_НА_СИДЮКАХ/ — Authentic Light Frosted Vista Explorer (2007)
   Crisp silver-ice Explorer interior + Bottom Details Pane + Real Drag & Drop
   of CD-R releases straight into the 3D Optical Drive or Winamp!
   ========================================================================== */

import React, { useState } from 'react';
import { RELEASES, SHIPY_VAULT, TRACK_MAP, Release } from '../data/ondaData';
import { audioEngine, AudioStateSnapshot } from '../audio/AudioEngine';

interface Props {
  audioState: AudioStateSnapshot;
  onMountDisc?: (release: Release) => void;
}

type Category = 'all' | 'albums' | 'singles26' | 'singles25' | 'era2016' | 'collabs' | 'type0' | 'vault';

export const DiscogExplorerApp: React.FC<Props> = ({ audioState, onMountDisc }) => {
  const [cat, setCat] = useState<Category>('all');
  const [search, setSearch] = useState('');
  const [openedRelease, setOpenedRelease] = useState<Release | null>(null);
  const [hoveredRelease, setHoveredRelease] = useState<Release | null>(RELEASES[0]);

  const navItems: { id: Category; label: string }[] = [
    { id: 'all', label: '★ Все релизы (24)' },
    { id: 'albums', label: '💿 Альбомы' },
    { id: 'singles26', label: '❄️ 2026 Синглы' },
    { id: 'singles25', label: '🌊 2025 Прорыв' },
    { id: 'era2016', label: '☠ #2016 Серия' },
    { id: 'collabs', label: '🤝 Фиты & TRV' },
    { id: 'type0', label: '🎨 type_0 (Секрет)' },
    { id: 'vault', label: '🕳️ Архив ШИПЫ 21–24' }
  ];

  const items = RELEASES.filter((r) => {
    const matchCat = cat === 'all' || r.era === cat;
    const q = search.trim().toLowerCase();
    const matchQ = !q || `${r.title} ${r.type} ${r.label}`.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const pathLabel = openedRelease
    ? `Компьютер ▸ Диск D: ▸ На сидюках ▸ ${openedRelease.title}`
    : `Компьютер ▸ Диск D: ▸ На сидюках ▸ ${navItems.find((n) => n.id === cat)?.label || 'Все'}`;

  const previewRel = openedRelease || hoveredRelease || RELEASES[0];

  return (
    <div className="vista-light-app">
      {/* Authentic Vista Silver-Blue Command Bar */}
      <div className="vista-light-toolbar">
        {openedRelease && (
          <button className="vista-btn" onClick={() => setOpenedRelease(null)}>← Назад</button>
        )}
        <div className="vista-address">{pathLabel}</div>
        <input
          className="vista-search"
          placeholder="Поиск релиза..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setOpenedRelease(null); }}
        />
      </div>

      <div className="vista-light-split">
        <div className="vista-light-sidebar">
          <div className="vista-sb-head">ИЗБРАННЫЕ ССЫЛКИ</div>
          {navItems.map((n) => (
            <button
              key={n.id}
              className={`vista-sb-btn ${cat === n.id && !openedRelease ? 'active' : ''}`}
              onClick={() => { setCat(n.id); setOpenedRelease(null); audioEngine.playSfx('click'); }}
            >
              {n.label}
            </button>
          ))}
          <div style={{ marginTop: 'auto', padding: '10px 8px 4px', fontSize: 10.5, color: '#4c667b', lineHeight: 1.4, borderTop: '1px solid #c9dae6' }}>
            💡 <b>Drag &amp; Drop:</b> перетащи любую обложку прямо на окно 3D CD-привода или Winamp!
          </div>
        </div>

        <div className="vista-light-main">
          {openedRelease ? (
            <div>
              <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #cddce8' }}>
                <img src={openedRelease.cover} alt="" style={{ width: 84, height: 84, borderRadius: 4, border: '1px solid #96b4ca', boxShadow: '0 4px 12px rgba(0,0,0,0.16)' }} />
                <div>
                  <div style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 28, fontWeight: 700, lineHeight: 1, color: '#0a1926' }}>{openedRelease.title}</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#176691', marginTop: 4 }}>
                    {openedRelease.date} · {openedRelease.type} · {openedRelease.label}
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                    <button className="vista-btn primary" onClick={() => audioEngine.loadAndPlay(openedRelease.leadSlug, true)}>
                      ▶ Воспроизвести
                    </button>
                    {onMountDisc && (
                      <button className="vista-btn" onClick={() => onMountDisc(openedRelease)}>
                        💿 Вставить в 3D CD-привод
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {openedRelease.tracks.map((slug, idx) => {
                const t = TRACK_MAP[slug];
                if (!t) return null;
                const active = audioState.currentSlug === t.slug;
                return (
                  <div
                    key={t.slug}
                    className={`vista-row ${active ? 'playing' : ''}`}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/onda-track', t.slug);
                      e.dataTransfer.setData('text/onda-release', openedRelease.id);
                    }}
                    onClick={() => audioEngine.loadAndPlay(t.slug, true)}
                  >
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: active ? '#0d6e9c' : '#6c8294' }}>
                      {active && audioState.isPlaying ? '▶' : String(idx + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <div style={{ fontWeight: 600, color: '#0c1b29' }}>{t.title}</div>
                      <div style={{ fontSize: 11, color: '#4d6578' }}>{t.note}</div>
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#0e6994' }}>{t.streams}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#6b8294' }}>{t.duration}</span>
                  </div>
                );
              })}
            </div>
          ) : cat === 'vault' ? (
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#c81d2f', marginBottom: 12, fontWeight: 700 }}>
                ☠ ПОДЗЕМНЫЙ АРХИВ SOUNDCLOUD · ЭРА «ШИПЫ» &amp; #2016 (ДО ОКТЯБРЯ 2024)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(225px, 1fr))', gap: 12 }}>
                {SHIPY_VAULT.map((v) => (
                  <div key={v.title} style={{ padding: 12, borderRadius: 5, background: '#ffffff', border: '1px solid #c6d7e4', boxShadow: '0 2px 6px rgba(10,30,50,0.06)' }}>
                    <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 13, color: '#0e6d99' }}>{v.year}</div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 21, fontWeight: 700, margin: '2px 0', color: '#0a1824' }}>{v.title}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#687f91', marginBottom: 6 }}>{v.format}</div>
                    <div style={{ fontSize: 12, color: '#395062', lineHeight: 1.5 }}>{v.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : items.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: '#4d6578', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              По запросу «{search}» релизов не найдено.
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(136px, 1fr))', gap: 12 }}>
              {items.map((r) => {
                const isPlayingRel = audioState.isPlaying && audioState.track.albumId === r.id;
                return (
                  <div
                    key={r.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/onda-release', r.id);
                      e.dataTransfer.setData('text/onda-track', r.leadSlug);
                    }}
                    onMouseEnter={() => setHoveredRelease(r)}
                    onClick={() => {
                      audioEngine.playSfx('click');
                      if (r.tracks.length > 1) setOpenedRelease(r);
                      else audioEngine.loadAndPlay(r.leadSlug, true);
                    }}
                    className={`vista-disc-card ${isPlayingRel ? 'playing' : ''}`}
                    title="Клик — открыть/слушать · Перетащи на 3D CD-привод!"
                  >
                    <div style={{ position: 'relative', aspectRatio: '1', borderRadius: 3, overflow: 'hidden', marginBottom: 6, border: '1px solid #b5cad9' }}>
                      <img src={r.cover} alt={r.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{
                        position: 'absolute', bottom: 4, right: 4, padding: '2px 6px', borderRadius: 3,
                        background: 'rgba(8,20,32,0.84)', fontFamily: 'var(--font-mono)', fontSize: 9.5, color: '#64ddff'
                      }}>
                        {r.tracks.length > 1 ? `📁 ${r.tracks.length}` : isPlayingRel ? '❚❚' : '▶'}
                      </span>
                    </div>
                    <div style={{ fontWeight: 600, fontSize: 12, color: '#0c1c2a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {r.title}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: 9.5, color: '#536c80', marginTop: 2 }}>
                      <span>{r.date.slice(0, 7)}</span>
                      <span style={{ color: '#0d6d9c', fontWeight: 700 }}>{r.streams}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Authentic Vista Bottom Details Pane */}
      <div className="vista-details-pane">
        <img src={previewRel.cover} alt="" style={{ width: 40, height: 40, borderRadius: 3, border: '1px solid #8eb3cc' }} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: 12.5, color: '#0a1c2b' }}>{previewRel.title}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: '#3b586e' }}>
            {previewRel.type} · {previewRel.date} · {previewRel.label} · {previewRel.streams}
          </div>
        </div>
        {onMountDisc && (
          <button className="vista-btn" onClick={() => onMountDisc(previewRel)}>
            💿 На 3D диск
          </button>
        )}
      </div>
    </div>
  );
};
