# Nexera Yapay Zeka Vaka Çalışması - Başlangıç Projesi

Yazılım, veri ve teknoloji alanlarında kariyer rehberliği yapan AI destekli sohbet asistanı.

---

## Kurulum

Node.js 18+ gerekli.

```bash
npm install
npm run dev
```

`.env.local` dosyasına Groq API key ekle (ücretsiz: https://console.groq.com)

Tarayıcıda `http://localhost:3000` aç.

---

## Ne Yapar

- Kariyer soruları için Türkçe ve İngilizce cevap verir
- Arayüzde hangi dil seçiliyse o dilde yanıt üretir
- Proje belgelerine dayanarak cevap verir, uydurmaz
- Konuşma geçmişini hatırlar
