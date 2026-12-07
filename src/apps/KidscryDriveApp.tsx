/* ==========================================================================
   KIDSCRY2DAY.iso — Upgraded 3D Optical CD-R Drive (D:) with Drag & Drop!
   Supports mounting ANY release dragged from «На сидюках» onto the 3D CD,
   plus KIDSCRY2DAY's signature HOLODNO333 Telegram Draft toggle.
   ========================================================================== */

import React, { useState } from 'react';
import { Disc3DViewer } from '../components/Disc3DViewer';
import { audioEngine, AudioStateSnapshot } from '../audio/AudioEngine';
import { RELEASES, Release, TRACK_MAP } from '../data/ondaData';

interface Props {
  audioState: AudioStateSnapshot;
  mountedRelease: Release;
  onMountRelease: (rel: Release) => void;
  onUnlockEgg: (id: string, msg?: string) => void;
  onOpenWinamp: () => void;
}

export const KidscryDriveApp: React.FC<Props> = ({
  audioState,
  mountedRelease,
  onMountRelease,
  onUnlockEgg,
  onOpenWinamp
}) => {
  const [draftMode, setDraftMode] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const isKC2D = mountedRelease.id === 'kidscry2day';
  const discTracks = mountedRelease.tracks.map((s) => TRACK_MAP[s]).filter(Boolean);

  const activeCover = isKC2D && draftMode
    ? './assets/photos/kc2d_tracklist_orig.jpg'
    : mountedRelease.cover;

  const switchDraft = (isDraft: boolean) => {
    setDraftMode(isDraft);
    audioEngine.playSfx('cd');
    if (isDraft) {
      onUnlockEgg('holodno333', 'Архивист KC2D: раскрыта загадка трека #7 — в Telegram-анонсе 05.02.26 он назывался HOLODNO333!');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const relId = e.dataTransfer.getData('text/onda-release');
    const rel = RELEASES.find((r) => r.id === relId);
    if (rel) {
      setDraftMode(false);
      onMountRelease(rel);
      audioEngine.playSfx('cd');
      audioEngine.loadAndPlay(rel.leadSlug, true);
    }
  };

  return (
    <div
      style={{
        display: 'flex', flexDirection: 'column', height: '100%',
        outline: dragOver ? '2px dashed #4cd4ff' : 'none', outlineOffset: -4
      }}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragOver(false);
      }}
      onDrop={handleDrop}
    >
      <div className="explorer-toolbar">
        <div className="address-bar">
          💿 Дисковод CD-R (D:) ▸ {mountedRelease.title}.iso {isKC2D && draftMode ? '▸ [TG DRAFT 05.02.26]' : `▸ [${mountedRelease.date}]`}
        </div>
        {!isKC2D && (
          <button
            className="wa-btn"
            onClick={() => {
              const kc = RELEASES.find((r) => r.id === 'kidscry2day')!;
              onMountRelease(kc);
              audioEngine.playSfx('cd');
            }}
          >
            ⏏ Вернуть KC2D
          </button>
        )}
      </div>

      <div className="app-split-cd" style={{ flex: 1, minHeight: 0 }}>
        {/* Left 3D CD-R Stage */}
        <div style={{
          borderRight: '1px solid rgba(154,224,255,0.18)',
          background: dragOver
            ? 'radial-gradient(circle at 50% 42%, rgba(76, 212, 255, 0.36), rgba(5, 11, 18, 0.96) 72%)'
            : 'radial-gradient(circle at 50% 42%, rgba(44, 158, 212, 0.2), rgba(5, 11, 18, 0.96) 72%)',
          padding: 12,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          overflowY: 'auto'
        }}>
          <div>
            <div style={{ height: 230, position: 'relative' }}>
              <Disc3DViewer
                coverUrl={activeCover}
                isPlaying={audioState.isPlaying}
                speedMode={audioState.speedMode}
              />
              <div style={{
                position: 'absolute', bottom: 4, left: 0, right: 0, textAlign: 'center',
                fontFamily: 'var(--font-mono)', fontSize: 9.5, color: dragOver ? '#38ff14' : 'var(--ink-muted)', pointerEvents: 'none'
              }}>
                {dragOver ? '💿 ОТПУСТИ, ЧТОБЫ ВСТАВИТЬ CD-R!' : '↻ КРУТИ 3D ДИСК · ИЛИ ПЕРЕТАЩИ РЕЛИЗ СЮДА'}
              </div>
            </div>

            {isKC2D ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 5, marginTop: 8 }}>
                <button className={`wa-btn ${!draftMode ? 'primary' : ''}`} onClick={() => switchDraft(false)}>
                  РЕЛИЗ: summer333
                </button>
                <button className={`wa-btn ${draftMode ? 'primary' : ''}`} onClick={() => switchDraft(true)}>
                  ЧЕРНОВИК: HOLODNO
                </button>
              </div>
            ) : (
              <button
                className="wa-btn primary"
                style={{ width: '100%', marginTop: 8 }}
                onClick={() => audioEngine.loadAndPlay(mountedRelease.leadSlug, true)}
              >
                ▶ ЗАПУСТИТЬ ДИСК «{mountedRelease.title}»
              </button>
            )}
          </div>

          <div style={{
            marginTop: 10, padding: 10, borderRadius: 4,
            background: 'rgba(4, 10, 16, 0.72)', border: '1px solid rgba(154,224,255,0.18)',
            fontSize: 11.5, lineHeight: 1.5, color: 'var(--ink-muted)'
          }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontVariantNumeric: 'lining-nums', fontSize: 22, fontWeight: 700, color: '#fff', lineHeight: 1.05, marginBottom: 4 }}>
              {mountedRelease.title}
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--cyan)', marginBottom: 6 }}>
              {mountedRelease.date} · {mountedRelease.type} · {mountedRelease.streams}
            </div>
            {isKC2D ? (
              draftMode ? (
                <span style={{ color: '#ff8a94' }}>
                  <strong>НАЙДЕНО ОТЛИЧИЕ!</strong> В посте @spikesms2016 от 05.02.26 трек #7 назывался <strong>HOLODNO333</strong> — перед релизом Иван переименовал его в <strong>summer333</strong>.
                </span>
              ) : (
                <span>
                  Продюсеры: <strong style={{ color: '#e6f5ff' }}>cry4me, dj330, ptrck, 1deep, babyslike</strong>. Победа «Фрешмен месяца» на РЗТ.
                </span>
              )
            ) : (
              <span>
                Диск смонтирован в привод D:. Перетащи любой другой релиз из папки «На сидюках», чтобы сменить болванку.
              </span>
            )}
          </div>
        </div>

        {/* Right Track Ledger */}
        <div style={{ overflowY: 'auto', padding: '8px 10px' }}>
          {discTracks.map((t, i) => {
            const active = audioState.currentSlug === t.slug;
            const titleShow = isKC2D && draftMode && t.slug === 'summer333' ? 'HOLODNO333' : t.title;
            return (
              <div
                key={t.slug}
                className={`row-item ${active ? 'playing' : ''}`}
                onClick={() => { audioEngine.loadAndPlay(t.slug, true); audioEngine.playSfx('click'); }}
              >
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: active ? 'var(--cyan)' : 'var(--ink-dim)' }}>
                  {active && audioState.isPlaying ? '▶' : String(i + 1).padStart(2, '0')}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span>{titleShow}</span>
                    {isKC2D && t.slug === 'summer333' && (
                      <span className="pill-tag red">
                        {draftMode ? 'СТРИМИНГ: summer333' : 'ЧЕРНОВИК: HOLODNO333'}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--ink-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {t.note}
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--cyan)' }}>{t.streams}</span>
                <button
                  className="wa-btn"
                  style={{ padding: '3px 7px', fontSize: 10 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    audioEngine.loadAndPlay(t.slug, false);
                    onOpenWinamp();
                  }}
                >
                  {t.duration}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
