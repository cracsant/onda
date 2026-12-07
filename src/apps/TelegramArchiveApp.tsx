/* ==========================================================================
   TG_Archive_2016.exe — Authentic @spikesms2016 Feed & VK Status Generator
   Real chronological posts straight from Ivan's official Telegram channel
   + «Статусы ВКонтакте» quote generator («Строчки как цитаты, статусы ВКонтакте»).
   ========================================================================== */

import React, { useState } from 'react';
import { audioEngine } from '../audio/AudioEngine';

interface TgPost {
  id: number;
  date: string;
  views: string;
  text: string;
  photo?: string;
  trackSlug?: string;
  badge?: string;
}

const VK_STATUSES = [
  'Время шесть утра, я не хочу спать — sleep mode',
  'Моё лицо размыто, моделька на Сурсе — sleep mode',
  'Здесь чайки рисуют карандашами, аплодисменты перчатками на вокзале — KIDSCRY2DAY',
  'Я меняю кассету, ведь я не раздаю Wi-Fi — dont wake up =(',
  'Прокрутить время стуком пробела — credits song',
  'Мои мысли в чуланах на сидюках — one way ticket',
  'Onda andar вышел и шипы мёртв (Внатуре) — Неон Фараон',
  'Время осеннее, я пьяный на ступеньках у Невы — red weather',
  'Кружусь, пока не упаду. А когда упаду — я буду улыбаться — с888он',
  'Питаюсь музыкой, что делает мне плохо — wata wata',
  'За ледниками кривляются рожи, протяжный крик — дитя кашалота — cachalot',
  'Бесконечный отдых, Orange Box enjoyer — under armour',
  'Я всегда дурацкий, не хочу фотку — suomi mania'
];

const ARCHIVED_POSTS: TgPost[] = [
  { id: 370, date: '08.06.2024', views: '18.3K', text: 'спасибо за кэс ребзя вы прикольные', badge: '1 000 SUBS' },
  { id: 592, date: '16.11.2024', views: '25.5K', text: 'мерзавчик 🔐', photo: './assets/photos/merzavchik.jpg', trackSlug: 'under_armour' },
  { id: 629, date: '13.12.2024', views: '28.0K', text: 'додж неоновый', photo: './assets/photos/dodge_neon_stars.jpg', trackSlug: 'neon_faraon' },
  { id: 768, date: '26.04.2025', views: '42.6K', text: '🇫🇮🇫🇮🇫🇮', photo: './assets/photos/finland_house.jpg', trackSlug: 'rane', badge: 'ОБЛОЖКА RANE' },
  { id: 883, date: '07.11.2025', views: '78.7K', text: 'москва концертинг', photo: './assets/photos/live_moscow.jpg', trackSlug: 'type_london' },
  { id: 894, date: '07.11.2025', views: '101K', text: 'кошка моя Маруська', photo: './assets/photos/cat_maruska.jpg', trackSlug: 'park_music', badge: 'ЗВЕЗДА TYPE_0' },
  { id: 900, date: '26.11.2025', views: '108K', text: '🧤🧤🧤', badge: 'ТИЗЕР ПЕРЧАТОК' },
  { id: 901, date: '29.11.2025', views: '110K', text: 'вы жучки паучки мушки', badge: 'ФАНАТАМ' },
  { id: 909, date: '13.12.2025', views: '130K', text: 'я никуда не пропал по музлу, дописываю сейчас альбом, поэтому так мало актива 👋', photo: './assets/photos/crt_selfie.jpg', trackSlug: 's888on' },
  { id: 917, date: '23.01.2026', views: '152K', text: 'KIDSCRY2DAY 95%' },
  { id: 920, date: '05.02.2026', views: '164K', text: 'альбом готов ❤️ (оригинальный треклист с #7 HOLODNO333)', photo: './assets/photos/kc2d_tracklist_orig.jpg', trackSlug: 'summer333', badge: 'HOLODNO333' },
  { id: 924, date: '12.02.2026', views: '204K', text: 'ONDA ANDAR — KIDSCRY2DAY\nprod. cry4me, dj330, ptrck, 1deep, babyslike', photo: './assets/covers/kidscry2day.jpg', trackSlug: 'sleep_mode', badge: 'РЕЛИЗ' },
  { id: 930, date: '24.03.2026', views: '150K', text: 'спасибо вам большое за ваши поздравления! с днем стихотворения 👼', badge: '23 ГОДА' },
  { id: 933, date: '11.05.2026', views: '146K', text: 'mirèle + onda andar — ночное кафе (prod. onda andar)', photo: './assets/photos/mirele_archway.jpg', trackSlug: 'nochnoe_kafe' },
  { id: 940, date: '26.05.2026', views: '189K', text: 'Настало время сольных концертингов в Москве и в Санкт-Петербурге 🧟\nМосква 25 июня (УРБАН) · СПб 27 июня (КОСМОНАВТ)', photo: './assets/photos/poster_moscow_urban.jpg', badge: 'SOLD OUT' },
  { id: 945, date: '27.05.2026', views: '202K', text: 'КУПИТЬ МЕРЧ (COME H☠ME) → SOLD в тот же день!', photo: './assets/photos/randy_comehome.jpg' },
  { id: 955, date: '26.07.2026', views: '184K', text: 'TRV x KYOTEN · 14/08/2026\nПриезжаем лейблом в Японию, Токио! Ниси-Адзабу, 23:00, 3000¥, с #keyoo, Seimei и Jun Inagawa.', photo: './assets/photos/poster_tokyo_kyoten.jpg', badge: 'TOKYO LIVE' },
  { id: 959, date: '17.09.2026', views: '222K', text: 'one way ticket (prod. corpsse) + клип Полины Евиной на заброшенном заводе', photo: './assets/photos/hero_oneway.jpg', trackSlug: 'one_way_ticket' },
  { id: 963, date: '04.12.2026', views: '40.5K', text: 'wonderland33 · coming soon', photo: './assets/photos/wonderland33_map.jpg', badge: 'НОВЫЙ МИР' }
];

export const TelegramArchiveApp: React.FC = () => {
  const [statusIdx, setStatusIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [reverseOrder, setReverseOrder] = useState(true);

  const feed = reverseOrder ? [...ARCHIVED_POSTS].reverse() : ARCHIVED_POSTS;

  const rollStatus = () => {
    setStatusIdx((i) => (i + 1 + Math.floor(Math.random() * 3)) % VK_STATUSES.length);
    setCopied(false);
    audioEngine.playSfx('click');
  };

  const copyStatus = () => {
    navigator.clipboard?.writeText(VK_STATUSES[statusIdx]).catch(() => {});
    setCopied(true);
    audioEngine.playSfx('click');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#e8eff5', color: '#0f1f2d' }}>
      {/* Retro 2016 Messenger Header */}
      <div style={{
        background: 'linear-gradient(180deg, #2b6591 0%, #1d4a6d 100%)',
        color: '#fff', padding: '9px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="./assets/covers/cachalot.jpg" alt="" style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.6)' }} />
          <div>
            <div style={{ fontWeight: 700, fontSize: 13 }}>ONDA ANDAR (@spikesms2016)</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: '#b9e3ff' }}>65.1K подписчиков · создан 12.03.2022 · архив постов</div>
          </div>
        </div>
        <button className="wa-btn" style={{ fontSize: 10 }} onClick={() => setReverseOrder((v) => !v)}>
          {reverseOrder ? '↓ Сначала новые' : '↑ С 2024 года'}
        </button>
      </div>

      {/* VK 2016 Status Generator Strip */}
      <div style={{
        background: '#ffffff', borderBottom: '1px solid #c6d7e5', padding: '8px 12px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10
      }}>
        <div style={{ minWidth: 0, flex: 1 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9.5, color: '#2b6591', fontWeight: 700, marginRight: 6 }}>
            СТАТУС ВК:
          </span>
          <span style={{ fontSize: 12, fontStyle: 'italic', color: '#1b3145' }}>«{VK_STATUSES[statusIdx]}»</span>
        </div>
        <div style={{ display: 'flex', gap: 5, flexShrink: 0 }}>
          <button className="vista-btn" onClick={rollStatus}>🎲 Ещё</button>
          <button className="vista-btn primary" onClick={copyStatus}>{copied ? '✓ Скопировано' : '📋 Копировать'}</button>
        </div>
      </div>

      {/* Chronological Channel Feed */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 12, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {feed.map((post) => (
          <article
            key={post.id}
            style={{
              background: '#ffffff',
              border: '1px solid #cadbe8',
              borderRadius: 8,
              padding: 11,
              boxShadow: '0 2px 5px rgba(10, 30, 50, 0.05)',
              maxWidth: 640
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6, fontFamily: 'var(--font-mono)', fontSize: 10, color: '#5b768c' }}>
              <span><b style={{ color: '#1d4a6d' }}>ONDA ANDAR</b> · #{post.id}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                {post.badge && (
                  <span style={{ background: '#ffe7ea', color: '#c81d2f', padding: '1px 6px', borderRadius: 3, fontWeight: 700 }}>
                    {post.badge}
                  </span>
                )}
                <span>👁 {post.views}</span>
                <span>{post.date}</span>
              </span>
            </div>

            {post.photo && (
              <img
                src={post.photo}
                alt=""
                style={{ width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: 5, marginBottom: 8, border: '1px solid #d5e3ee' }}
              />
            )}

            <div style={{ fontSize: 13, lineHeight: 1.5, whiteSpace: 'pre-wrap', color: '#10202e' }}>{post.text}</div>

            {post.trackSlug && (
              <button
                className="vista-btn"
                style={{ marginTop: 8, fontSize: 10.5 }}
                onClick={() => audioEngine.loadAndPlay(post.trackSlug!, true)}
              >
                ▶ Послушать связанный трек
              </button>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};
