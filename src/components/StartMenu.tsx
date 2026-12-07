/* ==========================================================================
   ONDA OS // 2003 — Upgraded Vista Aero Start Menu
   ========================================================================== */

import React from 'react';
import { motion } from 'framer-motion';
import { EASTER_EGGS, WALLPAPERS } from '../data/ondaData';
import { DesktopIconArt } from './DesktopIconArt';

export interface AppLauncherItem {
  id: string;
  label: string;
  sub: string;
  icon: string;
}

interface Props {
  apps: AppLauncherItem[];
  activeWallpaperId: string;
  crtMode: boolean;
  sleepMode: boolean;
  frostMode: boolean;
  autoMood: boolean;
  eggCount: number;
  onLaunch: (id: string) => void;
  onSelectWallpaper: (id: string) => void;
  onToggleCrt: () => void;
  onToggleSleep: () => void;
  onToggleFrost: () => void;
  onToggleAutoMood: () => void;
  onStartScreensaver: () => void;
  onOpenCredits: () => void;
  onOpenCodex: () => void;
  onReboot: () => void;
}

export const StartMenu: React.FC<Props> = ({
  apps,
  activeWallpaperId,
  crtMode,
  sleepMode,
  frostMode,
  autoMood,
  eggCount,
  onLaunch,
  onSelectWallpaper,
  onToggleCrt,
  onToggleSleep,
  onToggleFrost,
  onToggleAutoMood,
  onStartScreensaver,
  onOpenCredits,
  onOpenCodex,
  onReboot
}) => {
  return (
    <motion.div
      className="start-menu"
      style={{ width: 'min(520px, calc(100vw - 16px))', maxHeight: 'calc(100vh - 60px)' }}
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 14, scale: 0.97 }}
      transition={{ duration: 0.18 }}
      onClick={(e) => e.stopPropagation()}
    >
      <div className="sm-left">
        {apps.map((app) => (
          <button key={app.id} className="sm-app-btn" onClick={() => onLaunch(app.id)}>
            <DesktopIconArt appId={app.id} size={28} />
            <div>
              <b>{app.label}</b>
              <small>{app.sub}</small>
            </div>
          </button>
        ))}
      </div>

      <div className="sm-right">
        <div>
          <div className="sm-user">
            <div className="sm-avatar">
              <img src="./assets/photos/crt_selfie.jpg" alt="ONDA ANDAR" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 13 }}>ONDA ANDAR</div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--ink-muted)' }}>
                Иван Матвейкин · СПб
              </div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: 'var(--cyan)' }}>
                @spikesms2016 · TRV
              </div>
            </div>
          </div>

          <div className="sm-right-sec" style={{ marginTop: 8 }}>
            <div className="sm-right-title">Живые 3D WebGL Обои</div>
            {WALLPAPERS.map((wp) => (
              <button
                key={wp.id}
                className={`sm-link ${activeWallpaperId === wp.id ? 'active' : ''}`}
                onClick={() => onSelectWallpaper(wp.id)}
              >
                <span>{wp.name.split(' · ')[0]}</span>
                <span style={{ fontSize: 10, color: 'var(--cyan)' }}>
                  {activeWallpaperId === wp.id ? '●' : ''}
                </span>
              </button>
            ))}
          </div>

          <div className="sm-right-sec" style={{ marginTop: 8 }}>
            <div className="sm-right-title">Атмосфера &amp; 3D Режимы</div>
            <button className={`sm-link ${autoMood ? 'active' : ''}`} onClick={onToggleAutoMood}>
              <span>💡 Авто-свет под трек</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>{autoMood ? 'ON' : 'OFF'}</span>
            </button>
            <button className={`sm-link ${frostMode ? 'active' : ''}`} onClick={onToggleFrost}>
              <span>❄ Иней на стекле</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>{frostMode ? 'ON' : 'OFF'}</span>
            </button>
            <button className={`sm-link ${crtMode ? 'active' : ''}`} onClick={onToggleCrt}>
              <span>📺 CRT Фосфор #2016</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>{crtMode ? 'ON' : 'OFF'}</span>
            </button>
            <button className={`sm-link ${sleepMode ? 'active' : ''}`} onClick={onToggleSleep}>
              <span>🌙 06:00 Sleep Mode</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10 }}>{sleepMode ? 'ON' : 'OFF'}</span>
            </button>
            <button className="sm-link" onClick={onStartScreensaver}>
              <span>🌌 3D Скринсейвер 06:00</span>
              <span style={{ fontSize: 10 }}>▶</span>
            </button>
            <button className="sm-link" onClick={onOpenCredits}>
              <span>🎬 Финальные титры</span>
              <span style={{ fontSize: 10 }}>▶</span>
            </button>
            <button className="sm-link" onClick={onOpenCodex}>
              <span>☠ Кодекс пасхалок</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--flare)' }}>{eggCount}/{EASTER_EGGS.length}</span>
            </button>
          </div>
        </div>

        <div className="sm-power">
          <button onClick={onReboot}>↻ Перезагрузка OS</button>
        </div>
      </div>
    </motion.div>
  );
};
