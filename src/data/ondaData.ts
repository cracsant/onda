/* ==========================================================================
   ONDA OS // 2003 — Verified Dataset (src/data/ondaData.ts)
   Primary sources: @spikesms2016, Wikipedia, The Flow, MusicBrainz,
   Apple Music, Deezer, Kworb Spotify (Dec 2026), onda-andar.ru.
   ========================================================================== */

export interface LyricLine {
  line: string;
  tip?: string;
}

export interface Track {
  slug: string;
  title: string;
  altTitle?: string;
  artist: string;
  album: string;
  albumId: string;
  trackNum: number;
  date: string;
  duration: string;
  streams: string;
  featured?: boolean;
  cover: string;
  audio: string;
  era: 'kidscry2day' | 'singles26' | 'singles25' | 'era2016' | 'collabs' | 'type0';
  prod: string;
  note: string;
  lyrics: LyricLine[];
}

export interface Release {
  id: string;
  title: string;
  type: string;
  date: string;
  era: 'albums' | 'singles26' | 'singles25' | 'era2016' | 'collabs' | 'type0';
  cover: string;
  leadSlug: string;
  streams: string;
  label: string;
  tracks: string[];
}

export interface WallpaperDef {
  id: string;
  name: string;
  sub: string;
  image: string;
  tint: [number, number, number];
  snowColor: number;
  blizzard?: boolean;
}

export interface RecycleItem {
  id: string;
  filename: string;
  origPath: string;
  deletedDate: string;
  size: string;
  icon: 'skull' | 'audio' | 'image' | 'text';
  content: string;
  trackSlug?: string;
}

export const WALLPAPERS: WallpaperDef[] = [
  {
    id: 'kc2d_ice',
    name: 'KIDSCRY2DAY · Замёрзшее озеро',
    sub: 'Сигнальный файер на льду (Фев 2026)',
    image: './assets/photos/flare_ice.jpg',
    tint: [0.14, 0.56, 0.78],
    snowColor: 0xbceeff
  },
  {
    id: 'oneway_factory',
    name: 'One Way Ticket · Завод',
    sub: 'Заброшенный цех, реж. Полина Евина (Сен 2026)',
    image: './assets/photos/hero_oneway.jpg',
    tint: [0.35, 0.42, 0.48],
    snowColor: 0xd9e4ec
  },
  {
    id: 'finland_rane',
    name: 'Suomi Mania · Финляндия 2025',
    sub: 'Тот самый красный домик с обложки RANE',
    image: './assets/photos/finland_house.jpg',
    tint: [0.22, 0.52, 0.44],
    snowColor: 0xe3f6ed
  },
  {
    id: 'tokyo_kyoten',
    name: 'TRV × KYOTEN · Токио 14.08.26',
    sub: 'Ниси-Адзабу · с #keyoo, Seimei и Jun Inagawa',
    image: './assets/photos/poster_tokyo_kyoten.jpg',
    tint: [0.42, 0.35, 0.85],
    snowColor: 0xdcd6ff
  },
  {
    id: 'de_survivor',
    name: 'map de_survivor · Буря CS 1.6',
    sub: 'Арктическая метель · sv_cheats 1',
    image: './assets/covers/kidscry2day.jpg',
    tint: [0.06, 0.46, 0.72],
    snowColor: 0xffffff,
    blizzard: true
  }
];

export const RECYCLE_ITEMS: RecycleItem[] = [
  {
    id: 'shipy_old',
    filename: 'ШИПЫ_2020_2024.old',
    origPath: 'C:\\Users\\Ivan\\SoundCloud\\#2016\\',
    deletedDate: '11.10.2024 06:00',
    size: '20.16 МБ',
    icon: 'skull',
    content: '«Onda andar вышел и шипы мёртв (Внатуре)»\n\nСтарый псевдоним официально отправлен в архив в октябре 2024 года. Наследие: «ОСТОРОЖНО МАТЮКИ» (2021), «EP с приколами» с plucksunset (2022), «Flamberge 333» (2023), «Gravecrash 2003» (2023), DirtyMix «The Crusade» с FORTUNA 812 (2023).',
    trackSlug: 'neon_faraon'
  },
  {
    id: 'holodno333_wav',
    filename: '07_HOLODNO333_final_v2.wav',
    origPath: 'D:\\KIDSCRY2DAY\\Masters\\',
    deletedDate: '12.02.2026 23:41',
    size: '33.3 МБ',
    icon: 'audio',
    content: 'Системное уведомление: файл был переименован перед отгрузкой на стриминги из «HOLODNO333» в «summer333».\n\nДоказательство сохранилось в оригинальном фото треклиста из @spikesms2016 от 5 февраля 2026 года (открой KIDSCRY2DAY.iso и переключи на черновик TG!).',
    trackSlug: 'summer333'
  },
  {
    id: 'face_unblurred',
    filename: 'my_face_unblurred.png',
    origPath: 'C:\\Users\\Ivan\\DCIM\\',
    deletedDate: '10.11.2025 04:19',
    size: '0 КБ',
    icon: 'image',
    content: 'Ошибка 0x2003: доступ запрещён.\n\n«Моё лицо размыто, моделька на Сурсе» (sleep mode)\n«Я всегда дурацкий, не хочу фотку / Я фоткаться не хочу» (suomi mania).',
    trackSlug: 'sleep_mode'
  },
  {
    id: 'wifi_pass',
    filename: 'wifi_password.txt',
    origPath: 'C:\\Users\\Ivan\\Desktop\\',
    deletedDate: '13.02.2026 06:00',
    size: '64 Б',
    icon: 'text',
    content: 'Я меняю кассету, ведь я не раздаю Wi-Fi.\n\nПодсказка: введи на клавиатуре 2016, 333 или 888, либо открой hl2_console.exe клавишей [~].',
    trackSlug: 'dont_wake_up'
  }
];

export const TOP_STREAMS = [
  { slug: 'cachalot', title: 'cachalot', streams: 29086510, daily: 139905, label: '29.1M' },
  { slug: 'type_london', title: 'type london', streams: 23652666, daily: 114287, label: '23.7M' },
  { slug: 'sleep_mode', title: 'sleep mode', streams: 10233368, daily: 48484, label: '10.2M' },
  { slug: 'red_weather', title: 'red weather', streams: 8800209, daily: 30360, label: '8.8M' },
  { slug: 'de_survivor', title: 'de_survivor', streams: 4293267, daily: 22285, label: '4.3M' },
  { slug: 's888on', title: 'с888он', streams: 3169316, daily: 16508, label: '3.2M' },
  { slug: 'mor_th3_stranger', title: 'moR th3 #STranger', streams: 2992584, daily: 12288, label: '3.0M' },
  { slug: 'nochnoe_kafe', title: 'Ночное кафе (feat. Mirèle)', streams: 2932684, daily: 9379, label: '2.9M' },
  { slug: 'one_way_ticket', title: 'one way ticket', streams: 2932516, daily: 40781, label: '2.9M' },
  { slug: 'analog_angels', title: 'Analog Angels', streams: 2897664, daily: 17529, label: '2.9M' }
];

export const TRACKS: Track[] = [
  {
    slug: 'kidscry2day', title: 'KIDSCRY2DAY', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 1, date: '2026-02-13', duration: '2:14', streams: '1.97M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/kidscry2day.mp3', era: 'kidscry2day',
    prod: 'cry4me, dj330, ptrck, 1deep, babyslike',
    note: 'Заглавный трек, задающий сюрреалистичную зимнюю атмосферу Петербурга.',
    lyrics: [
      { line: '[Припев]' },
      { line: 'Здесь чайки рисуют карандашами (Чё?)', tip: 'Эту строчку выделил The Flow как квинтэссенцию абсурдистской поэтики ONDA ANDAR.' },
      { line: 'Аплодисменты перчатками на вокзале', tip: 'Отсылка к холодному петербургскому вокзалу — перчатки без пальцев с черепом вошли в официальный мерч COME H☠ME.' },
      { line: 'Прошу, улыбайся дальше (А-а)' },
      { line: 'Прошу, улыбайся, воздух вдыхай холодно' },
      { line: '' },
      { line: 'Снежинки резвятся на моей голове / Прыгать по сугробам в темноте' },
      { line: 'Ангелы снежные, ангелы снежные...' }
    ]
  },
  {
    slug: 'sleep_mode', title: 'sleep mode', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 2, date: '2026-02-13', duration: '2:52', streams: '10.23M', featured: true,
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/sleep_mode.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Главный вирусный хит с альбома (10.2M+ на Spotify). Бессонница в 6 утра, Source Engine и маяк.',
    lyrics: [
      { line: 'Sunday, wake up / Sunday, wake up, give me a cigarette' },
      { line: '' },
      { line: 'Время шесть утра, я не хочу спать (У, чё? ON-ON—)', tip: '06:00 утра — каноническое время ONDA OS. Введи `6am` в hl2_console.exe!' },
      { line: 'Кружится голова, мама, я звезда (У, ONDA, d-damn)' },
      { line: '' },
      { line: 'Е, ща вишу на шее, наушники-люстра' },
      { line: 'Яркая картинка, содержание — мусор' },
      { line: 'Моё лицо размыто, моделька на Сурсе', tip: 'Отсылка к движку Valve Source Engine (HL2 / Garry’s Mod / CS:S) и заблюренным портретам Ивана.' },
      { line: 'Странный художник, рисую маяк', tip: 'Прямая связка с дизайн-брендом type_0 и синглом «Музыка маяка #2016».' },
      { line: 'Незаметно уйти, дышать так слабо / ON-ONDA ANDAR...' }
    ]
  },
  {
    slug: 'herons', title: 'herons', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 3, date: '2026-02-13', duration: '2:40', streams: '2.18M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/herons.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: '«Самый нежный и ласковый призрак» — кинематографичная, холодная баллада о чуждости.',
    lyrics: [
      { line: "That's fucking sick. Sad guy." },
      { line: 'Они много говорят, их язык мне непонятен' },
      { line: 'Я замерзаю и никого рядом, так хочу улететь' },
      { line: 'Нажать на «restart», забыть своё имя', tip: 'Перекличка со сменой псевдонима с ШИПЫ на ONDA ANDAR в октябре 2024.' },
      { line: 'Тюль на лице, мишень пробита / Самый нежный и ласковый призрак' },
      { line: 'Камера пишет, мотор — снимаем грустное кино. Кто в нём главный...' }
    ]
  },
  {
    slug: 'xs', title: 'XS', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 4, date: '2026-02-13', duration: '2:10', streams: '2.46M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/xs.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Хельсинки, перчатки на морозе, футболка XS и внезапный сэмпл LMFAO в аутро.',
    lyrics: [
      { line: "Never sleep, I'll never die, мои сны — мороз ща" },
      { line: 'На мне футболка XS, камуфляжный низ' },
      { line: 'Ща пью депрессант, беги в моей крови' },
      { line: 'Хельсинки White Star, длинные мосты', tip: 'Финский след после поездки Ивана весной 2025 года.' },
      { line: 'Столовое серебро, пепел по ветру пошёл / Делаю это в перчатках, типа холодно' },
      { line: "(Every day I'm shufflin'...)", tip: 'Ироничный сэмпл из хита LMFAO — Party Rock Anthem (2011).' }
    ]
  },
  {
    slug: 'prop_hunt', title: 'prop hunt', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 5, date: '2026-02-13', duration: '1:39', streams: '0.70M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/prop_hunt.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Концентрат отсылок: Garry’s Mod, Южный Парк, My Winter Car, часы Casio и статусы ВКонтакте.',
    lyrics: [
      { line: 'Горы Колорадо, вокруг всё так странно', tip: 'Южный Парк (Колорадо) — Иван снялся в мерче COME H☠ME рядом с картонным Рэнди Маршем!' },
      { line: 'Шапка с помпоном закрывает брови / Строчки как цитаты, статусы ВКонтакте' },
      { line: 'Casio time limit — провайдер несчастья' },
      { line: 'На камеру проблему решаем, как в Май Винтер Каре (Haista vittu)', tip: 'Финский симулятор My Winter Car (сиквел My Summer Car) и культовое финское ругательство.' },
      { line: 'Южный Парк часами на большом экране' },
      { line: 'Накрыть большой стол, кроем друг друга матюками', tip: 'Коллбэк к альбому эпохи ШИПЫ «ОСТОРОЖНО МАТЮКИ» (2021)!' }
    ]
  },
  {
    slug: 'under_armour', title: 'under armour', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 6, date: '2026-02-13', duration: '1:56', streams: '1.23M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/under_armour.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: '«Orange Box enjoyer» и «мерзавчик на лавке, Irn-Bru в банке».',
    lyrics: [
      { line: 'Большая скорость (А), отпускаю руки (Damn) / Кажется, я спал сутки' },
      { line: 'Бесконечный отдых, Orange Box enjoyer', tip: 'Сборник Valve The Orange Box (2007): Half-Life 2, Portal, Team Fortress 2.' },
      { line: 'Мерзавчик на лавке, Irn-Bru в банке', tip: 'Фото маленькой бутылочки Beluga «мерзавчик 🔐» из @spikesms2016 лежит в DCIM_ARCHIVE!' },
      { line: 'У меня новый флаг, я ухожу с концами / Кружится на орбите театр моих танцев' }
    ]
  },
  {
    slug: 'summer333', title: 'summer333', altTitle: 'HOLODNO333', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 7, date: '2026-02-13', duration: '1:50', streams: '0.72M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/summer333.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Трек-загадка: в черновике из Telegram (05.02.26) назывался HOLODNO333, но на стримингах вышел как summer333!',
    lyrics: [
      { line: '[Архивная справка // Трек #7]' },
      { line: 'В анонсе треклиста @spikesms2016 от 5 февраля 2026 трек #7 назывался HOLODNO333.', tip: 'Переключи 3D CD-привод KIDSCRY2DAY.iso в режим «ЧЕРНОВИК TG», чтобы увидеть оригинальное фото и открыть пасхалку!' },
      { line: 'Число 333 связывает трек с альбомом Flamberge 333 (2023) и тизером wonderland33 (2026).' }
    ]
  },
  {
    slug: 's888on', title: 'с888он', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 8, date: '2026-02-13', duration: '2:06', streams: '3.17M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/s888on.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: '«Сон, три восьмёрки» — один из главных лирических треков пластинки (3.17M+ на Spotify).',
    lyrics: [
      { line: 'Сон, три восьмёрки', tip: 'Набери на клавиатуре `888` прямо на рабочем столе ONDA OS!' },
      { line: 'Ты везёшь меня до дома долго, фонари ослепят' },
      { line: 'Gravecrash, откройте ворота', tip: 'Отсылка к альбому эпохи ШИПЫ «Gravecrash 2003» (2023).' },
      { line: 'Здесь веет дыханием ледников' },
      { line: 'Кружусь, пока не упаду / А когда упаду — я буду улыбаться...' }
    ]
  },
  {
    slug: 'de_survivor', title: 'de_survivor', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 9, date: '2026-02-13', duration: '3:16', streams: '4.29M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/de_survivor.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Посвящён снежной карте de_survivor из Counter-Strike 1.6 (4.29M+ прослушиваний).',
    lyrics: [
      { line: 'А-а-а-алё / А-а-а-алё / А-а-а-алё', tip: 'Введи `map de_survivor` в hl2_console.exe, чтобы запустить арктическую бурю на рабочем столе!' },
      { line: 'Grave trash, зови меня undead / Скитаюсь сквозь стужу...' }
    ]
  },
  {
    slug: 'dont_wake_up', title: 'dont wake up =(', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 10, date: '2026-02-13', duration: '2:22', streams: '1.07M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/dont_wake_up.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Парадные Петербурга, сменная кассета вместо Wi-Fi и антитеза «WaKeUp=)))))» с Gravecrash 2003.',
    lyrics: [
      { line: 'Да, я выхожу на стужу — я сейчас пьяный и злой' },
      { line: 'На ногах новые кроссовки Superstar' },
      { line: 'Я поднимаюсь по лестнице, парадная, bye-bye', tip: 'Петербургское слово «парадная» — и файл wifi_password.txt в Корзине!' },
      { line: 'Я меняю кассету, ведь я не раздаю Wi-Fi' },
      { line: "Gravetrash 2003, now I'm feeling free", tip: 'Отсылка к 2003 году рождения и альбому Gravecrash 2003 (где был трек «WaKeUp=)))))»).' }
    ]
  },
  {
    slug: 'suomi_mania', title: 'suomi mania', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 11, date: '2026-02-13', duration: '1:59', streams: '1.37M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/suomi_mania.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Евродэнс, поездка по Финляндии, потерянный CD-плеер и фирменная нелюбовь к камерам.',
    lyrics: [
      { line: 'Едем долго, мне нечем дышать, опусти окно (-но)' },
      { line: 'Евродэнс, финка, ща плачу в тачке долго', tip: 'Дорога из Петербурга в Финляндию (Suomi) — см. обои Finland 2025!' },
      { line: 'Где мой CD-плеер? Грустная сказка' },
      { line: 'Я всегда дурацкий, не хочу фотку / Я фоткаться не хочу (Damn)' },
      { line: 'Suomi mania, I get it (Damn)...' }
    ]
  },
  {
    slug: 'online_pirate_station_xd', title: 'online pirate station XD', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 12, date: '2026-02-13', duration: '2:01', streams: '0.70M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/online_pirate_station_xd.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Отсылка к петербургскому drum&bass-фестивалю «Пиратская Станция» и ночным проспектам.',
    lyrics: [
      { line: 'Ща стою за пультом, ты мозолишь мне глаза', tip: 'Культовый петербургский d&b-рейв «Пиратская Станция» с фирменным пиратским черепом.' },
      { line: 'Прогулка по проспектам: мигалка, сирена' },
      { line: 'Я так быстро моргаю, я на границе сна / Тела хотят танцевать...' }
    ]
  },
  {
    slug: 'wata_wata', title: 'wata wata', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 13, date: '2026-02-13', duration: '2:13', streams: '1.25M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/wata_wata.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Посвящён реальному моряку, который снимал TikTok-видео с корабля под треки ONDA ANDAR!',
    lyrics: [
      { line: 'Fortunately, your daughter was unharmed. KIDSCRY2DAY' },
      { line: 'Нас тянет на дно с бархатным парусом' },
      { line: 'Не услышит никто, как смеётся матрос', tip: 'Подтверждено The Flow: вдохновлено реальным моряком, снимавшим тиктоки под треки Ивана.' },
      { line: 'В каюте холодно, жжение в руках / Здесь связи нет, не напишу никак' },
      { line: 'Питаюсь музыкой, что делает мне плохо / Тяни меня на дно...' }
    ]
  },
  {
    slug: 'credits_song', title: 'credits song', artist: 'ONDA ANDAR', album: 'KIDSCRY2DAY', albumId: 'kidscry2day',
    trackNum: 14, date: '2026-02-13', duration: '2:17', streams: '2.32M',
    cover: './assets/covers/kidscry2day.jpg', audio: './assets/audio/credits_song.mp3', era: 'kidscry2day',
    prod: 'KIDSCRY2DAY / TRV',
    note: 'Финальные титры альбома-игры (2.32M+ на Spotify, +24K/день). Респект «потемкин окраин» и стук пробела.',
    lyrics: [
      { line: 'Злая шутка, время ушло — и после меня ничего не осталось' },
      { line: 'Немного переживаю, ща в ушах потемкин', tip: 'Респект коллеге по TRV «потемкин окраин» — в июне 2026 у них вышел официальный фит!' },
      { line: 'Прокрутить время стуком пробела', tip: 'Пробел [SPACE] ставит музыку на паузу, а кнопка SLOWED+REVERB в Winamp перематывает реальность!' },
      { line: 'Музыка — тоска, пусть моменты будут фоном / Рвётся спасательный круг' },
      { line: 'Смеюсь как лиса, они хотят меня / Сверкают пятки, до метро не добежал...' }
    ]
  },
  {
    slug: 'one_way_ticket', title: 'one way ticket', artist: 'ONDA ANDAR', album: 'one way ticket', albumId: 'one_way_ticket',
    trackNum: 1, date: '2026-09-18', duration: '2:20', streams: '2.93M', featured: true,
    cover: './assets/covers/one_way_ticket.jpg', audio: './assets/audio/one_way_ticket.mp3', era: 'singles26',
    prod: 'corpsse',
    note: 'Главный осенний релиз (+40.8K/день). Клип сняла Полина Евина на заброшенном заводе.',
    lyrics: [
      { line: 'Пропадаю часто / Что у меня на уме? Никто не знает' },
      { line: 'Fuck shit, пугает каждый жест / Знай, меня уже нет' },
      { line: 'Пока дышу, целуй меня' },
      { line: 'Мои мысли в чуланах на сидюках', tip: 'Открой папку «На сидюках» или 3D CD-привод на рабочем столе!' },
      { line: 'Готов падать — круизная высота / Тот день, когда мы не встретимся никогда...' }
    ]
  },
  {
    slug: 'badger', title: 'badger', artist: 'ONDA ANDAR', album: 'one way ticket', albumId: 'one_way_ticket',
    trackNum: 2, date: '2026-09-18', duration: '3:13', streams: '1.07M',
    cover: './assets/covers/one_way_ticket.jpg', audio: './assets/audio/badger.mp3', era: 'singles26',
    prod: 'corpsse',
    note: 'Мрачный второй трек с макси-сингла «one way ticket» (1.07M+ на Spotify).',
    lyrics: [
      { line: 'Я знаю твоей крови вкус, вот и я' },
      { line: 'Ломай мои запястья рук, сломай меня, дорогая' },
      { line: 'Теряюсь, когда прикасаюсь к паре твоих губ / Я не могу уснуть...' }
    ]
  },
  {
    slug: 'green_lights', title: 'green lights', artist: 'ONDA ANDAR', album: 'one way ticket', albumId: 'one_way_ticket',
    trackNum: 3, date: '2026-09-18', duration: '1:56', streams: '0.79M',
    cover: './assets/covers/one_way_ticket.jpg', audio: './assets/audio/green_lights.mp3', era: 'singles26',
    prod: 'corpsse',
    note: 'Финальный трек макси-сингла «one way ticket» — атмосферное электронное послевкусие.',
    lyrics: [{ line: '[Макси-сингл one way ticket · 18.09.2026 · prod. corpsse]' }]
  },
  {
    slug: 'nochnoe_kafe', title: 'Ночное кафе', artist: 'Mirèle & ONDA ANDAR', album: 'Ночное кафе', albumId: 'nochnoe_kafe',
    trackNum: 1, date: '2026-05-22', duration: '2:29', streams: '2.93M',
    cover: './assets/covers/nochnoe_kafe.jpg', audio: './assets/audio/nochnoe_kafe.mp3', era: 'collabs',
    prod: 'onda andar',
    note: 'Дуэт с Mirèle. Бит написал сам Иван, клип в дождливом ночном кафе снял Никита Вильчинский.',
    lyrics: [
      { line: 'Выглядишь иначе, танцы, ночное кафе' },
      { line: 'Время печалит, нам не светит дальний свет / Дождь, целуй моё лицо' },
      { line: 'Ты не поймёшь, но, кажется, меня украли', tip: 'Вынесено The Flow в заголовок новости о премьере клипа.' },
      { line: 'Музыка в ушах на меня влияет...' }
    ]
  },
  {
    slug: 'nezhno_nebrezhno', title: 'Нежно&небрежно', artist: 'мс улыбочка & ONDA ANDAR', album: 'FEEL CONCRETE', albumId: 'feel_concrete',
    trackNum: 3, date: '2026-10-09', duration: '2:18', streams: '—',
    cover: './assets/covers/feel_concrete.jpg', audio: './assets/audio/nezhno_nebrezhno.mp3', era: 'collabs',
    prod: 'FEEL CONCRETE',
    note: 'Атмосферный гостевой куплет на альбоме трип-хоп / альт-поп артистки мс улыбочка.',
    lyrics: [{ line: '[Альбом мс улыбочка — FEEL CONCRETE · 09.10.2026]' }]
  },
  {
    slug: 'v_zerkale_stout_kto_to_s_moim_lutsom_feat_onda_and', title: 'в зеркале стоuт кто-то с моим лuцом', artist: 'потемкин окраин (feat. ONDA ANDAR)', album: 'в зеркале стоuт кто-то с моим лuцом', albumId: 'v_zerkale',
    trackNum: 1, date: '2026-06-12', duration: '2:01', streams: '—',
    cover: './assets/covers/v_zerkale_stout_kto_to_s_moim_lutsom_feat_onda_and.jpg', audio: './assets/audio/v_zerkale_stout_kto_to_s_moim_lutsom_feat_onda_and.mp3', era: 'collabs',
    prod: 'TRV',
    note: 'Совместный сингл резидентов TRV, предвосхищённый строчкой «ща в ушах потемкин» в credits song.',
    lyrics: [{ line: '[потемкин окраин feat. ONDA ANDAR · TRV · 12.06.2026]' }]
  },
  {
    slug: 'cachalot', title: 'cachalot', artist: 'ONDA ANDAR', album: 'cachalot', albumId: 'cachalot',
    trackNum: 1, date: '2025-05-07', duration: '2:00', streams: '29.09M', featured: true,
    cover: './assets/covers/cachalot.jpg', audio: './assets/audio/cachalot.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: '#1 хит ONDA ANDAR: 29.09M+ прослушиваний на Spotify (~140K/день). Попробуй включить фильтр CACHALOT DEEP в Winamp!',
    lyrics: [
      { line: "Эй, чё это ваще такое? / Fuck y'all till i die / ONDA ANDAR, ха" },
      { line: 'Ты не про всех, как и я тоже / Услышь, как шумит моя кожа' },
      { line: 'За ледниками кривляются рожи / Протяжный крик, дитя кашалота', tip: 'В плеере MyNokia_Winamp есть специальный подводный фильтр CACHALOT DEEP!' },
      { line: 'У меня есть путь — плохая дорога / Падаю так многоэтажно' },
      { line: 'В моей пустоте слышен твой голос...' }
    ]
  },
  {
    slug: 'type_london', title: 'type london', artist: 'ONDA ANDAR', album: 'type london', albumId: 'type_london',
    trackNum: 1, date: '2025-10-03', duration: '1:43', streams: '23.65M', featured: true,
    cover: './assets/covers/type_london.jpg', audio: './assets/audio/type_london.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'Второй крупнейший хит в каталоге: 23.65M+ прослушиваний на Spotify (+114K в день).',
    lyrics: [
      { line: 'Знаешь, мы ща типа в Лондоне / Целуй меня на футболке' },
      { line: 'Я курю сиги под тёплым дождём / Грязные кроссы, хожу в них так долго' },
      { line: 'Смирно, фант в руке, волны ласкают, уже иду к такси домой' },
      { line: 'Мёртвые лица на обочине, грустно в ритме большого города...' }
    ]
  },
  {
    slug: 'red_weather', title: 'red weather', artist: 'ONDA ANDAR', album: 'red weather', albumId: 'red_weather',
    trackNum: 1, date: '2025-10-17', duration: '1:44', streams: '8.80M',
    cover: './assets/covers/red_weather.jpg', audio: './assets/audio/red_weather.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'Осенний Петербург у Невы, запах дыма, эмбиент и 8.8M+ прослушиваний на Spotify.',
    lyrics: [
      { line: 'Пф, пахнет дымом, играет эмбиент' },
      { line: 'Время осеннее, я пьяный на ступеньках у Невы', tip: 'Гранитные набережные Невы в Санкт-Петербурге.' },
      { line: 'А цели всё те же: быть чёрным на белом / До встречи, наверное… осознанные сны' }
    ]
  },
  {
    slug: 'analog_angels', title: 'Analog Angels', artist: 'ONDA ANDAR', album: 'Analog Angels', albumId: 'analog_angels',
    trackNum: 1, date: '2025-08-22', duration: '2:01', streams: '2.90M',
    cover: './assets/covers/analog_angels.jpg', audio: './assets/audio/analog_angels.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'Кнопочный телефон с черепом в темноте на обложке, почти 3M стримов.',
    lyrics: [
      { line: 'Фонари летят мимо меня / Кричу, но меня никто не слышит' },
      { line: 'Куда ведут следы ангела? / Обволакивай мой мозг, пока я не сойду с ума' },
      { line: 'Маниакальный эпизод в фильме про мою жизнь...' }
    ]
  },
  {
    slug: 'mor_th3_stranger', title: 'moR th3 #STranger', artist: 'Keyoo & ONDA ANDAR', album: 'moR th3 #STranger', albumId: 'mor_th3_stranger',
    trackNum: 1, date: '2025-06-11', duration: '3:19', streams: '2.99M',
    cover: './assets/covers/mor_th3_stranger.jpg', audio: './assets/audio/mor_th3_stranger.mp3', era: 'collabs',
    prod: 'TRV',
    note: 'Дуэт с резидентом TRV Keyoo (~3M прослушиваний). Летом 2026 они вместе выступили в Токио!',
    lyrics: [{ line: '[Keyoo & ONDA ANDAR · TRV · 2.99M Spotify]' }]
  },
  {
    slug: '330', title: '330', artist: 'ONDA ANDAR & Keyoo', album: '330', albumId: '330',
    trackNum: 1, date: '2025-11-07', duration: '2:07', streams: '1.27M',
    cover: './assets/covers/330.jpg', audio: './assets/audio/330.mp3', era: 'collabs',
    prod: 'dj330 / TRV',
    note: 'Второй хит с Keyoo (1.27M+). На обложке — 3 вылепленных черепка прямо на клавиатуре ноутбука.',
    lyrics: [{ line: '[ONDA ANDAR & Keyoo · prod. dj330 · 1.27M Spotify]' }]
  },
  {
    slug: 'rane', title: 'RANE', artist: 'ONDA ANDAR', album: 'RANE', albumId: 'rane',
    trackNum: 1, date: '2025-07-17', duration: '2:47', streams: '0.65M',
    cover: './assets/covers/rane.jpg', audio: './assets/audio/rane.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'За оранжевым черепом на обложке спрятан реальный финский домик из поста 🇫🇮🇫🇮🇫🇮 в Telegram!',
    lyrics: [{ line: '[Обложка сделана из фото поездки в Финляндию 26.04.2025 — включи обои «Suomi Mania»!]' }]
  },
  {
    slug: 'a_milli', title: 'a milli', artist: 'ONDA ANDAR', album: 'a milli', albumId: 'a_milli',
    trackNum: 1, date: '2025-06-27', duration: '1:40', streams: '1.00M',
    cover: './assets/covers/a_milli.jpg', audio: './assets/audio/a_milli.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'Переосмысление легендарного бангер-названия в перегруженном пост-саундклауд стиле (1M+ стримов).',
    lyrics: [{ line: '[Сингл · 27.06.2025 · 1.00M Spotify]' }]
  },
  {
    slug: 'linux_champion', title: 'linux champion', artist: 'ONDA ANDAR', album: 'linux champion', albumId: 'linux_champion',
    trackNum: 1, date: '2025-05-03', duration: '2:20', streams: '0.68M',
    cover: './assets/covers/linux_champion.jpg', audio: './assets/audio/linux_champion.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'Мокрый асфальт, войстег MiamiSquad и пятно белой краски в форме черепа.',
    lyrics: [
      { line: 'Запах — мокрый асфальт / Погружаюсь в печаль, прошу только не тай' },
      { line: "miamisquad, fuck y'all 'till i die" },
      { line: 'Сделать хотя бы шаг — мы рождены летать, завязаны глаза...' }
    ]
  },
  {
    slug: 'natsedi_mne_feat_onda_andar', title: 'нацеди мне (feat. ONDA ANDAR)', artist: 'feat. ONDA ANDAR', album: 'нацеди мне', albumId: 'natsedi_mne',
    trackNum: 1, date: '2025-04-18', duration: '1:42', streams: '—',
    cover: './assets/covers/natsedi_mne_feat_onda_andar.jpg', audio: './assets/audio/natsedi_mne_feat_onda_andar.mp3', era: 'collabs',
    prod: '#2016',
    note: 'Весенний андеграунд-фит 2025 года с рисованной скетч-обложкой.',
    lyrics: [{ line: '[Гостевой куплет · 18.04.2025]' }]
  },
  {
    slug: 'warzone_2016', title: 'warzone #2016', artist: 'ONDA ANDAR', album: 'warzone #2016', albumId: 'warzone_2016',
    trackNum: 1, date: '2025-04-10', duration: '1:20', streams: '1.95M',
    cover: './assets/covers/warzone_2016.jpg', audio: './assets/audio/warzone_2016.mp3', era: 'era2016',
    prod: 'ONDA ANDAR',
    note: '80-секундный сгусток адреналина серии #2016 (почти 2M на Spotify).',
    lyrics: [{ line: '[Серия #2016 · 10.04.2025 · 1.95M Spotify]' }]
  },
  {
    slug: 'mynokia_tool_1', title: 'MyNokia Tool 1', artist: 'ONDA ANDAR', album: 'MyNokia Tool 1', albumId: 'mynokia_tool_1',
    trackNum: 1, date: '2025-03-07', duration: '2:24', streams: '0.94M',
    cover: './assets/covers/mynokia_tool_1.jpg', audio: './assets/audio/mynokia_tool_1.mp3', era: 'singles25',
    prod: 'ONDA ANDAR',
    note: 'Назван в честь старой утилиты прошивки Nokia эпохи Symbian. Попробуй фильтр NOKIA 3310 в плеере!',
    lyrics: [
      { line: "MiamiSquad, fuck y'all till I die / 2-0-1-6" },
      { line: 'Мои сны пугают — миниатюрная война / Почему холодно так?' },
      { line: 'Гудки идут так долго, ха, не дозвониться никогда...' }
    ]
  },
  {
    slug: 'stay_bottom_2016', title: 'stay_bottom #2016', artist: 'ONDA ANDAR', album: 'stay_bottom #2016', albumId: 'stay_bottom_2016',
    trackNum: 1, date: '2025-02-28', duration: '1:53', streams: '2.19M',
    cover: './assets/covers/stay_bottom_2016.jpg', audio: './assets/audio/stay_bottom_2016.mp3', era: 'era2016',
    prod: 'ONDA ANDAR',
    note: 'Хит серии #2016 с обложкой штормового причала (2.19M+ на Spotify).',
    lyrics: [{ line: '[Серия #2016 · 28.02.2025 · 2.19M Spotify]' }]
  },
  {
    slug: 'muzyka_mayaka_2016', title: 'Музыка маяка #2016', artist: 'ONDA ANDAR', album: 'Музыка маяка #2016', albumId: 'muzyka_mayaka_2016',
    trackNum: 1, date: '2025-02-21', duration: '1:56', streams: '0.74M',
    cover: './assets/covers/muzyka_mayaka_2016.jpg', audio: './assets/audio/muzyka_mayaka_2016.mp3', era: 'era2016',
    prod: 'ONDA ANDAR',
    note: 'Гипнотическая мантра #2016 — образ маяка вернётся через год в «sleep mode».',
    lyrics: [
      { line: 'Два-ноль-один-шесть / Я не могу так / Музыка маяка' },
      { line: 'Ангел, найди меня / Кто-то зовёт меня / Я не хочу спать...' }
    ]
  },
  {
    slug: 'neon_faraon', title: 'Неон Фараон', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 1, date: '2024-11-08', duration: '1:47', streams: '0.60M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/neon_faraon.mp3', era: 'era2016',
    prod: 'ONDA ANDAR',
    note: 'Исторический трек-перерождение: «Onda andar вышел и шипы мёртв (Внатуре)»!',
    lyrics: [
      { line: 'Подо мной ща неон. За нами летят фараоны ща, неон' },
      { line: "Miami squad, fuck y'all till I die 2-0-1-6" },
      { line: 'Onda andar вышел и шипы мёртв (Внатуре)', tip: '8 ноября 2024 — официальная фиксация смерти ШИПЫ и рождения ONDA ANDAR. Загляни в Корзину на рабочем столе!' },
      { line: 'Нашу жопу возит теперь додж, бро' }
    ]
  },
  {
    slug: 'nizko', title: 'Низко', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 2, date: '2024-11-08', duration: '1:21', streams: '0.45M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/nizko.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Переходный 81-секундный трек с дебютного стриминг-альбома pharaohseason.',
    lyrics: [{ line: '[pharaohseason · #2 · 08.11.2024]' }]
  },
  {
    slug: 'amen_98', title: 'Amen 98', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 3, date: '2024-11-08', duration: '2:02', streams: '0.87M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/amen_98.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Ломаный амен-брейк в духе джангла 1998 года (867K+ на Spotify).',
    lyrics: [{ line: '[pharaohseason · #3 · Amen break 1998]' }]
  },
  {
    slug: 'wings', title: 'Wings', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 4, date: '2024-11-08', duration: '1:42', streams: '0.52M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/wings.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Воздушный центральный трек pharaohseason.',
    lyrics: [{ line: '[pharaohseason · #4]' }]
  },
  {
    slug: 'prividenie_krash_test', title: 'Привидение краш тест', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 5, date: '2024-11-08', duration: '1:35', streams: '0.48M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/prividenie_krash_test.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Призрачная индустриальная эстетика pharaohseason.',
    lyrics: [{ line: '[pharaohseason · #5]' }]
  },
  {
    slug: 'sekret_firmy', title: 'Секрет фирмы', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 6, date: '2024-11-08', duration: '1:29', streams: '0.42M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/sekret_firmy.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Лаконичный 89-секундный трек авторского сведения.',
    lyrics: [{ line: '[pharaohseason · #6]' }]
  },
  {
    slug: 'coraline', title: 'Coraline', artist: 'ONDA ANDAR', album: 'pharaohseason', albumId: 'pharaohseason',
    trackNum: 7, date: '2024-11-08', duration: '1:48', streams: '1.02M',
    cover: './assets/covers/pharaohseason.jpg', audio: './assets/audio/coraline.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Главный миллионник pharaohseason (1.02M+ Spotify). Отсылка к «Коралине в Стране Кошмаров».',
    lyrics: [{ line: '[pharaohseason · Финал · 1.02M Spotify]' }]
  },
  {
    slug: 'one_star_2016', title: 'One Star #2016', artist: 'ONDA ANDAR', album: 'One Star #2016', albumId: 'one_star_2016',
    trackNum: 1, date: '2024-10-25', duration: '1:36', streams: '0.62M',
    cover: './assets/covers/one_star_2016.jpg', audio: './assets/audio/one_star_2016.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Зомби-флагоносец Plants vs. Zombies с красным флагом-черепом — будущий символ всех сольников 2026!',
    lyrics: [{ line: '[Второй сингл под именем ONDA ANDAR · 25.10.2024]' }]
  },
  {
    slug: 'internet_chelovek_2016', title: 'Интернет человек #2016', artist: 'ONDA ANDAR', album: 'Интернет человек #2016', albumId: 'internet_chelovek_2016',
    trackNum: 1, date: '2024-10-11', duration: '2:22', streams: '1.28M',
    cover: './assets/covers/internet_chelovek_2016.jpg', audio: './assets/audio/internet_chelovek_2016.mp3', era: 'era2016',
    prod: 'ONDA ANDAR', note: 'Самый первый официальный стриминг-сингл под именем ONDA ANDAR (11 октября 2024, 1.28M+).',
    lyrics: [{ line: '[Дебютный сингл ONDA ANDAR · 11.10.2024]' }]
  },
  {
    slug: 'park_music', title: 'park music =)))))', artist: 'type_0 (ONDA ANDAR)', album: '30 min autumn gameplay', albumId: 'autumn_gameplay',
    trackNum: 2, date: '2026-11-06', duration: '2:15', streams: 'type_0',
    cover: './assets/covers/30_min_autumn_gameplay.jpg', audio: './assets/audio/park_music.mp3', era: 'type0',
    prod: 'type_0 / Иван Матвейкин',
    note: 'Уютный хит альтер-эго type_0! На правой половине обложки сидит его кошка Маруська в жёлтых листьях!',
    lyrics: [
      { line: 'Её духи так сладко пахнут зимой / Жду долго на морозе, следы на лбу от шапки' },
      { line: 'И ты как музыка, что так часто в ушах / Ла-ла-ла, ла-ла-ла...' },
      { line: 'Взгляды неловкие, деревья голые / Они бесстыжие, такие рыжие...' }
    ]
  },
  {
    slug: 'michael_s_kindergarten_cool_af', title: "Michael's kindergarten (cool af)", artist: 'type_0 (ONDA ANDAR)', album: '30 min autumn gameplay', albumId: 'autumn_gameplay',
    trackNum: 1, date: '2026-11-06', duration: '1:32', streams: 'type_0',
    cover: './assets/covers/30_min_autumn_gameplay.jpg', audio: './assets/audio/michael_s_kindergarten_cool_af.mp3', era: 'type0',
    prod: 'type_0 / Иван Матвейкин', note: 'Открывающий трек макси-сингла type_0 «30 min autumn gameplay» (06.11.2026).',
    lyrics: [{ line: '[Секретный сайд-проект type_0 · 06.11.2026]' }]
  },
  {
    slug: 'scam_p', title: 'scam;p', artist: 'type_0 (ONDA ANDAR)', album: 'scam;p', albumId: 'scam_p',
    trackNum: 1, date: '2026-11-27', duration: '1:45', streams: 'type_0',
    cover: './assets/covers/scam_p.jpg', audio: './assets/audio/scam_p.mp3', era: 'type0',
    prod: 'type_0 / Иван Матвейкин', note: 'Свежайший релиз альтер-эго type_0 (27.11.2026) перед анонсом wonderland33.',
    lyrics: [{ line: '[type_0 · 27.11.2026]' }]
  }
];

export const TRACK_MAP: Record<string, Track> = Object.fromEntries(TRACKS.map((t) => [t.slug, t]));

export const RELEASES: Release[] = [
  { id: 'kidscry2day', title: 'KIDSCRY2DAY', type: 'АЛЬБОМ · 14 ТРЕКОВ', date: '2026-02-13', era: 'albums', cover: './assets/covers/kidscry2day.jpg', leadSlug: 'sleep_mode', streams: '35M+ суммарно', label: 'TRV', tracks: ['kidscry2day','sleep_mode','herons','xs','prop_hunt','under_armour','summer333','s888on','de_survivor','dont_wake_up','suomi_mania','online_pirate_station_xd','wata_wata','credits_song'] },
  { id: 'one_way_ticket', title: 'one way ticket', type: 'МАКСИ-СИНГЛ · 3 ТРЕКА', date: '2026-09-18', era: 'singles26', cover: './assets/covers/one_way_ticket.jpg', leadSlug: 'one_way_ticket', streams: '4.8M', label: 'TRV · corpsse', tracks: ['one_way_ticket','badger','green_lights'] },
  { id: 'scam_p', title: 'scam;p', type: 'TYPE_0 · СИНГЛ', date: '2026-11-27', era: 'type0', cover: './assets/covers/scam_p.jpg', leadSlug: 'scam_p', streams: 'type_0', label: 'type_0', tracks: ['scam_p'] },
  { id: 'autumn_gameplay', title: '30 min autumn gameplay', type: 'TYPE_0 · МАКСИ-СИНГЛ', date: '2026-11-06', era: 'type0', cover: './assets/covers/30_min_autumn_gameplay.jpg', leadSlug: 'park_music', streams: 'type_0', label: 'type_0 (feat. Маруська)', tracks: ['michael_s_kindergarten_cool_af','park_music'] },
  { id: 'feel_concrete', title: 'Нежно&небрежно', type: 'ФИТ · МС УЛЫБОЧКА', date: '2026-10-09', era: 'collabs', cover: './assets/covers/feel_concrete.jpg', leadSlug: 'nezhno_nebrezhno', streams: 'FEEL CONCRETE', label: 'мс улыбочка', tracks: ['nezhno_nebrezhno'] },
  { id: 'v_zerkale', title: 'в зеркале стоuт кто-то...', type: 'ФИТ · ПОТЕМКИН ОКРАИН', date: '2026-06-12', era: 'collabs', cover: './assets/covers/v_zerkale_stout_kto_to_s_moim_lutsom_feat_onda_and.jpg', leadSlug: 'v_zerkale_stout_kto_to_s_moim_lutsom_feat_onda_and', streams: 'TRV', label: 'потемкин окраин', tracks: ['v_zerkale_stout_kto_to_s_moim_lutsom_feat_onda_and'] },
  { id: 'nochnoe_kafe', title: 'Ночное кафе', type: 'ФИТ · MIRÈLE', date: '2026-05-22', era: 'collabs', cover: './assets/covers/nochnoe_kafe.jpg', leadSlug: 'nochnoe_kafe', streams: '2.93M', label: 'prod. onda andar', tracks: ['nochnoe_kafe'] },
  { id: '330', title: '330', type: 'ФИТ · KEYOO', date: '2025-11-07', era: 'collabs', cover: './assets/covers/330.jpg', leadSlug: '330', streams: '1.27M', label: 'TRV', tracks: ['330'] },
  { id: 'red_weather', title: 'red weather', type: 'СИНГЛ', date: '2025-10-17', era: 'singles25', cover: './assets/covers/red_weather.jpg', leadSlug: 'red_weather', streams: '8.80M', label: 'ONDA ANDAR', tracks: ['red_weather'] },
  { id: 'type_london', title: 'type london', type: 'СИНГЛ', date: '2025-10-03', era: 'singles25', cover: './assets/covers/type_london.jpg', leadSlug: 'type_london', streams: '23.65M', label: 'ONDA ANDAR', tracks: ['type_london'] },
  { id: 'mor_th3_stranger', title: 'moR th3 #STranger', type: 'ФИТ · KEYOO', date: '2025-10-01', era: 'collabs', cover: './assets/covers/mor_th3_stranger.jpg', leadSlug: 'mor_th3_stranger', streams: '2.99M', label: 'Keyoo & ONDA', tracks: ['mor_th3_stranger'] },
  { id: 'analog_angels', title: 'Analog Angels', type: 'СИНГЛ', date: '2025-08-22', era: 'singles25', cover: './assets/covers/analog_angels.jpg', leadSlug: 'analog_angels', streams: '2.90M', label: 'ONDA ANDAR', tracks: ['analog_angels'] },
  { id: 'rane', title: 'RANE', type: 'СИНГЛ', date: '2025-07-17', era: 'singles25', cover: './assets/covers/rane.jpg', leadSlug: 'rane', streams: '0.65M', label: 'Финский домик', tracks: ['rane'] },
  { id: 'a_milli', title: 'a milli', type: 'СИНГЛ', date: '2025-06-27', era: 'singles25', cover: './assets/covers/a_milli.jpg', leadSlug: 'a_milli', streams: '1.00M', label: 'ONDA ANDAR', tracks: ['a_milli'] },
  { id: 'cachalot', title: 'cachalot', type: 'СИНГЛ · #1 ХИТ', date: '2025-05-07', era: 'singles25', cover: './assets/covers/cachalot.jpg', leadSlug: 'cachalot', streams: '29.09M', label: 'ONDA ANDAR', tracks: ['cachalot'] },
  { id: 'linux_champion', title: 'linux champion', type: 'СИНГЛ', date: '2025-05-03', era: 'singles25', cover: './assets/covers/linux_champion.jpg', leadSlug: 'linux_champion', streams: '0.68M', label: 'MiamiSquad', tracks: ['linux_champion'] },
  { id: 'natsedi_mne', title: 'нацеди мне', type: 'ФИТ', date: '2025-04-18', era: 'collabs', cover: './assets/covers/natsedi_mne_feat_onda_andar.jpg', leadSlug: 'natsedi_mne_feat_onda_andar', streams: 'feat.', label: '#2016', tracks: ['natsedi_mne_feat_onda_andar'] },
  { id: 'warzone_2016', title: 'warzone #2016', type: 'СИНГЛ · #2016', date: '2025-04-10', era: 'era2016', cover: './assets/covers/warzone_2016.jpg', leadSlug: 'warzone_2016', streams: '1.95M', label: '#2016', tracks: ['warzone_2016'] },
  { id: 'mynokia_tool_1', title: 'MyNokia Tool 1', type: 'СИНГЛ', date: '2025-03-07', era: 'singles25', cover: './assets/covers/mynokia_tool_1.jpg', leadSlug: 'mynokia_tool_1', streams: '0.94M', label: 'MiamiSquad', tracks: ['mynokia_tool_1'] },
  { id: 'stay_bottom_2016', title: 'stay_bottom #2016', type: 'СИНГЛ · #2016', date: '2025-02-28', era: 'era2016', cover: './assets/covers/stay_bottom_2016.jpg', leadSlug: 'stay_bottom_2016', streams: '2.19M', label: '#2016', tracks: ['stay_bottom_2016'] },
  { id: 'muzyka_mayaka_2016', title: 'Музыка маяка #2016', type: 'СИНГЛ · #2016', date: '2025-02-21', era: 'era2016', cover: './assets/covers/muzyka_mayaka_2016.jpg', leadSlug: 'muzyka_mayaka_2016', streams: '0.74M', label: '#2016', tracks: ['muzyka_mayaka_2016'] },
  { id: 'pharaohseason', title: 'pharaohseason', type: 'АЛЬБОМ · 7 ТРЕКОВ', date: '2024-11-08', era: 'albums', cover: './assets/covers/pharaohseason.jpg', leadSlug: 'neon_faraon', streams: '4.4M+ суммарно', label: 'Дебют ONDA', tracks: ['neon_faraon','nizko','amen_98','wings','prividenie_krash_test','sekret_firmy','coraline'] },
  { id: 'one_star_2016', title: 'One Star #2016', type: 'СИНГЛ · #2016', date: '2024-10-25', era: 'era2016', cover: './assets/covers/one_star_2016.jpg', leadSlug: 'one_star_2016', streams: '0.62M', label: 'PvZ Зомби', tracks: ['one_star_2016'] },
  { id: 'internet_chelovek_2016', title: 'Интернет человек #2016', type: 'СИНГЛ · ДЕБЮТ', date: '2024-10-11', era: 'era2016', cover: './assets/covers/internet_chelovek_2016.jpg', leadSlug: 'internet_chelovek_2016', streams: '1.28M', label: '#2016', tracks: ['internet_chelovek_2016'] }
];

export const SHIPY_VAULT = [
  { year: '2021', title: 'ОСТОРОЖНО МАТЮКИ', format: 'Альбом (ШИПЫ)', detail: 'Декабрь 2021. «Зомбаки В Костюме Смокинг 33», «Manhunt Party», «Cannibal Патрик». Эхом вернулся в prop hunt (2026).' },
  { year: '2022', title: 'EP с приколами (с plucksunset)', format: 'Совместный EP · 3 трека', detail: '1. МОЗГ BRAIN DAMAGE · 2. OPTIMA ТОПИ HARDPLAY · 3. FUNNY MONKEYS COMPILATION.' },
  { year: '2023', title: 'Flamberge 333', format: 'Альбом (ШИПЫ)', detail: 'Андерграунд-пластинка, закрепившая мистический код 333 (позже summer333 / 330 / wonderland33).' },
  { year: '2023', title: 'Gravecrash 2003', format: 'Альбом · 12 треков', detail: 'Empire of the sadness, GAMECRASH, WaKeUp=))))), Castle Mirror (feat. finalbossfight), Sever111, Tekken 6 PSP, WrmsRMGDN.' },
  { year: '2023', title: 'The Crusade (с FORTUNA 812)', format: 'SoundCloud DirtyMix EP', detail: 'Декабрь 2023. Эксклюзивный совместный микс с FORTUNA 812 на SoundCloud.' },
  { year: '2023–25', title: '#2016 & type_0 Андерграунд', format: 'Синглы & Макси', detail: 'FlowerTouch;)RabbitHoleCasino, 🌲M@GIchesKIY LeS🌲, ThePolePositionClub, Gravity gun test drive #2016, GhostRunner #2016, «Фикус.» (type_0).' }
];

export const TIMELINE = [
  { year: '2003', tag: 'SPB ORIGIN', title: '24 марта — рождение в Санкт-Петербурге', text: 'Рождается Иван Матвейкин. Год 2003 врастёт в Gravecrash 2003 и @onda_andar2003, а Нева, парадные и зима станут главными декорациями песен.', photo: './assets/photos/crt_selfie.jpg', trackSlug: 'red_weather' },
  { year: '2020–23', tag: 'ШИПЫ // #2016', title: 'SoundCloud, Miami Squad и эра ШИПЫ', text: 'С 2020 выходят «ОСТОРОЖНО МАТЮКИ», «Flamberge 333», «Gravecrash 2003» и DirtyMix «The Crusade» с FORTUNA 812. 12 марта 2022 открыт @spikesms2016.', photo: './assets/photos/blurred_adidas.jpg', trackSlug: 'internet_chelovek_2016' },
  { year: 'ОКТ 2024', tag: 'REBIRTH', title: '«Onda andar вышел и шипы мёртв»', text: 'Перезапуск под шведским именем ONDA ANDAR («злые духи»). Выходят «Интернет человек #2016», «One Star #2016» и альбом «pharaohseason» (8 ноя).', photo: './assets/photos/dodge_neon_stars.jpg', trackSlug: 'neon_faraon' },
  { year: '2025', tag: 'VIRAL 70M+', title: 'Финляндия, cachalot (29M) и type london (23M)', text: 'Поездка в Финляндию (дом с фото идёт на обложку RANE), мегахиты «cachalot», «type london» и «red weather». Канал вырастает с 1K до десятков тысяч.', photo: './assets/photos/finland_house.jpg', trackSlug: 'cachalot' },
  { year: 'ФЕВ 2026', tag: 'KIDSCRY2DAY', title: 'Статус «зимнего принца» на лейбле TRV', text: '13 февраля выходит 14-трековый альбом KIDSCRY2DAY (prod. cry4me, dj330, ptrck, 1deep, babyslike). Победа «Фрешмен месяца» на РЗТ, «sleep mode» — 10.2M+.', photo: './assets/photos/flare_ice.jpg', trackSlug: 'sleep_mode' },
  { year: 'ЛЕТО 2026', tag: 'SOLO & TOKYO', title: 'Mirèle, УРБАН ×2, Космонавт, Токио, COME H☠ME', text: 'Клип «Ночное кафе» (реж. Н. Вильчинский), солд-аут мерча COME H☠ME за день, аншлаговые сольники в Москве и СПб, и 14 августа — TRV × KYOTEN в Токио с Jun Inagawa!', photo: './assets/photos/live_moscow.jpg', trackSlug: 'nochnoe_kafe' },
  { year: 'ОСЕНЬ 26', tag: 'WONDERLAND33', title: 'one way ticket, type_0 и карта wonderland33', text: 'Сентябрь: макси-сингл «one way ticket» (prod. corpsse) и клип Полины Евиной. Ноябрь: релизы type_0 с Маруськой на обложке. 4 декабря: рисованная карта wonderland33.', photo: './assets/photos/hero_oneway.jpg', trackSlug: 'one_way_ticket' }
];

export const LORE_CHAPTERS = [
  { num: '01', tag: 'SUOMI & SWEDEN', title: '«Злые духи» и финский домик с обложки RANE', photo: './assets/photos/finland_house.jpg', trackSlug: 'suomi_mania', quote: '«Евродэнс, финка... как в Май Винтер Каре (Haista vittu)»', body: 'Onda andar — по-шведски «злые духи». В апреле 2025 Иван ездил в Финляндию (🇫🇮🇫🇮🇫🇮) — красный деревянный дом с его фото стал обложкой сингла «RANE», а в «prop hunt» появилась отсылка к финскому автосимулятору My Winter Car.' },
  { num: '02', tag: 'VALVE / SOURCE', title: '«Orange Box enjoyer» и модельки на Сурсе', photo: './assets/photos/blurred_adidas.jpg', trackSlug: 'de_survivor', quote: '«Моё лицо размыто, моделька на Сурсе»', body: 'de_survivor — арктическая карта CS 1.6, prop hunt — режим Garry’s Mod, Gravity gun test drive #2016 — Half-Life 2, Tekken 6 PSP и WrmsRMGDN — на Gravecrash 2003, а KIDSCRY2DAY закрывается треком credits song.' },
  { num: '03', tag: 'TIKTOK LORE', title: 'Настоящий моряк из «wata wata»', photo: './assets/covers/stay_bottom_2016.jpg', trackSlug: 'wata_wata', quote: '«Не услышит никто, как смеётся матрос / В каюте холодно»', body: 'По данным The Flow, трек «wata wata» посвящён реальному моряку-фанату, который снимал тиктоки из рейсов под музыку ONDA ANDAR.' },
  { num: '04', tag: 'КОШКА МАРУСЬКА', title: 'Звезда обложки type_0 «30 min autumn gameplay»', photo: './assets/photos/cat_maruska.jpg', trackSlug: 'park_music', quote: '«кошка моя Маруська» — @spikesms2016, 07.11.2025', body: 'Чёрно-белая кошка Ивана, впервые показанная фанатам в ноябре 2025, спустя год попала на правую половину обложки макси-сингла его светлого сайд-проекта type_0.' },
  { num: '05', tag: 'PVZ & 2000s', title: 'Зомби-флагоносец, Рэнди Марш и «жучки-паучки»', photo: './assets/photos/randy_comehome.jpg', trackSlug: 'one_star_2016', quote: '«Привет! Мы дропнули мерч на сайт. С уважением, зомби»', body: 'Зомби из Plants vs. Zombies с «One Star #2016» перекочевал на DVD-афиши сольников с лого Vista + TRV, на промо COME H☠ME Иван снялся с Рэнди Маршем, а фанатов назвал «вы жучки паучки мушки».' },
  { num: '06', tag: 'АРТЕФАКТЫ', title: 'Сидюки, MyNokia, «мерзавчик» и Dodge Neon', photo: './assets/photos/merzavchik.jpg', trackSlug: 'mynokia_tool_1', quote: '«Мои мысли в чуланах на сидюках... Мерзавчик на лавке»', body: 'Симбиан-утилита MyNokia Tool, кнопочный Samsung, мини-бутылочка Beluga «мерзавчик 🔐» из ноябрьского поста 2024 и «додж неоновый» на замёрзшем капоте.' }
];

export const WONDERLAND_STOPS = [
  { id: '7stars', x: 24, y: 31, label: '7 stars', ru: 'Семь знамён', desc: 'Скопление флагов на северо-западе карты — перекличка с «One Star #2016» и 7 треками pharaohseason.' },
  { id: 'noone', x: 41, y: 50, label: 'no one', ru: 'Развилка «Никто»', desc: 'Дорожный указатель посреди белой пустоты — выбор пути в Страну чудес.' },
  { id: 'tinwoodman', x: 60, y: 36, label: 'tin woodman', ru: 'Замок Железного Дровосека', desc: 'Остроконечный замок из «Волшебника страны Оз» — герой, ищущий сердце.' },
  { id: 'bluetrashbag', x: 82, y: 18, label: 'blue trash bag', ru: 'Шатёр «Синий мешок»', desc: 'Одинокий шатёр с флажком — фирменный абсурдный контраст сказки и быта.' },
  { id: 'thunderbird', x: 14, y: 76, label: 'thunderbird', ru: 'Кукольный театр Thunderbird', desc: 'Ярмарочная ширма с двумя куклами — привет «театру моих танцев» и Coraline.' },
  { id: 'toyrobot', x: 39, y: 73, label: 'toy robot', ru: 'Обломки игрушечного робота', desc: 'Сломанная конструкция у тропы — отголосок Gravecrash 2003 и индустриальных руин.' },
  { id: 'comehome', x: 73, y: 84, label: 'come home', ru: 'Финал: Открытая дверь домой', desc: 'Единственная тёплая комната с торшером и креслом — прямая связка с мерчем COME H☠ME!' }
];

export const CONCERTS = [
  { date: '25.06.2026', city: 'МОСКВА', venue: 'Клуб «УРБАН»', status: 'SOLD OUT', poster: './assets/photos/poster_moscow_urban.jpg', detail: 'Первый сольник в Москве. Афиша в стиле PC DVD-ROM Plants vs. Zombies с иконкой TRV Vista.' },
  { date: '27.06.2026', city: 'САНКТ-ПЕТЕРБУРГ', venue: 'Клуб «КОСМОНАВТ»', status: 'HOME SHOW', poster: './assets/photos/poster_spb_kosmonavt.jpg', detail: 'Домашний сольник на 15-летии «Космонавта» со специальными гостями.' },
  { date: '21.07.2026', city: 'МОСКВА · ДЕНЬ 2', venue: 'Клуб «УРБАН»', status: 'ДОП. ДАТА', poster: './assets/photos/poster_moscow_day2.jpg', detail: 'Второй сольник в Москве, добавленный после мгновенного солд-аута.' },
  { date: '14.08.2026', city: 'ТОКИО, ЯПОНИЯ', venue: 'TRV × KYOTEN (Nishi-Azabu)', status: 'SECRET RAVE', poster: './assets/photos/poster_tokyo_kyoten.jpg', detail: 'Ночной шоукейс в Токио (двери 23:00, 3000¥, адрес в DM): ONDA ANDAR, #keyoo, Seimei (TREKKIE TRAX), Jun Inagawa.' }
];

export const PHOTOS = [
  { id: 'IMG_0001.JPG', src: './assets/photos/hero_oneway.jpg', cat: 'clips', date: '2026-09-21', title: 'Заброшенный завод · One Way Ticket', caption: 'Кадр из клипа Полины Евиной на заглавный трек макси-сингла.', trackSlug: 'one_way_ticket' },
  { id: 'IMG_0002.JPG', src: './assets/photos/crt_selfie.jpg', cat: 'portraits', date: '2025-12-13', title: 'CRT-селфи в процессе KIDSCRY2DAY', caption: '«Я никуда не пропал по музлу, дописываю сейчас альбом» — @spikesms2016.' },
  { id: 'IMG_0003.JPG', src: './assets/photos/flare_ice.jpg', cat: 'portraits', date: '2026-02-22', title: 'Сигнальный файер на замёрзшем озере', caption: 'Закадровый снимок со съёмок зимней фотосессии KIDSCRY2DAY.' },
  { id: 'IMG_0004.JPG', src: './assets/photos/randy_comehome.jpg', cat: 'portraits', date: '2026-05-25', title: 'Иван × Рэнди Марш (COME H☠ME)', caption: 'В худи FTP и футболке COME H☠ME рядом с героем «Южного Парка».' },
  { id: 'IMG_0005.JPG', src: './assets/photos/live_moscow.jpg', cat: 'portraits', date: '2025-11-07', title: '«москва концертинг»', caption: 'Живой сет в Москве в ноябре 2025 под стробоскопами.' },
  { id: 'IMG_0006.JPG', src: './assets/photos/mirele_kafe_flash.jpg', cat: 'clips', date: '2026-05-22', title: 'Mirèle & ONDA ANDAR · Ночное кафе', caption: 'Промо-кадр клипа Никиты Вильчинского (бит написал Иван).', trackSlug: 'nochnoe_kafe' },
  { id: 'IMG_0007.JPG', src: './assets/photos/mirele_archway.jpg', cat: 'clips', date: '2026-05-11', title: 'Арка · «mirèle + onda andar»', caption: 'Первое совместное фото в канале за 11 дней до релиза.', trackSlug: 'nochnoe_kafe' },
  { id: 'IMG_0008.JPG', src: './assets/photos/oneway_closeup.jpg', cat: 'clips', date: '2026-09-18', title: 'Крупный план · One Way Ticket', caption: 'Превью премьеры клипа на YouTube.', trackSlug: 'one_way_ticket' },
  { id: 'MARUSKA.JPG', src: './assets/photos/cat_maruska.jpg', cat: 'artifacts', date: '2025-11-07', title: 'Кошка Маруська 🐾', caption: '«кошка моя Маруська» — чёрно-белая звезда обложки type_0 «30 min autumn gameplay»!', easterEgg: 'maruska' },
  { id: 'SUOMI_01.JPG', src: './assets/photos/finland_house.jpg', cat: 'artifacts', date: '2025-04-26', title: '🇫🇮 Финский дом с обложки RANE', caption: 'Снято в Финляндии в апреле 2025 — спустя 3 месяца легло на обложку сингла RANE.', trackSlug: 'rane' },
  { id: 'SUOMI_02.JPG', src: './assets/photos/finland_magnet.jpg', cat: 'artifacts', date: '2025-04-26', title: 'Финский магнитик с кошкой', caption: '«Kissa ja hänen pikkunaisensa asuvat täällä» — сувенир из поездки 🇫🇮.' },
  { id: 'SOURCE_01.JPG', src: './assets/photos/blurred_adidas.jpg', cat: 'portraits', date: '2025-11-10', title: '«Моё лицо размыто, моделька на Сурсе»', caption: 'Фирменный размытый портрет в шапке Adidas.' },
  { id: 'CROSS_01.JPG', src: './assets/photos/cross_tattoo.jpg', cat: 'portraits', date: '2025-08-10', title: 'Серебряный крест и татуировки', caption: 'Детали визуального стиля Ивана.' },
  { id: 'KC2D_DRAFT.JPG', src: './assets/photos/kc2d_tracklist_orig.jpg', cat: 'artifacts', date: '2026-02-05', title: 'Черновик KIDSCRY2DAY (HOLODNO333)', caption: 'Трек #7 здесь ещё называется HOLODNO333 вместо итогового summer333.' },
  { id: 'MERZAV.JPG', src: './assets/photos/merzavchik.jpg', cat: 'artifacts', date: '2024-11-16', title: '«мерзавчик 🔐»', caption: 'Материализовался в строчке «Мерзавчик на лавке, Irn-Bru в банке» (under armour).' },
  { id: 'DODGE_01.JPG', src: './assets/photos/dodge_neon_stars.jpg', cat: 'artifacts', date: '2024-12-13', title: '«додж неоновый»', caption: 'Звёзды на инее капота — привет «Неон Фараону».' },
  { id: 'SAMSUNG.JPG', src: './assets/photos/old_samsung.jpg', cat: 'artifacts', date: '2026-02-27', title: 'Кнопочный Samsung', caption: 'Аналоговый фетиш нулевых в духе MyNokia Tool 1 и Analog Angels.' },
  { id: 'NY_2026.JPG', src: './assets/photos/santa_kc2d.jpg', cat: 'artifacts', date: '2025-12-31', title: 'Открытка KIDSCRY2DAY!', caption: 'Новогоднее поздравление Ивана 31 декабря 2025.' },
  { id: 'URBAN_01.JPG', src: './assets/photos/poster_moscow_urban.jpg', cat: 'posters', date: '2026-05-26', title: 'Афиша: Москва · УРБАН (25.06.26)', caption: 'PC DVD-ROM обложка с зомби-флагоносцем и Vista-логотипом TRV.' },
  { id: 'SPB_01.JPG', src: './assets/photos/poster_spb_kosmonavt.jpg', cat: 'posters', date: '2026-05-26', title: 'Афиша: СПб · КОСМОНАВТ (27.06.26)', caption: 'Домашний сольник в Петербурге.' },
  { id: 'TOKYO_01.JPG', src: './assets/photos/poster_tokyo_kyoten.jpg', cat: 'posters', date: '2026-07-26', title: 'Афиша: Токио · TRV × KYOTEN', caption: '14 августа 2026, Ниси-Адзабу, лайнап с #keyoo, Seimei и Jun Inagawa.' },
  { id: 'MERCH_TEE.JPG', src: './assets/photos/merch_comehome_tee.jpg', cat: 'posters', date: '2026-05-27', title: 'Мерч: Футболка COME H☠ME (3690 ₽)', caption: 'Шелкография от type_0, стикер в комплекте — SOLD OUT в день дропа.' },
  { id: 'MERCH_GLV.JPG', src: './assets/photos/merch_gloves_worn.jpg', cat: 'posters', date: '2026-05-27', title: 'Мерч: Перчатки с черепом (1980 ₽)', caption: 'Тизерились 🧤🧤🧤 ещё в ноябре 2025 — SOLD OUT.' },
  { id: 'PVZ_NOTE.JPG', src: './assets/photos/pvz_merch_note.jpg', cat: 'posters', date: '2026-08-19', title: 'Записка зомби о мерче', caption: '«Привет! Мы дропнули мерч на сайт. С уважением, зомби».', easterEgg: 'pvz' }
];

export const EASTER_EGGS = [
  { id: 'console', code: '01', title: 'Source Engine Консоль', hint: 'Открой Консоль [~] на рабочем столе или нажми клавишу [~].' },
  { id: 'holodno333', code: '02', title: 'Загадка #7: HOLODNO333', hint: 'В 3D-приводе KIDSCRY2DAY.iso переключи диск в режим «Черновик TG».' },
  { id: 'dsp_reverb', code: '03', title: 'Аналоговый DSP: Slowed + Reverb', hint: 'В MyNokia_Winamp.exe включи живой REVERB, SLOWED (0.82×) или фильтр CACHALOT DEEP.' },
  { id: 'recycle_bin', code: '04', title: 'Корзина: «ШИПЫ мёртв»', hint: 'Загляни в Корзину в правом нижнем углу и открой ШИПЫ_2020_2024.old.' },
  { id: 'maruska', code: '05', title: 'Кошка Маруська 🐾', hint: 'Найди файл MARUSKA.JPG в Фотоархиве (или позови её в консоли: `maruska`).' },
  { id: 'wonderland', code: '06', title: 'Тропа wonderland33', hint: 'Открой wonderland33.map и пройди все 7 локаций до двери «come home».' },
  { id: 'pvz', code: '07', title: 'Записка от Зомби', hint: 'Открой Зомби.txt на рабочем столе (или введи `pvz` в консоли).' },
  { id: 'secretcode', code: '08', title: 'Числовой код #2016 / 333 / 888', hint: 'Просто набери на клавиатуре `2016`, `333` или `888` прямо на рабочем столе.' },
  { id: 'type_0_artist', code: '09', title: 'Странный художник (type_0)', hint: 'Собери и скачай собственную обложку в редакторе type_0_Studio.exe.' },
  { id: 'frost_wipe', code: '10', title: '«Стекло запотевает» (wata wata)', hint: 'Включи режим ❄ ИНЕЙ в трее (или через Пуск) и протри заиндевевшее стекло курсором.' }
];

/** Adaptive WebGL atmosphere lighting tint matched to each track's sonic world */
export function getTrackMoodTint(slug: string): [number, number, number] {
  if (['red_weather', 'badger', 'warzone_2016', 'neon_faraon'].includes(slug)) {
    return [0.74, 0.16, 0.24]; // Crimson autumn Neva / red flare
  }
  if (['cachalot', 'wata_wata', 'stay_bottom_2016', 'muzyka_mayaka_2016'].includes(slug)) {
    return [0.07, 0.42, 0.62]; // Deep ocean abyssal teal
  }
  if (['nochnoe_kafe', 'analog_angels', 'mor_th3_stranger', 'coraline'].includes(slug)) {
    return [0.38, 0.24, 0.78]; // Rainy neon violet-blue limbo
  }
  if (['park_music', 'michael_s_kindergarten_cool_af', 'scam_p', 'rane'].includes(slug)) {
    return [0.68, 0.46, 0.22]; // Warm type_0 autumn amber
  }
  if (['one_star_2016', 'linux_champion', 'mynokia_tool_1'].includes(slug)) {
    return [0.16, 0.64, 0.26]; // Acid green #2016 / Nokia phosphor
  }
  return [0.14, 0.56, 0.78]; // Default KIDSCRY2DAY arctic ice cyan
}
