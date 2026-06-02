# Aday Kayıt Yapısı / Candidate Record

> Bu kısa kayıt, çalışmanı daha iyi anlamamıza yardımcı olur. Hızlıca
> doldurulacak şekilde tasarlandı; uzun yazmana gerek yok. Bir AI ajanı
> kullanıyorsan, sana sorup bu dosyayı doldurabilir. Cevaplar kendi
> sözlerinle olmalıdır.
>
> This short record helps us understand your work better. It is designed to
> be quick to fill in; you do not need to write at length. If you use an AI
> agent, it may ask you and fill this in. Answers must be in your own words.

---

## 1. Öz Değerlendirme / Self-assessment

> Her alanda kendine 1-5 arası puan ver ve tek cümle gerekçe yaz.
> Rate yourself 1-5 in each area, with a one-line reason.
> (1 = zayıf / weak, 5 = güçlü / strong)

- Mimari ve tasarım / Architecture and design: 4/5 - Katmanları temiz ayırdım, her dosyanın tek sorumluluğu var ama dense embedding olsaydı daha güçlü olurdu.
- Kod kalitesi / Code quality: 3/5 - TypeScript kullandım, tipler tanımlı ama test yazmaya vaktim olmadı.
- AI yönlendirme (prompt) / AI direction (prompting): 5/5 - System prompt'u dil zorlaması, UTF-8 kuralı ve kapsam sınırlamasıyla detaylı yazdım, tutarlı sonuç aldım.
- Hata ayıklama / Debugging: 4/5 - tsconfig path mapping ve dil sorunu gibi hataları terminal çıktısından takip ederek çözdüm.

## 2. Açıklayıcı Sorular ve Varsayımlar / Clarifying Questions and Assumptions

> Belirsiz kalan noktalarda hangi soruları sordun veya hangi varsayımları yaptın?
> Where things were unclear, what did you ask or what assumptions did you make?

Groq free tier'ın demo için yeterli olduğunu varsaydım, rate limit sorun çıkarmadı. Konuşma geçmişini her istekte API'ye göndermenin basit ama token maliyeti yüksek bir çözüm olduğunu biliyorum, production'da daha akıllıca bir yöntem gerekir. sample-docs içeriği sınırlı olduğu için RAG'ın gerçek hayatta ne kadar iyi çalışacağını tam test edemedim.

## 3. Takıldığın Noktalar ve Çözümün / Blockers and How You Resolved Them

> Nerede takıldın ve nasıl aştın? (Takılmak normaldir; bizi nasıl çözdüğün ilgilendirir.)
> Where did you get stuck, and how did you get unstuck? (Getting stuck is normal;
> we care about how you resolved it.)

İlk büyük sorun tsconfig.json'da @/* path mapping'in eksik olmasıydı, @/lib/rag import'u "Cannot find module" hatası verdi. tsconfig'i düzeltip sunucuyu yeniden başlatınca çözüldü. İkinci sorun EN modunda hala Türkçe cevap gelmesiydi. System prompt'taki dil kuralını en üste alıp çok daha güçlü bir şekilde yazmak çözdü.

## 4. Zaman Dağılımı / Time Allocation

> Kabaca yüzde olarak: planlama, kodlama, hata ayıklama, AI ile çalışma.
> Roughly as percentages: planning, coding, debugging, working with AI.

- Planlama / Planning:  10%
- Kodlama / Coding:  40%
- Hata ayıklama / Debugging:  10%
- AI ile çalışma / Working with AI:  40%
