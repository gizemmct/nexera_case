# Değişiklik Günlüğü / Change Log

> Geliştirme boyunca yapılan anlamlı değişiklikleri buraya kaydedin. Bir AI
> ajanı kullanıyorsanız, ajan bu günlüğü tutabilir. Her madde bir zaman
> damgası ve tek satırlık açıklama içermelidir.
>
> Record meaningful changes made during development here. If you use an AI
> agent, it can maintain this log. Each entry should include a timestamp and
> a one-line description.

---

- 2026-05-30 14:30:00 - Proje altyapısı kuruldu. API entegrasyonu için `lib/types.ts` dosyası oluşturuldu ve mesaj arayüzleri tanımlandı.
- 2026-05-30 17:15:00 - Groq SDK entegrasyonu sağlandı; `lib/ai.ts` dosyasında `llama-3.3-70b-versatile` model çağrısı ve temel API yapısı kuruldu. Güvenlik için `.env.local` oluşturuldu ve `.gitignore` dosyası güncellendi.
- 2026-05-31 11:00:00 - RAG mimarisi için `lib/rag.ts` dosyası oluşturuldu; metinleri parçalama (chunking), TF-IDF tabanlı kelime analizi ve Cosine Similarity (Kosinüs Benzerliği) hesaplama fonksiyonları eklendi.
- 2026-05-31 15:45:00 - RAG altyapısı `app/api/chat/route.ts` API rotasına bağlandı; kullanıcı sorularına göre doküman parçacıklarının sistem promptuna enjekte edilmesi sağlandı.
- 2026-06-01 10:30:00 - `app/page.tsx` arayüz dosyası güncellendi. Çoklu dil desteği (i18n) için `STRINGS` nesnesi oluşturuldu, JSX metinleri bu dinamik sözlüğe bağlandı ve dil değiştirme butonları eklendi.
- 2026-06-01 14:00:00 - `lib/ai.ts` dosyasındaki sistem promptu, seçilen arayüz diline göre yanıt üretmesi için dinamikleştirildi ve dile tam sadakat (dil sabitleme) talimatı eklendi.
- 2026-06-01 16:30:00 - Boş girdiler (`trim()`), API hataları ve UI tarafında çift istek gönderilmesini engelleyen loading durumları gibi hata yönetimi ve uç durum kontrolleri eklendi.
- 2026-06-02 02:24:50 - Proje localde çalıştırılarak tüm sorular yerel chatbot ile test edildi, mülakat süreleri hesaplanarak `responses/answers.md` ve promptlar `responses/prompts.md` dosyalarına işlendi.
- 2026-06-02 02:31:10 - `responses/candidate-record.md` dosyası adayın öz değerlendirme ve süreç deneyimleriyle dolduruldu.

