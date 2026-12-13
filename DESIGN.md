# Shorts tasarım dili

Born With Toast kanalının dikey, kısa videoları. Ana kanaldan (`toast` reposu) sadece iki şey alınır:
**Toast karakteri** ve **sesi**. Gerisi Shorts için: hızlı, hareketli, izleyiciyi tutan.

## Ana kanaldan gelenler

- **Toast:** Her zaman `narrator/toast.js` içindeki `TOAST.toast({...})`. Elle yeniden çizilmez.
  Bir dilim ekmek (`#F6C979`), çöp adam kol ve bacak, çizgi `#1E1E1E`. Burun, kıyafet, aksesuar yok.
  - İfadeler: `neutral happy sad crying shocked angry doubtful tired`
  - Pozlar: `stand explain point shrug alarm think walk sit`
  - Ağız sese göre oynar (`envelope.js`): `small`, `open`, `wide`.
- **Ses:** ElevenLabs **Killian**, `eleven_v4`, voice_id `Whez8hBysHW6IVGRgjGA`. Sıcak, samimi, hafif heyecanlı.
  Tek parça halinde üretilir, yönlendirmeler köşeli parantezle: `[amazed]`, `[overjoyed]`, `[quiet]`, `[chuckles]`.

## Format

- 1080×1920, 24 kare/sn, **30–50 saniye**. İngilizce.
- Seri sorusu: **What if you were born...?** Bu sefer hayvanlar, eşyalar, absürt hayatlar. Gerçek veri yok, tamamen eğlence.
- Ana karakter izleyici ("you"): hikâyenin kahramanı o hayvan/eşya. Toast anlatıcı ve arada sahneye girer.

## Senaryo kalıbı

1. **Kanca (0–2 sn):** Soru, kelime kelime ekrana çarpar. Kahraman ekrana dev gibi girer. Toast köşede.
2. **Kurulum:** Kahramanın dünyası 2–3 komik detayla (örn. "a very serious pebble").
3. **Tekrar eden şaka:** Aynı cümle 2–3 kez döner ve her seferinde biraz büyür ("Castle! Wow, who built this?", "Best day of your life!").
4. **Kriz:** Bir şey olur (deprem, bardak kırılır), sonra şakaya geri dönülür.
5. **Toast'un yorumu:** Kısa ve sıcak ("Honestly? Not a bad life.").
6. **Döngü:** Son cümle ilk cümleye bağlanır, video başa sardığında fark edilmez.

Dakikada ~150 kelime (duraklamalarla). 40 saniye ≈ 95 kelime.

## Hareket (ana kanalın tersine: burada hareket boldur)

- Her **0,8–1,5 saniyede** bir şey olur: kesme, zoom, damga, yazı, sarsıntı.
- **Kamera vuruşu** (`punch`): önemli kelimede kısa bir ekstra zoom.
- **Sarsıntı** (`shake`): çarpma, kırılma, deprem, büyük yazı.
- **Kayma geçiş:** her sahne yandan kayarak gelir, hız çizgileri ve kısa bir beyaz parlamayla. Sert kesme de olur (`'cut'`).
- **Damga** (`stamp`): "DAY 1", "GOOD NEWS", "10 MINUTES LATER". Büyükten küçüğe çarpar, renkli kutu.
- **Bağırma yazısı** (`shout`): "CRASH!", "WOW", "EARTHQUAKE!", kısa yaşar.
- Konfeti, ışık huzmesi, kabarcık gibi küçük süsler.
- Çizgiler sabit durur (`seed = 4`), titreme yok.

## Ekran

- Üstte kırmızı **ilerleme çubuğu**.
- **Altyazı:** kelime kelime, en fazla 3 kelime. Söylenen kelime sarı ve büyük. Segoe UI Black, siyah kalın kontur.
  Yüksekliği 1330 civarı (`captionY` ile ayarlanır). Kanca ve son sahnelerde kapalı, çünkü orada ekrandaki yazı zaten aynısı.
- **Güvenli alan:** alttaki ~350 px ve sağdaki ~150 px Shorts arayüzünün altında kalır. Önemli şeyleri oraya koyma.
  Toast alt köşelerde durabilir.

## Renk ve çizim

| Renk | Kod | Nerede |
|---|---|---|
| Siyah | `#1E1E1E` | bütün çizgiler |
| Ekmek | `#F6C979` | Toast |
| Kırmızı | `#E5483D` | damga, ilerleme çubuğu, vurgu |
| Sarı | `#FFD34D` | aktif altyazı kelimesi, "WOW" tarzı yazılar |
| Mavi | `#4AA8E0` | damga, su |
| Yeşil | `#57B85C` | iyi haber |
| Pembe | `#E88BB0` | yardımcı |

- Kalın, yuvarlak uçlu siyah çizgi (7 px), düz renk, gradyan ve gölge yok.
- Kanca ve final sahnelerinde dönen ışın arka planı (`burst`).
- Yazı: büyük harfler için Segoe UI Black, el yazısı etiketler için Segoe Print.

## Ses

- Anlatım hep önde. Müzik çok kısık (~-35 LUFS civarı) ve konuşurken otomatik kısılır.
- Efektler ElevenLabs'ten (`eleven_text_to_sound_v3`): pop, whoosh, cam, miyav, kabarcık, parti, deprem...
  Kısa (0,5–1,5 sn) ve her vuruşta bir tane.
- Müzik: YouTube Ses Kitaplığı (ana repodaki `library/`). Shorts'un kendi müzik kütüphanesi **kullanılmaz** (gelir paylaşımı).
- Son ses seviyesi -14 LUFS, tepe en fazla -1,5 dBTP.
