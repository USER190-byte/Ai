# 8/E AI — 8/E 1.0

## Özellikler
- Tek model: **8/E 1.0** (`openai/gpt-oss-120b`)
- Yalnızca Groq API kullanır.
- Groq API anahtarı tarayıcıya gönderilmez; sunucuda `.env` içinde saklanır.
- Sohbet ve ödev asistanı.
- HTML kod editörü ve canlı önizleme.
- İstek başına basit IP tabanlı hız sınırı.

## Yerel çalıştırma
1. Node.js 20 veya üstünü kur.
2. Proje klasöründe terminal aç ve `npm install` çalıştır.
3. `.env.example` dosyasını `.env` adıyla kopyala.
4. `.env` içindeki `GROQ_API_KEY` değerine kendi Groq anahtarını yaz.
5. `npm start` çalıştır.
6. Tarayıcıda `http://localhost:3000` adresini aç.

## Yayına alma
Bu proje sadece statik HTML değildir; API anahtarını korumak için Node.js sunucusu gerekir.
Render, Railway veya Node.js destekleyen başka bir hosting servisine tüm proje klasörünü yükle.
- Build komutu: `npm install`
- Start komutu: `npm start`
- Ortam değişkeni (Environment Variable): `GROQ_API_KEY` = Groq anahtarın
- `.env` dosyasını GitHub'a veya herkese açık ZIP'e gerçek anahtarınla koyma.
- Statik Netlify Drop yüklemesi tek başına API sunucusunu çalıştırmaz.

## Model ve görsel analizi notu
Arayüzde model seçimi şimdilik tek seçenek olarak **8/E 1.0** gösterir.
Sunucu bu seçimi sabit olarak `openai/gpt-oss-120b` modeline yönlendirir.
Groq'un GPT-OSS 120B modeli metin girişlidir; mevcut görsel analiz alanı bu modelle analiz yapamaz.
