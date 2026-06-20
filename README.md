# Lost in Penetration

Türkçe bir cümle dünya dillere yolculuk ederken anlam kaybolur. Bozulmayı adım adım izle, en kötü dil eşleşmesine oy ver!

## Nasıl Oynanır?

1. Bir **kategori** seç veya **kendi cümleni** yaz
2. **Rastgele Cümle** ile hazır eğlenceli cümlelerden birini dene
3. **Çeviri Zincirini Başlat** — cümle sırayla 7 dile çevrilir ve Türkçe'ye döner
4. Her adımda **Türkçe Ayna** sütununda o anki metnin Türkçe karşılığını gör
5. Zincir bitince **en çok bozulan dil geçişine** oy ver

### Kategoriler

- Deyim & Atasözü
- Absürt
- Ofis Jargonu
- Günlük Hayat
- İlişki Dramı

### Dil Zinciri (sabit)

```
Türkçe → İngilizce → Fransızca → Almanca → Japonca → Arapça → Korece → Türkçe
```

## Kurulum

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` adresini açın.

## Teknolojiler

- React 19 + Vite
- Express (global oy skor tablosu)
- MyMemory Translation API

## Production

```bash
npm run build
npm start
```
