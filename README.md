# Toast Shorts

Born With Toast kanalının dikey kısa videoları: **"What if you were born...?"**, Toast anlatıyor.
Her şey kodla çiziliyor, ses ElevenLabs'ten. Tasarım kuralları için: [DESIGN.md](DESIGN.md).

| # | Short | Süre |
|---|---|---|
| 01 | [What if you were born a cat?](shorts/01-born-a-cat/short.mp4) (ilk test) | 12 sn |
| 02 | [What if you were born a goldfish?](shorts/02-born-a-goldfish/short.mp4) | 39 sn |
| 03 | [What if you were born a snowflake?](shorts/03-born-a-snowflake/short.mp4) | 36 sn |
| 04 | [What if you were born a smartphone?](shorts/04-born-a-smartphone/short.mp4) | 37 sn |
| 05 | [What if you were born a pizza slice?](shorts/05-born-a-pizza-slice/short.mp4) | 34 sn |
| 06 | [What if you were born a balloon?](shorts/06-born-a-balloon/short.mp4) | 33 sn |
| 07 | [What if you were born a key?](shorts/07-born-a-key/short.mp4) | 29 sn |
| 08 | [What if you were born a ghost?](shorts/08-born-a-ghost/short.mp4) | 31 sn |
| 09 | [What if you were born a genie?](shorts/09-born-a-genie/short.mp4) | 31 sn |
| 10 | [What if you were born the monster under the bed?](shorts/10-born-the-monster/short.mp4) | 31 sn |
| 11 | [What if you were born a zombie?](shorts/11-born-a-zombie/short.mp4) | 30 sn |
| 12 | [What if you were born the tooth fairy?](shorts/12-born-the-tooth-fairy/short.mp4) | 29 sn |
| 13 | [What if you were born a vampire?](shorts/13-born-a-vampire/short.mp4) | 31 sn |
| 14 | [1% battery. Nobody move.](shorts/14-one-percent/short.mp4) (yeni açılış denemesi, kahraman Toast) | 25 sn |
| 15 | [What if you were born a TV remote?](shorts/15-born-a-remote/short.mp4) | 25 sn |
| 16 | [What if you were born a phone charger?](shorts/16-born-a-charger/short.mp4) | 25 sn |
| 17 | [What if you were born a hair tie?](shorts/17-born-a-hair-tie/short.mp4) | 27 sn |
| 18 | [What if you were born into a samurai family?](shorts/18-born-a-samurai/short.mp4) | 29 sn |
| 19 | [What if you were born a billionaire's kid?](shorts/19-born-a-billionaire-kid/short.mp4) | 28 sn |
| 20 | [What if you were born into a royal family?](shorts/20-born-a-royal/short.mp4) | 28 sn |
| 21 | [What if you were born a microwave?](shorts/21-born-a-microwave/short.mp4) | 32 sn |
| 22 | [What if you were born a Christmas tree?](shorts/22-born-a-christmas-tree/short.mp4) | 28 sn |
| 23 | [What if you were born a fridge light?](shorts/23-born-a-fridge-light/short.mp4) | 32 sn |

## Klasörler

```
narrator/toast.js        Toast (ana repodan, değiştirilmez)
engine/short.js          ortak motor: kamera, sarsıntı, damga, altyazı, ilerleme çubuğu, kare çizimi
engine/stage.html        bir short'u tarayıcıda açar: stage.html?s=02-born-a-goldfish
engine/render.mjs        headless Edge ile kare kare render (sessiz video)
engine/finish.mjs        ses miksi: anlatım + kısık müzik + efektler, -14 LUFS
engine/envelope.mjs      Toast'un ağız hareketi için ses seviyesi
engine/words.py          kelime zamanları (faster-whisper, yerel ve bedava)
shorts/NN-isim/          her short: script.txt, scene.js, audio/, words.js, envelope.js, short.mp4
```

## Yeni bir Short yapmak

Windows'ta gerekenler: Node 18+, Python 3.10+, FFmpeg, Microsoft Edge (Edge açılmazsa `BROWSER` ortam değişkeniyle Chrome yolu verilir), `pip install faster-whisper`.
Müzik bu repoda yok: repo ana `toast` reposunun içindeyse `../library/youtube-audio-library` bulunur, değilse `MUSIC_DIR` ayarlanır.

1. `shorts/14-isim/script.txt`: senaryo, yönlendirmeler köşeli parantezle (`[amazed]`).
2. ElevenLabs: Killian ile `audio/voice.mp3`, efektler `audio/<isim>.mp3`.
3. Kelime zamanları ve ağız hareketi:
   ```
   python engine/words.py shorts/14-isim
   node engine/envelope.mjs shorts/14-isim
   ```
4. `scene.js`: `SHORT = { duration, music, gain, captionY, init(), shots(), sfx(), captions(t) }`. Örnek için `02-born-a-goldfish`.
5. Önizleme kareleri, sonra tam render ve miks:
   ```
   node engine/render.mjs shorts/14-isim --stills 1,5,10,20
   node engine/render.mjs shorts/14-isim
   node engine/finish.mjs shorts/14-isim
   ```
6. Kontrol (isteğe bağlı, [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) ile):
   `python ~/.claude/skills/ffmpeg-skill/scripts/check.py shorts/14-isim/short.mp4 --platform shorts`

Zamanlar hep kelimelere bağlı (`cue('castle', 1)` = ikinci "castle"), yeni bir ses kaydı için sadece `words.js` ve `envelope.js` yeniden üretilir.
