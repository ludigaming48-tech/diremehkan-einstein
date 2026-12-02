# einstein — serial "Yang Diremehkan, Ternyata…"

Komposisi: `EinsteinShort` (Remotion 4 + Three.js, 1080×1920, 30 fps, 1949 frame = 64.967 dtk).
Dibuat dari template Kentang v3 (`../template/`, lihat `../SETUP.md`).

- Dunia 3D: `src/videos/einstein/` (world/paint/build/cast/lights/grade/story/words/Bridge).
- Audio: `../audio/mix.wav` — TIDAK ikut di repo ini; mux di VM setelah render.

## Cara render

1. Tab **Actions** > **Render EinsteinShort chunks** > **Run workflow** > mode `test`
   (30 frame pertama — validasi pipeline: npm ci + Chrome + EinsteinShort jalan).
2. Kalau test lolos, Run workflow > mode `full` (10 job paralel).
3. Download 10 artifact `einstein-p*.zip`, taruh di `out/einstein/frames-*/`,
   rakit mp4 bisu, lalu mux `../audio/mix.wav` di VM:
   `ffmpeg -framerate 30 -i out/einstein/frames-%04d.jpg -i ../audio/mix.wav -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest einstein-final.mp4`
   (lalu loudnorm -14 LUFS seperti Kentang v3 bila perlu).

## Rentang chunk (dihitung dari TOTAL=1949, bukan copy-paste Kentang)

| chunk | range |
|-------|-------|
| p01 | 0-194 |
| p02 | 195-389 |
| p03 | 390-584 |
| p04 | 585-779 |
| p05 | 780-974 |
| p06 | 975-1169 |
| p07 | 1170-1364 |
| p08 | 1365-1559 |
| p09 | 1560-1754 |
| p10 | 1755-1948 |

Tidak ada mining / crypto — ini render video biasa (Remotion + Three.js).
