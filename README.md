# ONDA OS // 2003 — TRV Edition

Интерактивная фанатская операционная система и цифровой архив творчества **ONDA ANDAR** (Иван Матвейкин · экс-**ШИПЫ** · **type_0** · **TRV**), выполненная в эстетике **Windows Vista Aero Glass × Symbian Nokia × Source Engine**.

Весь медиа-контент полностью локальный — **0 внешних CDN-зависимостей**: 46 MP3-сэмплов, 24 обложки, 30 верифицированных архивных фото/афиш, 3 фирменных PNG-символа и 57 локальных кириллических шрифтов `.woff2` хранятся в репозитории и упаковываются прямо в Docker-образ.

---

## Запуск через Docker / Docker Compose (рекомендуется)

### Пример `docker-compose.yml` (из готового образа GHCR)

Создайте файл `docker-compose.yml` (без клонирования репозитория):

```yaml
services:
  onda-os:
    image: ghcr.io/cracsant/onda:latest
    container_name: onda-os-2003
    ports:
      - "${ONDA_PORT:-8080}:80"
    restart: unless-stopped
    healthcheck:
      test: ["CMD-SHELL", "wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1"]
      interval: 30s
      timeout: 3s
      retries: 3
      start_period: 5s
```

Затем запустите контейнер:

```bash
docker compose up -d
```

После запуска проект откроется на **http://localhost:8080** (порт можно сменить через `ONDA_PORT=3000 docker compose up -d`).

Или одной командой без `docker-compose.yml`:

```bash
docker run -d --name onda-os-2003 -p 8080:80 --restart unless-stopped ghcr.io/cracsant/onda:latest
```

### Локальная сборка Docker-образа из исходников

В репозитории уже лежит [docker-compose.yml](./docker-compose.yml) с секцией `build`:

```bash
docker compose up -d --build
```

Образ собирается в два этапа (`node:22-alpine` → `nginx:1.27-alpine`), поддерживает мультиархитектурность (`linux/amd64`, `linux/arm64`), раздаёт сжатую gzip-статику с долгим кэшированием `/assets/` и встроенным healthcheck на `/healthz`.

---

## Локальный запуск (Node.js)

```bash
./start.sh
```
Или напрямую через npm:
```bash
npm ci
npm start        # локальный dev-сервер http://127.0.0.1:5173
npm run build    # строгая проверка TypeScript (tsc -b) + production-сборка в dist/
npm run preview  # предпросмотр production-сборки dist/
```

---

## Архитектура и ключевые технологии

- **Frontend:** Vite 6 · React 19 · TypeScript 5.7 (strict) · Framer Motion
- **3D & WebGL (`Three.js`):**
  - `src/components/WebGLWallpaper.tsx` — живой GLSL-шейдер (ледяная рефракция, параллакс от мыши, рябь от баса, 3D-снег/метель `map de_survivor`, CRT-сканлайны, **адаптивное освещение под настроение играющего трека** и CSS-фоллбэк при отключённом WebGL).
  - `src/components/Disc3DViewer.tsx` — интерактивный 3D CD-R диск с голографическим переливом, вращением от реальной скорости плеера и Drag & Drop сменой обложки.
  - `src/components/Screensaver3D.tsx` — полноэкранный 3D WebGL-скринсейвер «06:00 AURORA» с лентами Vista Aurora и 3D-черепами, реагирующими на бас.
- **Звук в реальном времени (`Web Audio API`):**
  - `src/audio/AudioEngine.ts` — реальный `AnalyserNode` (60fps FFT-спектроанализатор и осциллограф), процедурный **Glacial Hall Reverb** (`ConvolverNode`), аналоговый питч-шифт **`0.82× SLOWED`** / **`1.18× SPEED UP`**, фильтры **`NOKIA 3310`** (1450 Гц bandpass) и **`CACHALOT DEEP`** (420 Гц lowpass) + синтезированные UI-звуки.
- **Интерактивные слои:**
  - `src/components/FrostGlassOverlay.tsx` — запотевшее ледяное стекло (*«wata wata»*), которое физически протирается курсором мыши.
  - `src/components/CreditsFinale.tsx` — кинематографичные финальные титры под трек `credits song`.
  - `src/components/DesktopIconArt.tsx` — авторский набор векторных иконок рабочего стола в стиле Windows Vista 2007.

---

## 11 приложений внутри ONDA OS

1. **`MyNokia_Winamp.exe`** — 46 локальных MP3, 3 переключаемых скина (*Glacial Aero / Nokia S60 / Blood #2016*), компактный режим полоски *Windowshade*, живой DSP-рэк, поиск и тексты с кликабельными разборами.
2. **`KIDSCRY2DAY.iso`** — 3D CD-привод (`D:`) с переключением на оригинальный черновик из Telegram (**`#7 HOLODNO333`** вместо `summer333`) и поддержкой **Drag & Drop** любых релизов из проводника.
3. **`На сидюках`** — светлый серебристо-ледяной Проводник Vista со всеми 24 официальными релизами, нижней панелью деталей, Drag & Drop на 3D-привод и подземным архивом **ШИПЫ (2021–2024)**.
4. **`Досье 2003`** — биография, верифицированный Топ-10 Spotify (122.18M по Kworb), хронология 2003–2026 и Кодекс лора.
5. **`Фотоархив`** — 24 подлинных фото из `@spikesms2016`, афиши сольников 2026 (УРБАН, Космонавт, Токио `TRV × KYOTEN`) и мерч `COME H☠ME`.
6. **`wonderland33.map`** — интерактивная карта из 7 локаций (тизер от 4 декабря 2026).
7. **`type_0_Studio.exe`** — генератор обложек 800×800 PNG (архивные фоны или загрузка своего фото, штампы черепов, блюр лица «Моделька на Сурсе», фильтры KC2D / Xerox / CRT, экспорт в PNG).
8. **`TG_Archive_2016.exe`** — ретро-лента реальных постов из `@spikesms2016` (2024–2026) + генератор «Статусов ВКонтакте».
9. **`Консоль [~]`** — терминал Source Engine / Linux Champion с историей команд (`↑` / `↓`).
10. **`Корзина`** и **`Зомби.txt`** — «удалённые» файлы (`ШИПЫ_2020_2024.old`, `07_HOLODNO333_final_v2.wav`, `wifi_password.txt`) и записка Plants vs. Zombies о мерче.
11. **`Кодекс пасхалок (0/10)`** — трекер 10 секретов ONDA OS и запуск финальных титров.

---

## Горячие клавиши и команды консоли

- `Space` — пауза / воспроизведение (*«прокрутить время стуком пробела»*)
- `[` / `]` — предыдущий / следующий трек
- `[~]` (`ё`) — открыть консоль `hl2_console.exe`
- `2016` / `333` / `888` — набрать на клавиатуре в любом месте рабочего стола
- `Esc` — закрыть меню, скринсейвер, титры или режим 06:00 Sleep Mode
- **ПКМ по рабочему столу** — контекстное меню смены 3D-обоев, инея, скринсейвера и DSP
- **Команды `hl2_console.exe`:** `help`, `ls`, `whoami`, `play <трек>`, `map de_survivor`, `dsp slowed`, `dsp nokia`, `dsp deep`, `dsp clean`, `crt`, `frost`, `screensaver`, `credits`, `6am`, `type_0`, `suomi`, `maruska`, `pvz`, `wonderland33`, `clear`, `reboot`

---

## Структура репозитория

```text
onda/
├── Dockerfile                  # Multi-stage сборка (node:22-alpine -> nginx:1.27-alpine)
├── docker-compose.yml          # Готовый compose для GHCR или локальной сборки
├── nginx.conf                  # Gzip, кэш /assets/, SPA-роутинг, /healthz
├── .github/workflows/docker.yml# CI (tsc + build) & автопубликация multi-arch образа в GHCR
├── start.sh                    # Быстрый локальный запуск через Node.js
├── public/assets/              # 100% локальные ассеты (audio, covers, photos, gfx, fonts)
├── research/                   # RESEARCH_DOSSIER.md + первоисточники исследования
└── src/
    ├── audio/AudioEngine.ts    # Web Audio API DSP (Reverb, Slowed, Nokia, Cachalot, FFT)
    ├── apps/                   # 11 интерактивных приложений рабочего стола
    ├── components/             # WebGLWallpaper, Disc3DViewer, FrostGlass, Screensaver3D, Icons
    ├── data/                   # ondaData.ts + wavePeaks.json
    └── styles/                 # fonts.css + os.css
```
