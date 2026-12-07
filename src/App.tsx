/* ==========================================================================
   ONDA OS // 2003 — TRV Edition v2 (src/App.tsx)
   Cohesive 2007 Vista Aero × Symbian Nokia × Source Engine Desktop OS
   Includes: Custom 2007 Icons, 3-Skin Winamp + Windowshade, Light Vista Explorer,
   Adaptive WebGL Mood Lighting, Wipable Frost Glass, Drag & Drop 3D CD-R Drive,
   3D Aurora Screensaver, type_0 Cover Studio, @spikesms2016 Archive & 10 Secrets.
   ========================================================================== */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { audioEngine, AudioStateSnapshot } from './audio/AudioEngine';
import { EASTER_EGGS, getTrackMoodTint, RELEASES, Release, WALLPAPERS, WONDERLAND_STOPS } from './data/ondaData';
import { WebGLWallpaper } from './components/WebGLWallpaper';
import { FrostGlassOverlay } from './components/FrostGlassOverlay';
import { Screensaver3D } from './components/Screensaver3D';
import { CreditsFinale } from './components/CreditsFinale';
import { DesktopIconArt } from './components/DesktopIconArt';
import { OSWindow, WindowState } from './components/OSWindow';
import { AppLauncherItem, StartMenu } from './components/StartMenu';
import { BootScreen } from './components/BootScreen';
import { WinampApp } from './apps/WinampApp';
import { KidscryDriveApp } from './apps/KidscryDriveApp';
import { DiscogExplorerApp } from './apps/DiscogExplorerApp';
import { DossierApp } from './apps/DossierApp';
import { PhotoArchiveApp } from './apps/PhotoArchiveApp';
import { WonderlandMapApp } from './apps/WonderlandMapApp';
import { Type0StudioApp } from './apps/Type0StudioApp';
import { TelegramArchiveApp } from './apps/TelegramArchiveApp';
import { ConsoleApp } from './apps/ConsoleApp';
import { CodexApp, RecycleBinApp, ZombieNoteApp } from './apps/ExtrasApps';

interface ToastMsg {
  id: number;
  kicker: string;
  text: string;
}

const APP_CATALOG: Record<string, { title: string; label: string; sub: string; icon: string; w: number; h: number; x: number; y: number }> = {
  kidscry: {
    title: 'KIDSCRY2DAY.iso — 3D CD-R Привод (D:)',
    label: 'KIDSCRY2DAY',
    sub: '3D CD-привод · Drag&Drop · HOLODNO333',
    icon: './assets/covers/kidscry2day.jpg',
    w: 775, h: 550, x: 118, y: 20
  },
  winamp: {
    title: 'MyNokia_Winamp.exe — 46 MP3 & Live DSP',
    label: 'Winamp',
    sub: '3 скина · Slowed+Reverb · Nokia DSP',
    icon: './assets/covers/mynokia_tool_1.jpg',
    w: 418, h: 590, x: 912, y: 20
  },
  explorer: {
    title: 'МОИ_МЫСЛИ_НА_СИДЮКАХ — Проводник Vista (24 релиза)',
    label: 'На сидюках',
    sub: 'Дискография + Drag&Drop + Архив ШИПЫ',
    icon: './assets/covers/cachalot.jpg',
    w: 850, h: 575, x: 155, y: 42
  },
  dossier: {
    title: 'DOSSIER_2003.chm — Биография, Spotify 122M & Лор',
    label: 'Досье 2003',
    sub: 'Факты, хронология, Kworb и Кодекс лора',
    icon: './assets/photos/crt_selfie.jpg',
    w: 830, h: 570, x: 200, y: 52
  },
  photos: {
    title: 'DCIM_ARCHIVE — Фотоплёнка, Лайв 2026 & Мерч COME H☠ME',
    label: 'Фотоархив',
    sub: '24 фото, Токио KYOTEN, афиши и мерч',
    icon: './assets/photos/hero_oneway.jpg',
    w: 880, h: 595, x: 170, y: 34
  },
  wonderland: {
    title: 'wonderland33.map — Карта тизера (04.12.2026)',
    label: 'wonderland33',
    sub: 'Интерактивная карта (7 локаций)',
    icon: './assets/photos/wonderland33_map.jpg',
    w: 820, h: 525, x: 220, y: 72
  },
  studio: {
    title: 'type_0_Studio.exe — Генератор обложек ONDA ANDAR',
    label: 'type_0 Studio',
    sub: 'Собери обложку с черепом и скачай PNG',
    icon: './assets/gfx/skull_red.png',
    w: 820, h: 575, x: 190, y: 44
  },
  telegram: {
    title: 'TG_Archive_2016.exe — @spikesms2016 & Статусы ВК',
    label: 'TG #2016',
    sub: 'Лента 2024–26 + генератор статусов ВК',
    icon: './assets/covers/cachalot.jpg',
    w: 690, h: 565, x: 245, y: 48
  },
  console: {
    title: 'hl2_console.exe — Source Engine / Linux Champion',
    label: 'Консоль [~]',
    sub: 'Командная строка [~] · sv_cheats 1',
    icon: './assets/covers/linux_champion.jpg',
    w: 660, h: 430, x: 280, y: 105
  },
  zombies: {
    title: 'readme_zombies.txt — С уважением, зомби',
    label: 'Зомби.txt',
    sub: 'Записка Plants vs. Zombies о мерче',
    icon: './assets/covers/one_star_2016.jpg',
    w: 540, h: 485, x: 340, y: 90
  },
  recycle: {
    title: 'Корзина — Удалённые файлы (ШИПЫ_2020_2024.old)',
    label: 'Корзина',
    sub: 'Артефакты эпохи ШИПЫ & HOLODNO333',
    icon: './assets/gfx/skull_green.png',
    w: 660, h: 420, x: 250, y: 115
  },
  codex: {
    title: 'Кодекс пасхалок ONDA OS (0/10)',
    label: 'Пасхалки ☠',
    sub: '10 секретов, подсказки и титры',
    icon: './assets/gfx/skull_red.png',
    w: 540, h: 560, x: 410, y: 58
  }
};

const DESKTOP_LEFT = ['winamp', 'kidscry', 'explorer', 'dossier', 'photos', 'wonderland', 'studio', 'telegram'];
const DESKTOP_RIGHT = ['console', 'zombies', 'recycle'];
const ALL_START_APPS = [...DESKTOP_LEFT, ...DESKTOP_RIGHT];

function loadSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return new Set(JSON.parse(raw));
  } catch { /* ignore */ }
  return new Set();
}

function saveSet(key: string, s: Set<string>) {
  try { localStorage.setItem(key, JSON.stringify(Array.from(s))); } catch { /* ignore */ }
}

function makeWindow(id: string, zIndex: number): WindowState {
  const cfg = APP_CATALOG[id];
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;

  let wantW = cfg.w;
  let wantH = cfg.h;
  let wantX = cfg.x;
  let wantY = cfg.y;

  // Keep KIDSCRY2DAY.iso and Winamp cleanly side-by-side without overlap on 1280x720 laptops
  if (id === 'kidscry' && vw >= 1120 && vw < 1380) {
    wantX = 104;
    wantW = Math.min(cfg.w, vw - 530);
    wantH = Math.min(cfg.h, vh - 110);
  } else if (id === 'winamp' && vw >= 1120 && vw < 1380) {
    wantW = 406;
    wantX = vw - wantW - 12;
    wantH = Math.min(540, vh - 110);
  }

  const width = Math.min(wantW, vw - 24);
  const height = Math.min(wantH, vh - 76);
  const x = Math.max(12, Math.min(wantX, vw - width - 12));
  const y = Math.max(12, Math.min(wantY, vh - height - 58));
  return {
    id,
    title: cfg.title,
    icon: cfg.icon,
    x, y, width, height,
    zIndex,
    minimized: false,
    maximized: false,
    shaded: false
  };
}

function defaultStickyPos() {
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
  return { x: 112, y: Math.max(12, Math.min(585, vh - 216)) };
}

export const App: React.FC = () => {
  const [booting, setBooting] = useState(true);
  const [audioState, setAudioState] = useState<AudioStateSnapshot>(() => audioEngine.getSnapshot());
  const [windows, setWindows] = useState<WindowState[]>(() => [
    makeWindow('kidscry', 20),
    makeWindow('winamp', 21)
  ]);
  const topZRef = useRef(22);
  const [focusedId, setFocusedId] = useState<string>('winamp');
  const [selectedIcon, setSelectedIcon] = useState<string | null>(null);
  const [startOpen, setStartOpen] = useState(false);
  const [ctxMenu, setCtxMenu] = useState<{ x: number; y: number } | null>(null);

  // Mounted CD-R Release for 3D Drive
  const [mountedRelease, setMountedRelease] = useState<Release>(() => RELEASES[0]);

  // Atmosphere modes
  const [wallpaperId, setWallpaperId] = useState<string>('kc2d_ice');
  const [crtMode, setCrtMode] = useState(false);
  const [sleepMode, setSleepMode] = useState(false);
  const [frostMode, setFrostMode] = useState(false);
  const [autoMood, setAutoMood] = useState(true);
  const [screensaverOn, setScreensaverOn] = useState(false);
  const [creditsOn, setCreditsOn] = useState(false);

  const [unlockedEggs, setUnlockedEggs] = useState<Set<string>>(() => loadSet('onda_os_eggs_v2'));
  const unlockedEggsRef = useRef<Set<string>>(unlockedEggs);
  const [visitedMap, setVisitedMap] = useState<Set<string>>(() => loadSet('onda_os_wmap'));
  const visitedMapRef = useRef<Set<string>>(visitedMap);
  const [toasts, setToasts] = useState<ToastMsg[]>([]);

  const [stickyPos, setStickyPos] = useState(defaultStickyPos);
  const stickyDragRef = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(null);

  const [clock, setClock] = useState({ time: '06:00', date: '07.12.2026' });
  const keyBufRef = useRef('');

  useEffect(() => audioEngine.subscribe(setAudioState), []);

  // Keep windows & sticky note cleanly inside viewport on browser resize
  useEffect(() => {
    const onResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setWindows((prev) =>
        prev.map((w) => {
          const nw = Math.min(w.width, Math.max(300, vw - 24));
          const nh = w.shaded ? w.height : Math.min(w.height, Math.max(200, vh - 76));
          const nx = Math.max(8, Math.min(w.x, vw - nw - 8));
          const ny = Math.max(8, Math.min(w.y, vh - nh - 54));
          return { ...w, x: nx, y: ny, width: nw, height: nh };
        })
      );
      setStickyPos((p) => ({
        x: Math.max(8, Math.min(p.x, vw - 224)),
        y: Math.max(8, Math.min(p.y, vh - 216))
      }));
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const t = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', hour: '2-digit', minute: '2-digit' }).format(now);
        const d = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', day: '2-digit', month: '2-digit', year: 'numeric' }).format(now);
        setClock({ time: t, date: d });
      } catch {
        setClock({ time: '06:00', date: '07.12.2026' });
      }
    };
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  const pushToast = useCallback((kicker: string, text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-1), { id, kicker, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  }, []);

  const unlockEgg = useCallback((eggId: string, customMsg?: string) => {
    const meta = EASTER_EGGS.find((e) => e.id === eggId);
    if (!meta) return;
    const isNew = !unlockedEggsRef.current.has(eggId);
    if (isNew) {
      const next = new Set(unlockedEggsRef.current);
      next.add(eggId);
      unlockedEggsRef.current = next;
      saveSet('onda_os_eggs_v2', next);
      setUnlockedEggs(next);
      audioEngine.playSfx('egg');
      pushToast(`☠ ПАСХАЛКА #${meta.code} (${next.size}/${EASTER_EGGS.length})`, customMsg || meta.title);
    } else if (customMsg) {
      pushToast(`☠ ${meta.title}`, customMsg);
    }
  }, [pushToast]);

  const openApp = useCallback((id: string) => {
    setStartOpen(false);
    setCtxMenu(null);
    audioEngine.playSfx('open');

    if (id === 'console') unlockEgg('console', 'Консоль Source Engine / Linux Champion открыта!');
    if (id === 'zombies') unlockEgg('pvz', '«Привет! Мы дропнули мерч на сайт. С уважением, зомби» 🧟');
    if (id === 'recycle') unlockEgg('recycle_bin', 'Ты заглянул в Корзину ONDA OS — проверь ШИПЫ_2020_2024.old!');

    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => {
      const exists = prev.find((w) => w.id === id);
      if (exists) {
        return prev.map((w) => (w.id === id ? { ...w, minimized: false, zIndex: nextZ } : w));
      }
      return [...prev, makeWindow(id, nextZ)];
    });
    setFocusedId(id);
  }, [unlockEgg]);

  const focusWindow = useCallback((id: string) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ, minimized: false } : w)));
    setFocusedId(id);
  }, []);

  const closeWindow = useCallback((id: string) => {
    audioEngine.playSfx('close');
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    audioEngine.playSfx('click');
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, minimized: true } : w)));
  }, []);

  const toggleMaxWindow = useCallback((id: string) => {
    audioEngine.playSfx('click');
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, maximized: !w.maximized } : w)));
  }, []);

  const moveResizeWindow = useCallback((id: string, patch: Partial<Pick<WindowState, 'x' | 'y' | 'width' | 'height' | 'shaded'>>) => {
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)));
  }, []);

  const mountDiscTo3D = useCallback((rel: Release) => {
    setMountedRelease(rel);
    audioEngine.playSfx('cd');
    audioEngine.loadAndPlay(rel.leadSlug, true);
    openApp('kidscry');
    pushToast('💿 CD-R ПРИВОД D:', `Смонтирован диск «${rel.title}»!`);
  }, [openApp, pushToast]);

  const visitMapStop = useCallback((stopId: string) => {
    const next = new Set(visitedMapRef.current);
    const wasComplete = next.size === WONDERLAND_STOPS.length;
    next.add(stopId);
    visitedMapRef.current = next;
    saveSet('onda_os_wmap', next);
    setVisitedMap(next);
    if (!wasComplete && next.size === WONDERLAND_STOPS.length) {
      unlockEgg('wonderland', 'Ты прошёл всю карту wonderland33 до «come home»! Включаем one way ticket.');
      audioEngine.loadAndPlay('one_way_ticket', true);
    }
  }, [unlockEgg]);

  const handleConsoleCommand = useCallback((cmd: string): string => {
    if (cmd === 'map de_survivor' || cmd === 'de_survivor') {
      setWallpaperId('de_survivor');
      setFrostMode(true);
      audioEngine.loadAndPlay('de_survivor', true);
      return 'Loading map de_survivor... Метель CS 1.6 + иней на стекле + de_survivor!';
    }
    if (cmd === 'dsp slowed' || cmd === 'slowed') {
      audioEngine.setSpeedMode('slowed');
      audioEngine.setReverb(true);
      unlockEgg('dsp_reverb', 'Включён реальный Slowed (0.82×) + Glacial Hall Reverb!');
      return 'DSP -> 0.82× SLOWED + GLACIAL REVERB ON.';
    }
    if (cmd === 'dsp nokia') {
      audioEngine.setFilterMode('nokia');
      unlockEgg('dsp_reverb', 'Активирован фильтр NOKIA 3310!');
      return 'DSP -> NOKIA 3310 (1450 Hz Bandpass).';
    }
    if (cmd === 'dsp deep') {
      audioEngine.setFilterMode('deep');
      unlockEgg('dsp_reverb', 'Активирован подводный фильтр CACHALOT DEEP!');
      return 'DSP -> CACHALOT DEEP (420 Hz Lowpass).';
    }
    if (cmd === 'dsp clean') {
      audioEngine.setSpeedMode('normal');
      audioEngine.setReverb(false);
      audioEngine.setFilterMode('clean');
      return 'DSP -> CLEAN 1.0×.';
    }
    if (cmd === 'crt' || cmd === '2016') {
      setCrtMode((v) => !v);
      unlockEgg('secretcode', 'Активирован CRT-фосфор #2016 // MiamiSquad!');
      return 'CRT Scanline & Phosphor shader toggled.';
    }
    if (cmd === 'frost' || cmd === 'wata') {
      setFrostMode((v) => !v);
      return 'Запотевшее стекло (wata wata) переключено — протри экран мышкой!';
    }
    if (cmd === 'screensaver' || cmd === 'aurora') {
      setScreensaverOn(true);
      return 'Запускаем 3D WebGL Скринсейвер 06:00 AURORA...';
    }
    if (cmd === 'credits') {
      setCreditsOn(true);
      return 'Запускаем финальные титры credits_song.exe...';
    }
    if (cmd === '6am' || cmd === 'sleep') {
      setSleepMode((v) => !v);
      audioEngine.loadAndPlay('sleep_mode', true);
      return 'TIME: 06:00 SPB — Время шесть утра, я не хочу спать...';
    }
    if (cmd === 'type_0') {
      audioEngine.loadAndPlay('park_music', true);
      openApp('studio');
      return 'UNLOCKING type_0 -> «park music =)))))» + type_0_Studio.exe!';
    }
    if (cmd === 'suomi' || cmd === 'haista vittu') {
      setWallpaperId('finland_rane');
      audioEngine.loadAndPlay('suomi_mania', true);
      return '🇫🇮 SUOMI MANIA — обои Finland 2025 + suomi mania!';
    }
    if (cmd === 'maruska') {
      unlockEgg('maruska', 'Кошка Маруська призвана из @spikesms2016 🐾');
      openApp('photos');
      return '🐾 Мяу от Маруськи! Открыт Фотоархив.';
    }
    if (cmd === 'pvz' || cmd === 'zombie') {
      openApp('zombies');
      return 'Открыта записка от зомби (Plants vs. Zombies).';
    }
    if (cmd === 'wonderland33') {
      openApp('wonderland');
      return 'Открыта карта wonderland33.map (04.12.2026).';
    }
    if (cmd === 'reboot') {
      setBooting(true);
      return 'Rebooting ONDA OS...';
    }
    return `ERR:Неизвестная команда «${cmd}». Введи help (или frost, screensaver, credits).`;
  }, [openApp, unlockEgg]);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName || '';
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';

      if (e.key === 'Escape') {
        setStartOpen(false);
        setCtxMenu(null);
        setSleepMode(false);
        setScreensaverOn(false);
        setCreditsOn(false);
        return;
      }
      if (typing || screensaverOn || creditsOn) return;

      if (e.code === 'Backquote') {
        e.preventDefault();
        openApp('console');
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        audioEngine.togglePlay();
        return;
      }
      if (e.key === '[') { audioEngine.prev(); return; }
      if (e.key === ']') { audioEngine.next(); return; }

      if (/^[0-9]$/.test(e.key)) {
        keyBufRef.current = (keyBufRef.current + e.key).slice(-6);
        if (keyBufRef.current.endsWith('2016')) {
          setCrtMode(true);
          audioEngine.loadAndPlay('muzyka_mayaka_2016', true);
          unlockEgg('secretcode', 'Введён код #2016! Включён CRT-фосфор и «Музыка маяка #2016».');
          keyBufRef.current = '';
        } else if (keyBufRef.current.endsWith('333')) {
          audioEngine.loadAndPlay('summer333', true);
          unlockEgg('secretcode', 'Код 333 (Flamberge 333 · summer333 · wonderland33) активирован!');
          keyBufRef.current = '';
        } else if (keyBufRef.current.endsWith('888')) {
          audioEngine.loadAndPlay('s888on', true);
          unlockEgg('secretcode', '«Сон, три восьмёрки — Gravecrash, откройте ворота»!');
          keyBufRef.current = '';
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openApp, unlockEgg, screensaverOn, creditsOn]);

  const activeWallpaper = WALLPAPERS.find((w) => w.id === wallpaperId) || WALLPAPERS[0];
  const moodTint = autoMood && audioState.isPlaying ? getTrackMoodTint(audioState.currentSlug) : null;

  const startMenuApps: AppLauncherItem[] = ALL_START_APPS.map((id) => ({
    id,
    label: APP_CATALOG[id].label,
    sub: APP_CATALOG[id].sub,
    icon: APP_CATALOG[id].icon
  }));

  const startStickyDrag = (e: React.PointerEvent) => {
    stickyDragRef.current = { sx: e.clientX, sy: e.clientY, ox: stickyPos.x, oy: stickyPos.y };
    const onMove = (ev: PointerEvent) => {
      if (!stickyDragRef.current) return;
      setStickyPos({
        x: Math.max(8, Math.min(window.innerWidth - 220, stickyDragRef.current.ox + (ev.clientX - stickyDragRef.current.sx))),
        y: Math.max(8, Math.min(window.innerHeight - 170, stickyDragRef.current.oy + (ev.clientY - stickyDragRef.current.sy)))
      });
    };
    const onUp = () => {
      stickyDragRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const renderAppContent = (id: string) => {
    switch (id) {
      case 'winamp':
        return (
          <WinampApp
            audioState={audioState}
            onUnlockEgg={unlockEgg}
            onCollapseShade={(shaded) =>
              moveResizeWindow('winamp', {
                shaded,
                height: shaded ? 132 : Math.min(590, window.innerHeight - 76)
              })
            }
          />
        );
      case 'kidscry':
        return (
          <KidscryDriveApp
            audioState={audioState}
            mountedRelease={mountedRelease}
            onMountRelease={setMountedRelease}
            onUnlockEgg={unlockEgg}
            onOpenWinamp={() => openApp('winamp')}
          />
        );
      case 'explorer':
        return <DiscogExplorerApp audioState={audioState} onMountDisc={mountDiscTo3D} />;
      case 'dossier':
        return <DossierApp />;
      case 'photos':
        return <PhotoArchiveApp onUnlockEgg={unlockEgg} />;
      case 'wonderland':
        return <WonderlandMapApp visited={visitedMap} onVisit={visitMapStop} />;
      case 'studio':
        return <Type0StudioApp onUnlockEgg={unlockEgg} />;
      case 'telegram':
        return <TelegramArchiveApp />;
      case 'console':
        return <ConsoleApp onCommandEffect={handleConsoleCommand} />;
      case 'zombies':
        return <ZombieNoteApp />;
      case 'recycle':
        return <RecycleBinApp onUnlockEgg={unlockEgg} />;
      case 'codex':
        return <CodexApp unlocked={unlockedEggs} onPlayCredits={() => setCreditsOn(true)} />;
      default:
        return null;
    }
  };

  const dspActive = audioState.reverbOn || audioState.speedMode !== 'normal' || audioState.filterMode !== 'clean';

  const toggleShowDesktop = () => {
    const anyVisible = windows.some((w) => !w.minimized);
    setWindows((prev) => prev.map((w) => ({ ...w, minimized: anyVisible })));
    audioEngine.playSfx('click');
  };

  const handleFrostWiped = useCallback(() => {
    unlockEgg('frost_wipe', '«Стекло запотевает, срочно нужен воздух» — ты протёр иней с экрана!');
  }, [unlockEgg]);

  const handleBootDone = useCallback(() => setBooting(false), []);
  const handleExitScreensaver = useCallback(() => setScreensaverOn(false), []);
  const handleCloseCredits = useCallback(() => setCreditsOn(false), []);

  const getWindowTitle = (win: WindowState) =>
    win.id === 'codex'
      ? `Кодекс пасхалок ONDA OS (${unlockedEggs.size}/${EASTER_EGGS.length})`
      : win.title;

  return (
    <>
      {/* Live Interactive Three.js WebGL Wallpaper w/ Adaptive Track-Mood Lighting */}
      <WebGLWallpaper wallpaper={activeWallpaper} crtMode={crtMode} sleepMode={sleepMode} moodTint={moodTint} />
      {crtMode && <div className="crt-scanlines" aria-hidden="true" />}

      {/* Interactive Wipable Frost Glass Layer («wata wata») */}
      <FrostGlassOverlay
        active={frostMode}
        onWipedEnough={handleFrostWiped}
      />

      {/* Fullscreen 3D Aurora Screensaver */}
      {screensaverOn && <Screensaver3D audioState={audioState} onExit={handleExitScreensaver} />}

      {/* Cinematic Final Credits Finale (credits_song.exe) */}
      {creditsOn && <CreditsFinale onClose={handleCloseCredits} />}

      {/* Skippable Boot Screen */}
      <AnimatePresence>
        {booting && <BootScreen onDone={handleBootDone} />}
      </AnimatePresence>

      {/* Main Interactive Desktop Workspace */}
      <main
        className="desktop-root"
        onClick={() => { setStartOpen(false); setCtxMenu(null); setSelectedIcon(null); }}
        onContextMenu={(e) => {
          e.preventDefault();
          setStartOpen(false);
          setCtxMenu({
            x: Math.max(8, Math.min(e.clientX, window.innerWidth - 240)),
            y: Math.max(8, Math.min(e.clientY, window.innerHeight - 340))
          });
        }}
      >
        {/* Left Column — 8 Cohesive 2007 Vista Object Icons */}
        <div className="desktop-icons-col">
          {DESKTOP_LEFT.map((id) => (
            <button
              key={id}
              className={`desktop-icon ${selectedIcon === id ? 'selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIcon(id);
                openApp(id);
              }}
            >
              <div className="desktop-icon-art">
                <DesktopIconArt appId={id} size={46} />
              </div>
              <span className="desktop-icon-label">{APP_CATALOG[id].label}</span>
            </button>
          ))}
        </div>

        {/* Bottom-Right Dock — Console, Zombie Note & Glass Recycle Bin */}
        <div className="desktop-right-dock">
          {DESKTOP_RIGHT.map((id) => (
            <button
              key={id}
              className={`desktop-icon ${id === 'recycle' ? 'recycle-btn' : ''} ${selectedIcon === id ? 'selected' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIcon(id);
                openApp(id);
              }}
            >
              <div className="desktop-icon-art">
                <DesktopIconArt appId={id} size={46} />
              </div>
              <span className="desktop-icon-label">{APP_CATALOG[id].label}</span>
            </button>
          ))}
        </div>

        {/* Draggable Desktop Sticky Note */}
        <div className="sticky-note" style={{ left: stickyPos.x, top: stickyPos.y }} onClick={(e) => e.stopPropagation()}>
          <div className="sticky-bar" onPointerDown={startStickyDrag}>
            <span>📌 ЗАМЕТКА // 06:00</span>
            <span>@spikesms2016</span>
          </div>
          <div className="sticky-body">
            <strong>вы жучки паучки мушки ☠</strong>
            <br />
            Перетащи любой релиз из <b>На сидюках</b> на 3D-диск! Жми <code>❄</code> в трее, чтобы протереть иней.
            <br />
            <span style={{ fontSize: 10.5, opacity: 0.78 }}><code>[~]</code> консоль · <code>2016 / 333 / 888</code> · ПКМ — меню</span>
          </div>
        </div>

        {/* Vista Evaluation Build Watermark */}
        <div className="desktop-watermark">
          <div>ONDA OS // 2003 (TRV Edition v2)</div>
          <div>Build 2026.12 · 46 MP3 · {activeWallpaper.name.split(' · ')[0]}</div>
        </div>

        {/* Floating Draggable Aero Glass Windows */}
        <AnimatePresence>
          {windows.map((win) => (
            <OSWindow
              key={win.id}
              win={{ ...win, title: getWindowTitle(win) }}
              focused={focusedId === win.id}
              onFocus={focusWindow}
              onClose={closeWindow}
              onMinimize={minimizeWindow}
              onToggleMax={toggleMaxWindow}
              onMoveResize={moveResizeWindow}
            >
              {renderAppContent(win.id)}
            </OSWindow>
          ))}
        </AnimatePresence>
      </main>

      {/* Right-Click Desktop Context Menu */}
      {ctxMenu && (
        <div className="ctx-menu" style={{ left: ctxMenu.x, top: ctxMenu.y }} onClick={(e) => e.stopPropagation()}>
          <button
            className="ctx-item"
            onClick={() => {
              const idx = WALLPAPERS.findIndex((w) => w.id === wallpaperId);
              const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length];
              setWallpaperId(next.id);
              audioEngine.playSfx('click');
              pushToast('3D ОБОИ', next.name);
              setCtxMenu(null);
            }}
          >
            <span>🖼️ Сменить 3D WebGL обои</span>
          </button>
          <button className="ctx-item" onClick={() => { setFrostMode((v) => !v); setCtxMenu(null); }}>
            <span>❄ Запотевшее стекло (Иней)</span>
            <span style={{ color: 'var(--cyan)' }}>{frostMode ? 'ON' : 'OFF'}</span>
          </button>
          <button className="ctx-item" onClick={() => { setScreensaverOn(true); setCtxMenu(null); }}>
            <span>🌌 3D Скринсейвер 06:00</span>
          </button>
          <button
            className="ctx-item"
            onClick={() => {
              audioEngine.setSpeedMode('slowed');
              audioEngine.setReverb(true);
              audioEngine.togglePlay();
              unlockEgg('dsp_reverb', 'Slowed (0.82×) + Glacial Reverb запущен!');
              setCtxMenu(null);
            }}
          >
            <span>🎵 Включить Slowed + Reverb</span>
          </button>
          <div className="ctx-sep" />
          <button className="ctx-item" onClick={() => openApp('studio')}>
            <span>🎨 Открыть type_0_Studio.exe</span>
          </button>
          <button className="ctx-item" onClick={() => openApp('telegram')}>
            <span>✈️ Открыть TG_Archive_2016</span>
          </button>
          <button className="ctx-item" onClick={() => openApp('console')}>
            <span>&gt;_ Консоль Source Engine [~]</span>
          </button>
          <div className="ctx-sep" />
          <button className="ctx-item" onClick={() => { setCreditsOn(true); setCtxMenu(null); }}>
            <span>🎬 Финальные титры (credits song)</span>
          </button>
          <button className="ctx-item" onClick={() => { setBooting(true); setCtxMenu(null); }}>
            <span>↻ Перезагрузить ONDA OS</span>
          </button>
        </div>
      )}

      {/* Vista Start Menu */}
      <AnimatePresence>
        {startOpen && (
          <StartMenu
            apps={startMenuApps}
            activeWallpaperId={wallpaperId}
            crtMode={crtMode}
            sleepMode={sleepMode}
            frostMode={frostMode}
            autoMood={autoMood}
            eggCount={unlockedEggs.size}
            onLaunch={openApp}
            onSelectWallpaper={(id) => { setWallpaperId(id); audioEngine.playSfx('click'); }}
            onToggleCrt={() => { setCrtMode((v) => !v); audioEngine.playSfx('click'); }}
            onToggleSleep={() => { setSleepMode((v) => !v); audioEngine.playSfx('click'); }}
            onToggleFrost={() => { setFrostMode((v) => !v); audioEngine.playSfx('click'); }}
            onToggleAutoMood={() => { setAutoMood((v) => !v); audioEngine.playSfx('click'); }}
            onStartScreensaver={() => { setStartOpen(false); setScreensaverOn(true); }}
            onOpenCredits={() => { setStartOpen(false); setCreditsOn(true); }}
            onOpenCodex={() => openApp('codex')}
            onReboot={() => { setStartOpen(false); setBooting(true); }}
          />
        )}
      </AnimatePresence>

      {/* Vista Aero Glass Taskbar */}
      <footer className="taskbar" onClick={(e) => e.stopPropagation()}>
        <button
          className={`start-orb ${startOpen ? 'active' : ''}`}
          onClick={() => { setStartOpen((v) => !v); audioEngine.playSfx('click'); }}
          title="Пуск — ONDA OS // TRV Edition"
          aria-label="Пуск"
        >
          <img src="./assets/gfx/skull_red.png" alt="Start" />
        </button>

        <div className="taskbar-windows">
          {windows.map((w) => (
            <button
              key={w.id}
              className={`tb-win-btn ${focusedId === w.id && !w.minimized ? 'active' : ''} ${w.minimized ? 'minimized' : ''}`}
              onClick={() => {
                if (w.minimized || focusedId !== w.id) focusWindow(w.id);
                else minimizeWindow(w.id);
              }}
            >
              <DesktopIconArt appId={w.id} size={18} />
              <span>{w.id === 'winamp' && audioState.isPlaying ? `▶ ${audioState.track.title}` : getWindowTitle(w).split(' — ')[0]}</span>
            </button>
          ))}
        </div>

        <div className="tray">
          <button
            className={`tray-btn ${audioState.isPlaying ? 'on' : ''}`}
            onClick={() => audioEngine.togglePlay()}
            title={`${audioState.track.title} — клик для паузы/старта`}
          >
            {audioState.isPlaying ? '❚❚' : '▶'} {audioState.track.title.slice(0, 12)}
          </button>

          {dspActive && (
            <button className="tray-btn on hide-sm" onClick={() => openApp('winamp')} title="Активен живой Web Audio DSP">
              DSP
            </button>
          )}

          <button
            className={`tray-btn hide-sm ${frostMode ? 'on' : ''}`}
            onClick={() => { setFrostMode((v) => !v); audioEngine.playSfx('click'); }}
            title="Вкл/выкл иней на стекле (протирай мышкой!)"
          >
            ❄
          </button>

          <button
            className={`tray-btn hide-sm ${crtMode ? 'on' : ''}`}
            onClick={() => { setCrtMode((v) => !v); audioEngine.playSfx('click'); }}
            title="Переключить CRT сканлайны #2016"
          >
            CRT
          </button>

          <button
            className="tray-btn hide-sm"
            onClick={() => audioEngine.setSfxMuted(!audioState.sfxMuted)}
            title="Вкл/выкл звуки интерфейса"
          >
            {audioState.sfxMuted ? '🔇' : '🔊'}
          </button>

          <button
            className="tray-btn egg-tray"
            onClick={() => openApp('codex')}
            title="Кодекс пасхалок ONDA OS"
          >
            ☠ <b>{unlockedEggs.size}</b>/{EASTER_EGGS.length}
          </button>

          <div className="tray-clock" title="Санкт-Петербург · 59.93°N 30.33°E">
            <span>{clock.time}</span>
            <small>{clock.date}</small>
          </div>
        </div>

        {/* Classic Vista/7 Show Desktop Sliver */}
        <button
          className="show-desktop-sliver"
          onClick={toggleShowDesktop}
          title="Показать рабочий стол / Вернуть окна"
          aria-label="Показать рабочий стол"
        />
      </footer>

      {/* Aero Toast Balloons */}
      <div className="os-toasts">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              className="os-toast"
              initial={{ opacity: 0, x: 24, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24 }}
              onClick={() => setToasts((prev) => prev.filter((x) => x.id !== t.id))}
            >
              <div className="os-toast-k">{t.kicker}</div>
              <div className="os-toast-m">{t.text}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
};
