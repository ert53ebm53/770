# ORBFALL — Endless Descent

Neon bir pistten sonsuza dek aşağı yuvarlanan bir küre; her 1.000 metrede yeni bir dünya.
Sıfırdan yazılmış, tarayıcıda çalışan özgün bir 3D "downhill ball" oyunu (Three.js + Web Audio).

> English summary below. The game itself is English-only.

---

## Türkçe

### Nasıl oynanır

| İşlem | Klavye | Gamepad | Dokunmatik |
|---|---|---|---|
| Sağa / sola | `←` `→` veya `A` `D` | sol analog / tetikler | ekranın sol / sağ yarısına basılı tut (Ayarlar'da eğme ile kontrol de var) |
| Zıpla* | `Space`, `↑`, `W` | `A` | JUMP butonu veya yukarı kaydır |
| Duraklat | `Esc` / `P` | `Start` | sağ üstteki `II` |

\* Zıplama yalnızca Rush, Time Attack, Zen ve Arcade yarışlarında var. Endless klasik kuraldır: zıplamak yok.

Kırmızı = ölüm. Boşluklar yutar. Virajlar topu dışarı savurur, eğimli virajlar içeri çeker; virajın iç çizgisi daha hızlıdır.
Kıl payı kaçışlar (near miss), havada kalma, kristaller ve kırılan engeller ekstra puan verir.

### Modlar

**Solo**
- **ENDLESS** — klasik saf iniş, zıplama yok, tek can.
- **RUSH** — zıplama, boost, kristaller, x8'e kadar kombo; kalkan, mıknatıs, overdrive (engelleri parçala) ve ağır çekim güçleri.
- **HARDCORE** — daha hızlı, daha dar; tehlikeler iki bölge erken gelir, puan x2.
- **TIME ATTACK** — saate karşı; her 500 m'deki kapılar süre ekler, çarpmak 4 sn götürür.
- **ZEN** — ölüm yok, sakin müzik, anında yeniden doğma; bölgeleri gez.
- **DAILY RUN** — herkes için aynı günlük pist, en iyi denemenin hayaletine karşı.

**Versus (rakiplerle, en fazla 3 rakip = 4 top)**
- **VS AI** — 1–3 yapay zekâ rakip (ROOKIE / PRO / ELITE).
- **SPLIT-SCREEN** — aynı ekranda 2–4 oyuncu (klavye bölgeleri `A D·W`, `← →·↑`, `J L·I`, `Num 4 6·8` ve gamepad'ler); boş yerler botla doldurulabilir.
- **ONLINE** — oda kur, 5 harfli kodu paylaş, arkadaşların katılsın (WebRTC, eşler arası). Boş koltuklara bot eklenebilir.
- Yarış kuralları: **ARCADE** (zıplama + güçler) veya **CLASSIC**; format **2 / 3 / 5 km** ya da **SURVIVAL** (tek can, son kalan kazanır).
- Rakipler hayalet gibi aynı pistte: çarpışma yok, sadece çizgi ve cesaret.

### Sonsuz değişen dünya

Her 1.000 m'de yeni renk paleti, gökyüzü, hava durumu, manzara ve yeni bir tehdit gelir:

| # | Bölge | Yenilik |
|---|---|---|
| 01 | GENESIS GRID | klasik yeşil ızgara: kırmızı bloklar, dar geçitler, boşluklu zeminler, ikiye ayrılan şeritler |
| 02 | CYAN ABYSS | rampalar, uçurum atlayışları |
| 03 | SYNTH SUNSET | hareketli bloklar, tüneller |
| 04 | DUNE STORM | dönen süpürgeler |
| 05 | CRYO PEAK | lazer kapıları (müziğin ritmine kilitli) |
| 06 | MAGMA CORE | eziciler, sütun tarlaları |
| 07 | TOXIC BLOOM | zikzak köprüler |
| 08 | STORMFRONT | düşük görüş, şimşek |
| 09 | SOLAR CROWN | overclock: +%10 hız |
| 10 | NEBULA DRIFT | düşük yerçekimi |
| 11 | CHROME NOIR | daralan dünya |
| 12+ | prosedürel | dünya kendini sonsuza dek yeniden icat eder |

Hava durumları: açık, çisenti, yağmur, fırtına (şimşekli), kar, tipi, kum fırtınası, kor, spor, kül, veri yağmuru, meteor yağmuru.
Bölge geçişlerinde renkler ve sis yumuşakça harmanlanır, müzik yeni tonaliteye geçer.

### Ses ve müzik
- Tamamen kodla üretilen (sample yok) müzik: ana menü ve oyun içi ayrı parçalar.
- Oyun içi parça **OVERDRIVE** (140 BPM): geri sayımda yükselen giriş, GO anında drop, akılda kalan geniş supersaw melodi, yuvarlanan bas, pluck arpej, ara bölüm ve yükseliş; her bölge kapısında yeni ton ve yeni bir drop. Katmanlar ilerledikçe artar.
- Geri sayım, lazer kapıları ve neon ışıkların nabzı ritme kilitli; ağır çekimde müzik de yavaşlar.
- Patlama, çarpma, zıplama, boost, kıl payı, kalkan, kırılma, gök gürültüsü gibi efektler.

### Garaj
10 top kaplaması (CORE, VOLT, MAGMA, TOXIN, VOID, AURUM, GLITCH, NEBULA, PRISM, CHROME); hedeflere ulaştıkça açılır. İstatistikler ve rekorlar tarayıcıda saklanır.

### Çalıştırma
- Hızlı yol: `dist/orbfall-standalone.html` dosyasını tarayıcıda aç (tek dosya, her şey içinde).
- Ya da `index.html` (yanındaki `dist/orbfall.js` ve `dist/orbfall.css` dosyalarını kullanır).
- GitHub Pages açıksa: `https://ert53ebm53.github.io/770/`.
- `embed.html`: oyunu doğrudan CDN'den (jsDelivr) yükleyen hazır sayfa; herhangi bir sunucuya koyman yeterli.

### CDN (jsDelivr)
Depo: https://github.com/ert53ebm53/770 (herkese açık olmalı). Dosyalar yüklendikten sonra:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/ert53ebm53/770@main/dist/orbfall.css">
<script src="https://cdn.jsdelivr.net/gh/ert53ebm53/770@main/dist/orbfall.js"></script>
```
Bu iki satırı boş bir HTML sayfasının `<head>` ve `<body>` kısmına koymak oyunu açar (oyun tüm sayfayı kaplar).
- `@main` dalı izler; güncelleme CDN'e birkaç saat içinde yansır. Hemen yenilemek için: `https://purge.jsdelivr.net/gh/ert53ebm53/770@main/dist/orbfall.js` (ve `.css`).
- Sabit sürüm için GitHub'da bir release/tag oluştur (ör. `v1.0.0`) ve `@main` yerine `@v1.0.0` yaz; o adres hiç değişmez.
- Başka bir siteye gömmek için GitHub Pages adresini iframe ile de kullanabilirsin: `<iframe src="https://ert53ebm53.github.io/770/" allow="fullscreen; autoplay; gamepad" style="width:100%;aspect-ratio:16/9;border:0"></iframe>`
- Çevrim içi mod için sayfanın `http(s)://` üzerinden açılması ve internet bağlantısı gerekir.

### Derleme
```bash
npm install
npm run build
```
Çıktılar: `dist/orbfall.js`, `dist/orbfall.css`, `dist/orbfall-standalone.html`.

Testler: `npm test` (pist üretimi, fizik simülasyonu, oyun oturumları — tarayıcısız), `npm run test:browser` (Playwright ile uçtan uca), `npm run test:net` (iki sekmeli yerel çevrim içi test).

### Çevrim içi notları
- Bağlantı PeerJS'in herkese açık sinyal sunucusu ile kurulur, oyun verisi eşler arasında (WebRTC) gider; sunucu kurmaya gerek yok.
- Ev sahibi (host) botları ve yarışı yönetir; herkes kendi topunu kendi cihazında simüle eder.
- Çok katı kurumsal/okul ağlarında WebRTC engellenebilir. Test için aynı tarayıcıda iki sekmede `?net=local` kullanılabilir.

---

## English

ORBFALL is an original endless downhill ball runner written from scratch for the browser.

- **Controls:** steer with `←/→` or `A/D`, gamepad stick, touch halves or device tilt; jump with `Space`/`↑`/`W`/pad `A` (jump modes only); pause with `Esc`.
- **Solo modes:** Endless (classic, no jumping), Rush (combos up to x8, shield / magnet / overdrive / slow-mo), Hardcore (x2 score), Time Attack, Zen, Daily Run (seeded track + your ghost).
- **Versus:** up to 3 rivals (4 balls): VS AI (Rookie/Pro/Elite), local split-screen for 2–4 players, and online rooms with a 5-letter code (PeerJS/WebRTC, bots can fill seats). Arcade or Classic rules, 2/3/5 km or Survival.
- **Endless world:** every 1,000 m a new zone with its own palette, sky, weather and threat (11 handcrafted zones, then procedural forever).
- **Audio:** fully procedural, beat-locked music (separate menu and in-game tracks) and synthesized SFX.
- **Run:** open `dist/orbfall-standalone.html`, or `index.html`. **Build:** `npm install && npm run build`.

### Embedding from a CDN
The repository https://github.com/ert53ebm53/770 (public) is served by jsDelivr. `embed.html` is a ready page:
```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/ert53ebm53/770@main/dist/orbfall.css">
<script src="https://cdn.jsdelivr.net/gh/ert53ebm53/770@main/dist/orbfall.js"></script>
```
`@main` follows the branch (refreshes within hours; purge via `https://purge.jsdelivr.net/gh/ert53ebm53/770@main/dist/orbfall.js`).
Tag a release (e.g. `v1.0.0`) and use `@v1.0.0` for a pinned, permanent URL. With GitHub Pages on, the game also runs at `https://ert53ebm53.github.io/770/`.

Tech: Three.js (custom shaders, instancing, bloom, split-screen post), Web Audio (synth SFX + sequencer), PeerJS, esbuild. MIT licence.
