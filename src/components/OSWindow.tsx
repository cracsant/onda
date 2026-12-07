/* ==========================================================================
   ONDA OS // 2003 — Draggable, Resizable Vista Aero Glass Window Shell
   Clean pointer listener lifecycle + cohesive 2007 SVG titlebar icons +
   Windowshade compact mode support.
   ========================================================================== */

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { DesktopIconArt } from './DesktopIconArt';

export interface WindowState {
  id: string;
  title: string;
  icon: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  shaded?: boolean;
}

interface Props {
  win: WindowState;
  focused: boolean;
  onFocus: (id: string) => void;
  onClose: (id: string) => void;
  onMinimize: (id: string) => void;
  onToggleMax: (id: string) => void;
  onMoveResize: (id: string, patch: Partial<Pick<WindowState, 'x' | 'y' | 'width' | 'height' | 'shaded'>>) => void;
  children: React.ReactNode;
}

export const OSWindow: React.FC<Props> = ({
  win,
  focused,
  onFocus,
  onClose,
  onMinimize,
  onToggleMax,
  onMoveResize,
  children
}) => {
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);
  const resizeRef = useRef<{ startX: number; startY: number; origW: number; origH: number } | null>(null);
  const cleanupRef = useRef<(() => void) | null>(null);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  const startDrag = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button') || win.maximized) return;
    cleanupRef.current?.();
    onFocus(win.id);
    setDragging(true);
    dragRef.current = { startX: e.clientX, startY: e.clientY, origX: win.x, origY: win.y };
    const onMove = (ev: PointerEvent) => {
      if (!dragRef.current) return;
      const nx = Math.max(-win.width + 120, Math.min(window.innerWidth - 120, dragRef.current.origX + (ev.clientX - dragRef.current.startX)));
      const ny = Math.max(0, Math.min(window.innerHeight - 90, dragRef.current.origY + (ev.clientY - dragRef.current.startY)));
      onMoveResize(win.id, { x: nx, y: ny });
    };
    const cleanup = () => {
      dragRef.current = null;
      setDragging(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', cleanup);
      window.removeEventListener('pointercancel', cleanup);
      if (cleanupRef.current === cleanup) cleanupRef.current = null;
    };
    cleanupRef.current = cleanup;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', cleanup);
    window.addEventListener('pointercancel', cleanup);
  };

  const startResize = (e: React.PointerEvent) => {
    e.stopPropagation();
    if (win.maximized || win.shaded) return;
    cleanupRef.current?.();
    onFocus(win.id);
    resizeRef.current = { startX: e.clientX, startY: e.clientY, origW: win.width, origH: win.height };
    const onMove = (ev: PointerEvent) => {
      if (!resizeRef.current) return;
      const nw = Math.max(320, Math.min(window.innerWidth - 20, resizeRef.current.origW + (ev.clientX - resizeRef.current.startX)));
      const nh = Math.max(240, Math.min(window.innerHeight - 60, resizeRef.current.origH + (ev.clientY - resizeRef.current.startY)));
      onMoveResize(win.id, { width: nw, height: nh });
    };
    const cleanup = () => {
      resizeRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', cleanup);
      window.removeEventListener('pointercancel', cleanup);
      if (cleanupRef.current === cleanup) cleanupRef.current = null;
    };
    cleanupRef.current = cleanup;
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', cleanup);
    window.addEventListener('pointercancel', cleanup);
  };

  if (win.minimized) return null;

  return (
    <motion.section
      className={`os-window ${focused ? 'focused' : ''} ${win.maximized ? 'maximized' : ''} ${win.shaded ? 'shaded' : ''}`}
      style={{
        left: win.x,
        top: win.y,
        width: win.width,
        height: win.height,
        zIndex: win.zIndex
      }}
      initial={{ opacity: 0, scale: 0.94, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.93, y: 18 }}
      transition={{ duration: dragging ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
      onPointerDown={() => onFocus(win.id)}
      aria-label={win.title}
    >
      <div
        className="win-titlebar"
        onPointerDown={startDrag}
        onDoubleClick={() => onToggleMax(win.id)}
      >
        <div className="win-title-left">
          <DesktopIconArt appId={win.id} size={17} />
          <span className="win-title-text">{win.title}</span>
        </div>

        <div className="win-controls">
          <button
            className="win-ctrl"
            onClick={(e) => { e.stopPropagation(); onMinimize(win.id); }}
            title="Свернуть"
            aria-label="Свернуть"
          >
            ─
          </button>
          <button
            className="win-ctrl"
            onClick={(e) => { e.stopPropagation(); onToggleMax(win.id); }}
            title={win.maximized ? 'Восстановить' : 'Развернуть'}
            aria-label="Развернуть"
          >
            □
          </button>
          <button
            className="win-ctrl close-btn"
            onClick={(e) => { e.stopPropagation(); onClose(win.id); }}
            title="Закрыть"
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="win-body">{children}</div>

      {!win.maximized && !win.shaded && (
        <div
          className="win-resize-handle"
          onPointerDown={startResize}
          title="Изменить размер"
        />
      )}
    </motion.section>
  );
};
