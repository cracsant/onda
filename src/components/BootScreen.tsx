/* ==========================================================================
   ONDA OS // 2003 — Two-Phase Cold Boot Sequence (2007 Edition)
   Phase 1 (0–1.05s): CRT beam ignition + TRV Award BIOS / Source Engine POST
   Phase 2 (1.05–2.55s): Windows Vista Aero Aurora Welcome screen w/ beveled
   glass avatar frame, spinning cyan Aero ring & subtle ONDA ANDAR quote.
   Click or press any key at any time to skip cleanly into the desktop.
   ========================================================================== */

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  onDone: () => void;
}

const POST_LINES = [
  { tag: 'CPU', text: 'SOURCE ENGINE X64 @ 06:00 AM (ORANGE BOX)', ok: '2003 MHz' },
  { tag: 'MEM', text: '20160324K EXTENDED · 46 LOCAL MP3 SAMPLES', ok: 'OK' },
  { tag: 'IDE', text: 'D:\\KIDSCRY2DAY.ISO [CD-R HOLODNO333]', ok: 'MOUNTED' },
  { tag: 'DSP', text: 'MYNOKIA_WINAMP.DLL · GLACIAL CONVOLVER', ok: 'READY' },
  { tag: 'GPU', text: 'THREE.JS WEBGL AURORA & SNOW SHADER', ok: 'ACTIVE' },
  { tag: 'SYS', text: 'MARUSKA.SYS · TYPE_0_STUDIO · WONDERLAND33', ok: 'OK' }
];

const BOOT_QUOTES = [
  '«Прокрутить время стуком пробела»',
  '«Время шесть утра, я не хочу спать»',
  '«Мои мысли в чуланах на сидюках»',
  '«Здесь чайки рисуют карандашами»'
];

export const BootScreen: React.FC<Props> = ({ onDone }) => {
  const [phase, setPhase] = useState<'bios' | 'welcome'>('bios');
  const [visibleLines, setVisibleLines] = useState(1);
  const [welcomeStatus, setWelcomeStatus] = useState('Загрузка профиля @spikesms2016...');
  const doneRef = useRef(onDone);
  const exitedRef = useRef(false);

  const quote = useMemo(
    () => BOOT_QUOTES[Math.floor(Math.random() * BOOT_QUOTES.length)],
    []
  );

  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  const finishBoot = (withSound = false) => {
    if (exitedRef.current) return;
    exitedRef.current = true;
    if (withSound) {
      audioEngine.playSfx('boot');
    }
    doneRef.current();
  };

  useEffect(() => {
    const lineTimers = POST_LINES.map((_, idx) =>
      window.setTimeout(() => setVisibleLines(idx + 1), 90 + idx * 135)
    );

    const tWelcome = window.setTimeout(() => {
      setPhase('welcome');
      // Plays automatically when rebooting from inside the OS (unlocked AudioContext)
      audioEngine.playSfx('boot');
    }, 1150);

    const tStatus = window.setTimeout(() => {
      setWelcomeStatus('Добро пожаловать');
    }, 1900);

    const tDone = window.setTimeout(() => {
      finishBoot(false);
    }, 2750);

    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      finishBoot(true);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      lineTimers.forEach(clearTimeout);
      clearTimeout(tWelcome);
      clearTimeout(tStatus);
      clearTimeout(tDone);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <motion.div
      className={`boot-screen ${phase === 'welcome' ? 'is-welcome' : 'is-bios'}`}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.035, filter: 'blur(6px)' }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      onClick={() => finishBoot(true)}
      title="Кликни или нажми любую клавишу, чтобы пропустить загрузку"
    >
      <AnimatePresence mode="wait">
        {phase === 'bios' ? (
          <motion.div
            key="bios"
            className="boot-bios-stage"
            initial={{ opacity: 0.2, scaleY: 0.04 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, filter: 'brightness(1.6) blur(3px)' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* CRT phosphor scanline & vignette overlay */}
            <div className="boot-crt-lines" aria-hidden="true" />

            <div className="boot-bios-inner">
              <div className="boot-bios-header">
                <div>
                  <div className="boot-bios-brand">TRV-AWARD MODULAR BIOS v20.03 (SPB)</div>
                  <div className="boot-bios-copy">Copyright (C) 2003–2026 · ONDA ANDAR / TYPE_0 INC.</div>
                  <div className="boot-bios-copy" style={{ color: '#4cd4ff', marginTop: 4 }}>
                    ONDA OS // 2003 — ZERO-CDN COLD BOOT SEQUENCE
                  </div>
                </div>
                <div className="boot-bios-badge" aria-hidden="true">
                  <img src="./assets/gfx/skull_red.png" alt="" />
                  <div>
                    <strong>TRV</strong>
                    <span>ENERGY 2016</span>
                  </div>
                </div>
              </div>

              <div className="boot-bios-rule" />

              <div className="boot-bios-log">
                {POST_LINES.slice(0, visibleLines).map((row) => (
                  <div key={row.tag} className="boot-bios-row">
                    <span className="boot-bios-tag">[{row.tag}]</span>
                    <span className="boot-bios-msg">{row.text}</span>
                    <span className="boot-bios-ok">{row.ok}</span>
                  </div>
                ))}
                <div className="boot-bios-cursor-line">
                  <span>BOOTING VISTA AERO KERNEL</span>
                  <span className="boot-cursor">_</span>
                </div>
              </div>

              <div className="boot-bios-footer">
                <span>Press [~] for Source Console · [2016 / 333 / 888]</span>
                <span>Кликни в любом месте, чтобы пропустить ▸</span>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="welcome"
            className="boot-welcome-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.36 }}
          >
            {/* Blurred glacial aurora backdrop */}
            <div
              className="boot-aurora-bg"
              style={{ backgroundImage: 'url(./assets/photos/flare_ice.jpg)' }}
              aria-hidden="true"
            />
            <div className="boot-aurora-ribbon r1" aria-hidden="true" />
            <div className="boot-aurora-ribbon r2" aria-hidden="true" />
            <div className="boot-aurora-ribbon r3" aria-hidden="true" />

            <motion.div
              className="boot-welcome-card"
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Authentic Windows Vista Beveled Glass Avatar Frame */}
              <div className="vista-avatar-shell">
                <div className="vista-avatar-inner">
                  <img src="./assets/photos/crt_selfie.jpg" alt="ONDA ANDAR" />
                </div>
                <div className="vista-avatar-gloss" aria-hidden="true" />
              </div>

              <div className="boot-welcome-name">ONDA ANDAR</div>
              <div className="boot-welcome-sub">ИВАН МАТВЕЙКИН · 06:00 SPB · TRV EDITION</div>

              <div className="boot-welcome-status">
                <span className="vista-spinner" aria-hidden="true" />
                <span>{welcomeStatus}</span>
              </div>
            </motion.div>

            <div className="boot-welcome-quote">{quote}</div>

            <div className="boot-welcome-bottom">
              <div className="boot-welcome-skip">Кликни или нажми любую клавишу для входа</div>
              <div className="boot-welcome-mark">
                <img src="./assets/gfx/skull_red.png" alt="" />
                <div>
                  <b>ONDA OS // 2003</b>
                  <small>TRV Ultimate · Build 2026.12</small>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
