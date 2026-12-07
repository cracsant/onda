/* ==========================================================================
   ONDA OS // 2003 — Skippable Vista/BIOS Startup Screen
   ========================================================================== */

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onDone: () => void;
}

export const BootScreen: React.FC<Props> = ({ onDone }) => {
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const timer = setTimeout(() => doneRef.current(), 1450);
    const onKey = () => doneRef.current();
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <motion.div
      className="boot-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.4 }}
      onClick={() => doneRef.current()}
      title="Кликни, чтобы пропустить загрузку"
    >
      <img className="boot-skull" src="./assets/gfx/skull_red.png" alt="ONDA ANDAR" />
      <div className="boot-title">ONDA OS // 2003</div>
      <div className="boot-sub">TRV EDITION · BUILD 2026.12 · SAINT PETERSBURG 06:00</div>
      <div className="boot-bar-shell">
        <div className="boot-bar-fill" />
      </div>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-dim)', marginTop: 10 }}>
        LOADING 46 AUDIO SAMPLES · WEBGL GLACIAL SHADER · TYPE_0 ASSETS...
      </div>
    </motion.div>
  );
};
