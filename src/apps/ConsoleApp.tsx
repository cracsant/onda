/* ==========================================================================
   hl2_console.exe — Valve Source Engine / Linux Champion Developer Console
   Includes command history (ArrowUp / ArrowDown) and all ONDA OS v2 commands.
   ========================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import { TRACKS } from '../data/ondaData';
import { audioEngine } from '../audio/AudioEngine';

interface Props {
  onCommandEffect: (action: string, arg?: string) => string;
}

interface LogLine {
  text: string;
  tone?: 'normal' | 'echo' | 'accent' | 'err';
}

export const ConsoleApp: React.FC<Props> = ({ onCommandEffect }) => {
  const [lines, setLines] = useState<LogLine[]>([
    { text: 'ONDA OS // SOURCE ENGINE & LINUX CHAMPION CLI (BUILD 2003.03.24)', tone: 'accent' },
    { text: 'sv_cheats 1 · Orange Box · MyNokia Tool 1 · MiamiSquad #2016', tone: 'echo' },
    { text: 'Введи `help` или нажми быструю команду сверху.\n', tone: 'normal' }
  ]);
  const [input, setInput] = useState('');
  const historyRef = useRef<string[]>([]);
  const histIdxRef = useRef<number>(-1);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [lines]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    historyRef.current = [cmd, ...historyRef.current.slice(0, 39)];
    histIdxRef.current = -1;
    audioEngine.playSfx('click');
    const lower = cmd.toLowerCase();

    if (lower === 'clear') {
      setLines([]);
      return;
    }

    let reply = '';
    let tone: LogLine['tone'] = 'normal';

    if (lower === 'help') {
      reply =
        'Команды терминала:\n' +
        '  map de_survivor   — метель CS 1.6 + иней + de_survivor\n' +
        '  play <название>   — включить любой из 46 локальных MP3\n' +
        '  dsp slowed        — включить живой Slowed + Reverb\n' +
        '  dsp nokia / deep  — фильтр Nokia 3310 или подводный Cachalot\n' +
        '  dsp clean         — сбросить DSP-эффекты\n' +
        '  frost / wata      — вкл/выкл запотевшее стекло (протирай мышкой)\n' +
        '  screensaver       — 3D WebGL скринсейвер 06:00 AURORA\n' +
        '  credits           — финальные титры под credits song\n' +
        '  crt               — включить/выключить CRT-фосфор #2016\n' +
        '  6am / sleep       — режим 06:00 Sleep Mode + sleep mode\n' +
        '  type_0            — открыть type_0_Studio.exe + park music =)))))\n' +
        '  suomi             — финские обои + suomi mania (Haista vittu)\n' +
        '  maruska           — позвать кошку Маруську 🐾\n' +
        '  pvz               — открыть записку зомби о мерче\n' +
        '  wonderland33      — открыть карту wonderland33.map\n' +
        '  ls / whoami / clear / reboot';
    } else if (lower === 'whoami') {
      reply = 'Иван Матвейкин · ONDA ANDAR (ex-ШИПЫ) · 24.03.2003 · Санкт-Петербург · TRV / type_0';
      tone = 'accent';
    } else if (lower === 'ls') {
      reply = 'KIDSCRY2DAY.iso  MyNokia_Winamp.exe  На_сидюках/  DOSSIER_2003.chm  DCIM_ARCHIVE/  wonderland33.map  type_0_Studio.exe  TG_Archive_2016.exe  readme_zombies.txt  Корзина/';
    } else if (lower.startsWith('play ')) {
      const q = lower.slice(5).trim();
      const found = TRACKS.find((t) => t.title.toLowerCase().includes(q) || t.slug.includes(q.replace(/\s+/g, '_')));
      if (found) {
        audioEngine.loadAndPlay(found.slug, true);
        reply = `▶ Playing: ${found.artist} — ${found.title} (${found.album})`;
        tone = 'accent';
      } else {
        reply = `Трек «${q}» не найден в 46 локальных файлах.`;
        tone = 'err';
      }
    } else {
      const res = onCommandEffect(lower);
      if (res.startsWith('ERR:')) {
        reply = res.slice(4);
        tone = 'err';
      } else {
        reply = res;
        tone = 'accent';
      }
    }

    setLines((prev) => [...prev, { text: `onda@spb-2003:~$ ${cmd}`, tone: 'echo' }, { text: reply, tone }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const hist = historyRef.current;
    if (!hist.length) return;
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIdx = Math.min(hist.length - 1, histIdxRef.current + 1);
      histIdxRef.current = nextIdx;
      setInput(hist[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIdx = histIdxRef.current - 1;
      histIdxRef.current = nextIdx;
      setInput(nextIdx < 0 ? '' : hist[nextIdx]);
    }
  };

  const chips = ['help', 'map de_survivor', 'frost', 'screensaver', 'dsp slowed', 'crt', 'type_0', 'suomi', 'maruska', 'credits'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#040a06', fontFamily: 'var(--font-mono)', color: '#c8ffd0' }}>
      <div style={{ padding: '7px 10px', background: '#09160c', borderBottom: '1px solid rgba(56,255,20,0.28)', display: 'flex', flexWrap: 'wrap', gap: 5 }}>
        {chips.map((c) => (
          <button
            key={c}
            onClick={() => run(c)}
            style={{
              background: 'rgba(56,255,20,0.08)', border: '1px solid rgba(56,255,20,0.38)',
              color: '#8aff9e', fontSize: 10.5, padding: '2px 7px', borderRadius: 3, cursor: 'pointer'
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div ref={logRef} style={{ flex: 1, overflowY: 'auto', padding: 12, fontSize: 12, lineHeight: 1.55, whiteSpace: 'pre-wrap' }}>
        {lines.map((l, i) => (
          <div
            key={i}
            style={{
              color: l.tone === 'echo' ? '#38ff14' : l.tone === 'accent' ? '#4cd4ff' : l.tone === 'err' ? '#ff4a59' : '#d2f5d8',
              marginBottom: 4
            }}
          >
            {l.text}
          </div>
        ))}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); run(input); setInput(''); }}
        style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', borderTop: '1px solid rgba(56,255,20,0.32)', background: '#030704' }}
      >
        <span style={{ color: '#38ff14', fontSize: 12 }}>onda@spb-2003:~$</span>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="help, map de_survivor, frost, screensaver, credits..."
          style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#eaffed', fontSize: 12.5, fontFamily: 'var(--font-mono)' }}
          autoFocus
        />
      </form>
    </div>
  );
};
