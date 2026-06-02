# Cevaplar / Answers

> Bu dosyayı, AGENTS.md içindeki sorulara verdiğiniz cevaplarla doldurun.
> Bir AI ajanı kullanıyorsanız, ajan bu dosyayı sizin cevaplarınızla
> doldurabilir. Cevaplar sizin kendi sözlerinizle olmalıdır.
>
> Her cevap için ajan zaman bilgisini de kaydeder: soru ne zaman soruldu,
> cevap ne zaman geldi ve aradaki geçen süre. Bu yaklaşık bir ölçümdür.
>
> Fill this file with your answers to the questions in AGENTS.md. If you use
> an AI agent, it may fill this file with your answers. Answers must be in
> your own words.
>
> For each answer the agent also records timing: when the question was asked,
> when the answer arrived, and the elapsed time. This is an approximate
> measure.
>
> Zaman biçimi / Timing format:
>   Soruldu / Asked: <YYYY-MM-DD HH:MM:SS>
>   Cevaplandı / Answered: <YYYY-MM-DD HH:MM:SS>
>   Geçen süre / Elapsed: <Xm Ys>

---

1. **Mimari / Architecture:**
   - Soruldu / Asked: 2026-06-02 01:55:34
   - Cevaplandı / Answered: 2026-06-02 01:57:49
   - Geçen süre / Elapsed: 2m 15s
   projeden next.js app router üzerinde istek RAG ve AI mantıklarını birbirinden ayıran üç katmanlı bir yapı kurdum. Bunu yapmamın nedeni kodun modüler olmasıydı.Yani yarın bir gün model sağlayıcısını veya algoritmayı değiştirmek istersem diğer katmanlara dokunmadan bunu yapabilirim.

2. **Model / sağlayıcı, maliyet, gecikme / Model, provider, cost, latency:**
   - Soruldu / Asked: 2026-06-02 01:57:49
   - Cevaplandı / Answered: 2026-06-02 02:01:09
   - Geçen süre / Elapsed: 3m 20s
   groq altyapısı üzerinde llama-3.3-70b-versatile modelini seçtim.Çünkü groq donanım hızlandırması sayesinde çok hızlı cevap veriyor test ettim annda cevap vermesi önemli bir özellik.Ayrıca değerlendiricinin projeyi kendi bilgisayarında sıfır sürtüşmeyle çalıştırabilmesi için ücretsiz ve kolay bir API anahtar kurulumu var.

3. **i18n yapısı / i18n structure:**
   - Soruldu / Asked: 2026-06-02 02:01:09
   - Cevaplandı / Answered: 2026-06-02 02:03:16
   - Geçen süre / Elapsed: 2m 7s
   page.tsx içinde STRINGS adında bir nesne oluşturdum.Türkçe ve İngilizce dillerindeki bu başlıklar,butonlar ve hata mesajları bu sözlükte toplanıyor.jsx tarafında metinleri elle yazmadım hepsi dinamik olarak çağrılıyor.Dil değiştiğinde arayüzün referans alsığı sözlük değişiyor ve sayfa güncelleniyor.

4. **Yanıt dili zorlaması, system prompt / Response language enforcement, system prompt:**
   - Soruldu / Asked: 2026-06-02 02:03:16
   - Cevaplandı / Answered: 2026-06-02 02:06:19
   - Geçen süre / Elapsed: 3m 3s
   istemci tarafında seçili olan dil bilgisini API ye body.locale olarak gönderiyorum. ai.ts içindeki buildSystemPrompt fonksiyonu bu dile göre dinamik bir sistem promptu oluşturuyor. Modele kullanıcı hangi dilde yazarsa yazsın senin bu taimatı okuduğun dil Türkçe olduğu için kesinlikle Türkçe yanıt vereceksin ve Türkçe karakter kurallarına uyacaksın şeklinde kesin emir verdim aynı şekilde ingilizce için de.

5. **Türkçe karakter (UTF-8) / Turkish characters (UTF-8):**
   - Soruldu / Asked: 2026-06-02 02:06:19
   - Cevaplandı / Answered: 2026-06-02 02:08:30
   - Geçen süre / Elapsed: 2m 11s
   bunu iki aşamada sağladım. İlk olarak sistem promptu üzerinden modele ASCII Türkçe kullanmasını yasakladımve ş,ç gibi türkçeye özgü harfleri tam kullanmasını talimat verdim.İkinci olarak next.js in veri taşıma mimarisi zaten UTF-8 desteklediği için hiçbir bozulma yaşanmadı.

6. **Hata yönetimi ve uç durumlar / Error handling and edge cases:**
   - Soruldu / Asked: 2026-06-02 02:08:30
   - Cevaplandı / Answered: 2026-06-02 02:11:24
   - Geçen süre / Elapsed: 2m 54s
   aldığım bazı hatalar sonucu şöyle yöntemler geliştirdim:Boş girdileri trim() kontrolü ile API ye gitmeden yakalayıp kullanıcıya uyarı gönderiyorum.Model veya sunucu hatası olduğunda sistemi çkertmek yerine kullanıcının seçtiği dilde bir hata mesajı gönderiyorum.Ayrıca UI tarafında loading state kullanarak ark arkaya çift istek atılmasını engelliyorum

7. **API anahtarı / gizli bilgi yönetimi / API key and secret management:**
   - Soruldu / Asked: 2026-06-02 02:11:24
   - Cevaplandı / Answered: 2026-06-02 02:12:39
   - Geçen süre / Elapsed: 1m 15s
   .env.local dosyasını kullandım. Bu dosyayı .gitignore içine ekleyerek github a sızmasını engelledim. API anahtarı sadece sunucu tarafında okunuyor istemci tarafına sızdırılmıyor

8. **Ölçekte maliyet / Cost at scale:**
   - Soruldu / Asked: 2026-06-02 02:12:39
   - Cevaplandı / Answered: 2026-06-02 02:16:06
   - Geçen süre / Elapsed: 3m 27s
   maliyeti çok artırmamak üzerine bir system kurardım.Redis ve GPTCache kullanarak benzer sorular sorulunca modeli hiç çağırmadan önbellekten cevap döndürürdüm. Sorgu sınıflandırıcı eklerdim.Karmaşık isteklerde büyük modeli basit sorularda ise küçük modeli çalıştıracak şekilde kademeli yönlendirme yapardım.

9. **Kendi katkınız vs AI / Your work vs AI:**
   - Soruldu / Asked: 2026-06-02 02:16:06
   - Cevaplandı / Answered: 2026-06-02 02:18:14
   - Geçen süre / Elapsed: 2m 8s
   projenin katmanlı mimari tasarımını,modüler ayrımını ve model seçim karralarını kendim planladım. Yapay zekadan Rag entegrasyonunu yaparken destek aldım. Hata yönetim kısmında ve dil zorlama mantığı gibi daha teknik gereken kısımlarda da yardım alarak kodlarımı yazdım.Onun dışında gereken yerleri ve kodun son kontrol ve düzenlemelerini kendim yazdım.

10. **Ödünleşmeler ve daha fazla vakit / Trade-offs and with more time:**
    - Soruldu / Asked: 2026-06-02 02:18:14
    - Cevaplandı / Answered: 2026-06-02 02:24:24
    - Geçen süre / Elapsed: 6m 10s
    Daha fazla vaktim olsaydı verileri kalıcı olarak saklamak için MS SQL Server entegrasyonu yapardım. Ayrıca yanıtların ekranda kelime kelime akması için streamling desteği eklerdimŞu an tüm konuşma geçmişini her istekte API ye gönderiyorum. Uzun konuşmalarda token maliyeti çok artıyor belirli mesaj sayısından sonra geçmişi özetleyip kısa tutacak şekilde ayarlardım.

### Yeni Etkileşim Günlüğü
- **Soruldu / Asked:** <2026-06-01 15:47:33>
- **Cevaplandı / Answered:** <2026-06-01 15:47:37>
- **Geçen süre / Elapsed:** <3m 237s (3237ms)>
- **Kullanıcı Mesajı:** "Selam! Ben Bilgisayar Mühendisliği 3. sınıf öğrencisiyim. Gelecekte AI Product Engineering veya IT Yönetimi gibi alanlarda çalışmak istiyorum. Nexera'nın vizyonuna göre kendimi geliştirmek için bana nasıl bir öğrenme yolu (learning path) önerirsin? Hangi yeteneklere odaklanmalıyım?"
- **Asistan Yanıtı:** Merhaba! Senin kariyer hedeflerin gerçekten heyecan verici. AI Product Engineering ve IT Yönetimi gibi alanlar, teknolojinin hızlı ilerlemesiyle birlikte sürekli evrim geçiren ve talep gören sektörler.

Öncelikle, Bilgisayar Mühendisliği 3. sınıf öğrencisi olarak, temel bilgisayar bilimi ve mühendisliği konularında güçlü bir temel oluşmuş olmalı. Bu, senin için büyük bir avantaj.

AI Product Engineering'e odaklanmak için, aşağıdaki yeteneklere odaklanmanı öneririm:

1. **Programlama Dilleri**: Python, Java veya C++ gibi dillerde güçlü olman necessário. Bu diller, AI ve makine öğrenimi uygulamalarında yaygın olarak kullanılır.
2. **Makine Öğrenimi ve Derin Öğrenimi**: Temel makine öğrenimi kavramlarını ve derin öğrenimi öğrenmen wichtig. TensorFlow, PyTorch veya Keras gibi kütüphanelerle deneyim kazanman faydalı olacaktır.
3. **Veri Yapıları ve Algoritmalar**: Veri yapıları ve algoritmalar, AI ứngulamalarında verilerin işlenmesinde kritik bir rol oynar. Bu konularda güçlü olman, daha efektif AI sistemleri geliştirmeni sağlayacaktır.
4. **Bulut Bilişim**: Bulut bilişim, AI uygulamalarında yaygın olarak kullanılır. AWS, Azure veya Google Cloud gibi platformlarla deneyim kazanman, seni daha esnek ve adaptif hale getirecektir.

IT Yönetimi alanında odaklanmak için, aşağıdaki yeteneklere odaklanmanı öneririm:

1. **Proje Yönetimi**: Proje yönetimi, IT projelerinde kritik bir rol oynar. Agile, Scrum veya Waterfall gibi proje yönetimi metodolojileriyle deneyim kazanman, seni daha efektif bir yönetici haline getirecektir.
2. **İletişim ve İşbirliği**: İletişim ve işbirliği, IT projelerinde başarılı olmak için gerekli becerilerdir. Senin, takım üyeleriyle ve müşterilerle efektif iletişim kurabilmen wichtig.
3. **Güvenlik ve Risk Yönetimi**: Güvenlik ve risk yönetimi, IT sistemlerinde kritik bir rol oynar. Güvenlik tehditlerini tanımlama, riskleri değerlendirme ve uygun önlemleri alma becerileri, seni daha güvenli bir IT yöneticisi haline getirecektir.
4. **Veri Analizi**: Veri analizi, IT projelerinde kritik bir rol oynar. Verileri analiz etme, raporlama ve görselleştirme becerileri, seni daha efektif bir IT yöneticisi haline getirecektir.

Öğrenme yolun (learning path) için, aşağıdaki adımları öneririm:

1. **Temel Bilgisayar Bilimi Konularını Güçlendir**: Temel bilgisayar bilimi konularında güçlü olman, AI ve IT uygulamalarında başarılı olmak için gerekli.
2. **AI ve Makine Öğrenimi Konularını Öğren**: AI ve makine öğrenimi konularını öğrenmen, senin için büyük bir avantaj olacaktır.
3. **Proje Yönetimi ve İletişim Becerilerini Geliştir**: Proje yönetimi ve iletişim becerilerini geliştirmen, seni daha efektif bir yönetici haline getirecektir.
4. **Pratik Deneyim Kazan**: Pratik deneyim kazanman, seni daha efektif bir AI ve IT uzmanı haline getirecektir.

Umarım bu öneriler, senin kariyer hedeflerine ulaşmanda yardımcı olur. İyi şans!

---
