/* ==========================================================================
   credits_song.exe — Cinematic Final Credits Overlay
   Plays «credits song» while rolling ONDA ANDAR's full journey (2003–2026)
   and gallery snapshots. Unlocked/launched from Codex or Start Menu!
   ========================================================================== */

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  onClose: () => void;
}

export const CreditsFinale: React.FC<Props> = ({ onClose }) => {
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    audioEngine.loadAndPlay('credits_song', true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div
      style={{
        position: 'fixed', inset: 0, zIndex: 9600,
        background: 'radial-gradient(circle at 50% 45%, #0c1d2b 0%, #020509 75%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        overflow: 'hidden', color: '#eef7ff', padding: 24
      }}
    >
      <button
        className="wa-btn"
        style={{ position: 'fixed', top: 18, right: 20, zIndex: 10 }}
        onClick={() => closeRef.current()}
      >
        ESC · ВЕРНУТЬСЯ В ONDA OS ✕
      </button>

      <motion.div
        initial={{ y: 360, opacity: 0.9 }}
        animate={{ y: -420, opacity: 1 }}
        transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
        style={{ maxWidth: 620, width: '100%', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}
      >
        <img src="./assets/gfx/skull_red.png" alt="" style={{ width: 68, height: 68, filter: 'drop-shadow(0 0 24px rgba(255,43,61,0.65))' }} />
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, letterSpacing: '0.2em', color: '#4cd4ff' }}>
          NOW PLAYING // CREDITS SONG (KIDSCRY2DAY · #14)
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(34px, 7vw, 54px)', fontWeight: 700, lineHeight: 0.95 }}>
          ONDA ANDAR
        </div>
        <div style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontSize: 'clamp(17px, 3vw, 22px)', color: '#9bc4dc' }}>
          «Прокрутить время стуком пробела · Музыка — тоска, пусть моменты будут фоном»
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, width: '100%' }}>
          <img src="./assets/photos/crt_selfie.jpg" alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
          <img src="./assets/photos/flare_ice.jpg" alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
          <img src="./assets/photos/hero_oneway.jpg" alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', borderRadius: 4 }} />
        </div>

        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 2.1, color: '#b7d4e6' }}>
          <div><b>2003</b> — 24 марта, Санкт-Петербург · Иван Матвейкин</div>
          <div><b>2020–2023</b> — Эра ШИПЫ · #2016 · Gravecrash 2003 · The Crusade</div>
          <div><b>ОКТ 2024</b> — «Onda andar вышел и шипы мёртв» · pharaohseason</div>
          <div><b>2025</b> — Финляндия · cachalot (29M) · type london (23.6M) · red weather</div>
          <div><b>ФЕВ 2026</b> — KIDSCRY2DAY (TRV) · Фрешмен месяца РЗТ</div>
          <div><b>ЛЕТО 2026</b> — Mirèle · УРБАН ×2 · Космонавт · Токио TRV × KYOTEN</div>
          <div><b>ОСЕНЬ 2026</b> — one way ticket · type_0 (Маруська) · wonderland33</div>
        </div>

        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: 15, color: '#38ff14', marginTop: 12 }}>
          СПАСИБО ЗА ИССЛЕДОВАНИЕ ONDA OS // 2003 ☠
        </div>
      </motion.div>
    </div>
  );
};
