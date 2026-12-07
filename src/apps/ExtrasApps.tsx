/* ==========================================================================
   OS Easter-Egg & Utility Apps:
   1. RecycleBinApp — Deleted ШИПЫ_2020_2024.old, HOLODNO333.wav, wifi_password.txt
   2. ZombieNoteApp — Authentic Plants vs. Zombies merch note from @spikesms2016
   3. CodexApp — Easter Egg Achievement Tracker (0/10)
   ========================================================================== */

import React, { useState } from 'react';
import { EASTER_EGGS, RECYCLE_ITEMS, RecycleItem } from '../data/ondaData';
import { audioEngine } from '../audio/AudioEngine';

export const RecycleBinApp: React.FC<{ onUnlockEgg: (id: string, msg?: string) => void }> = ({ onUnlockEgg }) => {
  const [selected, setSelected] = useState<RecycleItem | null>(RECYCLE_ITEMS[0]);

  const pick = (item: RecycleItem) => {
    setSelected(item);
    audioEngine.playSfx('click');
    if (item.id === 'shipy_old') {
      onUnlockEgg('recycle_bin', 'Найдено в Корзине: «Onda andar вышел и шипы мёртв (Внатуре)»!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="explorer-toolbar">
        <div className="address-bar">🗑️ Корзина (4 удалённых артефакта ONDA ANDAR)</div>
      </div>
      <div className="app-split-bin" style={{ flex: 1, minHeight: 0 }}>
        <div style={{ borderRight: '1px solid rgba(154,224,255,0.16)', padding: 8, overflowY: 'auto' }}>
          {RECYCLE_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => pick(item)}
              style={{
                padding: '9px 10px', borderRadius: 4, cursor: 'pointer', marginBottom: 4,
                background: selected?.id === item.id ? 'rgba(76,212,255,0.22)' : 'rgba(14,26,38,0.55)',
                border: `1px solid ${selected?.id === item.id ? 'var(--cyan)' : 'rgba(154,224,255,0.14)'}`
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>
                {item.icon === 'skull' ? '☠ ' : item.icon === 'audio' ? '🎵 ' : item.icon === 'image' ? '🖼️ ' : '📄 '}
                {item.filename}
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--ink-muted)', marginTop: 2 }}>
                Удалён: {item.deletedDate} · {item.size}
              </div>
            </div>
          ))}
        </div>

        <div style={{ padding: 14, overflowY: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          {selected && (
            <>
              <div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--flare)', marginBottom: 4 }}>
                  ИСХОДНЫЙ ПУТЬ: {selected.origPath}
                </div>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 24, fontWeight: 700, marginBottom: 10 }}>
                  {selected.filename}
                </div>
                <div style={{ whiteSpace: 'pre-wrap', fontSize: 12.5, color: 'var(--ink-muted)', lineHeight: 1.6 }}>
                  {selected.content}
                </div>
              </div>
              {selected.trackSlug && (
                <button className="wa-btn primary" style={{ marginTop: 14 }} onClick={() => audioEngine.loadAndPlay(selected.trackSlug!, true)}>
                  ▶ ВОССТАНОВИТЬ И ПРОСЛУШАТЬ ФРАГМЕНТ
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export const ZombieNoteApp: React.FC = () => (
  <div style={{ height: '100%', background: '#050c06', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 14, gap: 10, overflowY: 'auto' }}>
    <img
      src="./assets/photos/pvz_merch_note.jpg"
      alt="Привет! Мы дропнули мерч на сайт. С уважением, зомби"
      style={{ maxWidth: '100%', maxHeight: 330, borderRadius: 5, border: '1px solid rgba(56,255,20,0.45)', boxShadow: '0 12px 30px rgba(0,0,0,0.75)' }}
    />
    <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: '#9dffab', textAlign: 'center', maxWidth: 460 }}>
      Оригинальный пост из @spikesms2016 (19.08.2026) — отсылка к Plants vs. Zombies и обложке сингла «One Star #2016».
    </div>
    <button className="wa-btn primary" onClick={() => audioEngine.loadAndPlay('one_star_2016', true)}>
      ▶ ВКЛЮЧИТЬ «One Star #2016»
    </button>
  </div>
);

export const CodexApp: React.FC<{ unlocked: Set<string>; onPlayCredits?: () => void }> = ({ unlocked, onPlayCredits }) => (
  <div style={{ height: '100%', overflowY: 'auto', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--cyan)' }}>
        НАЙДЕНО СЕКРЕТОВ ONDA OS: <b style={{ color: 'var(--acid)' }}>{unlocked.size} / {EASTER_EGGS.length}</b>
      </div>
      {onPlayCredits && (
        <button className="wa-btn primary" style={{ fontSize: 10 }} onClick={onPlayCredits}>
          🎬 ТИТРЫ (credits song)
        </button>
      )}
    </div>
    {EASTER_EGGS.map((egg) => {
      const ok = unlocked.has(egg.id);
      return (
        <div
          key={egg.id}
          style={{
            display: 'flex', gap: 12, padding: '10px 12px', borderRadius: 5,
            background: ok ? 'rgba(56,255,20,0.09)' : 'rgba(14,26,38,0.68)',
            border: `1px solid ${ok ? '#38ff14' : 'rgba(154,224,255,0.16)'}`
          }}
        >
          <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 16, color: ok ? '#38ff14' : 'var(--ink-dim)', minWidth: 26 }}>
            {ok ? '✓' : egg.code}
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5, fontWeight: 700, color: ok ? '#fff' : 'var(--ink-muted)' }}>
              {ok ? egg.title : `СЕКРЕТ #${egg.code} [ЗАКРЫТ]`}
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 2 }}>{egg.hint}</div>
          </div>
        </div>
      );
    })}
  </div>
);
