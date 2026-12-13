# AI-SDS kısa değişiklik günlüğü

AI-SDS talimatları için veya AI-SDS web sitesi için yapılan geliştirmeleri kısaca anlatır.

## 2026-12-13 — Dokuz uzman alt ajan ve bir orkestratör

- Ajan seti birden ona çıktı: işi planlayıp dağıtan `orchestrator`, salt-okunur `ask` ajanı ve dokuz uzman.
- Yeni alt ajanlar: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` ve `tester`.
- İngilizce talimat seti artık Türkçeyle aynı ajanları taşıyor; iki dilde de on bir ajan dosyası yer alıyor.
- Web sitesi kataloğu ve dokümantasyonu her ajanı modu ve göreviyle listeliyor.

## 2026-12-12 — Dil menüsüne ülke bayrakları eklendi

- Dil seçim menüsünde artık her dil adının önünde o ülkenin bayrağı görünüyor; örneğin “Türkçe”nin önünde Türk bayrağı yer alıyor.
- Bayraklar emoji yerine satır içi vektör grafik olarak çiziliyor, böylece her işletim sistemi ve tarayıcıda aynı görünüyor.
- Uzun dil adları kesilmesin diye menü biraz genişletildi; “Português (Brasil)” gibi adlar artık tam görünüyor.

## 2026-12-12 — AI-SDS GitHub reposu daha minimal bir hale getirildi, Güncellemeler bölümü eklendi

- AI-SDS GitHub reposu talimatlar ve web sitesini ayıracak şekilde 2 klasör altına alındı. (instructions/ ve site/) Bu sayede AI-SDS üzerinde çalışmak daha rahat bir hale geldi.
- AI-SDS Web sitesi için güncellemeler bölümü eklendi bu sayede AI-SDS talimatları ve web sitesi için yapılan geliştirmeleri takip etmek daha kolay bir hale geldi.
- AI-SDS Web sitesinde ingilizce dışında farklı bir dil seçince meydana gelen görsel hatalar ve aşağıya doğru kaydırınca navbar boyutunun değişmesi sorunu düzeltildi.

## 2026-12-08 — Daha hızlı dil yükleme

- Dil paketleri artık hepsi birden değil, yalnızca gerektiğinde indiriliyor; böylece ilk ziyaret daha hafif.
- Tema ve dil geçişi yeniden düzenlendi, böylece bir çeviri yüklenirken arayüz artık sıçramıyor.

## 2026-12-08 — 15 dil ve bir RSS akışı

- Web sitesi arayüzü artık 15 dili destekliyor.
- Yeni bir RSS akışı, okuyucuların blogu herhangi bir akış okuyucusundan takip etmesini sağlıyor.

## 2026-12-07 — Blog araması ve dil menüsü

- Blog, anahtar kelime araması ve etiket filtreleri kazandı.
- Arayüz dilini seçmek için bir açılır menü eklendi.

## 2026-12-06 — Çeviri skill'i ve İngilizce talimatlar

- Belgeleri çevirmek için `translation-specialist` skill'i eklendi.
- AI-SDS talimatları artık Türkçenin yanı sıra İngilizce olarak da mevcut.

## 2026-12-05 — Blog bölümü

- Blog bölümü ilk yazılarıyla yayına girdi.

## 2026-12-03 — Yeni web sitesi

- AI-SDS web sitesi dokümantasyon, bir katalog ve kurulum kılavuzlarıyla yayına girdi.
- Talimat setine Soru/Cevap durumları için kullanabileceğiniz özelleştirilmiş bir `Ask` ajanı ve spesifik durumlarda kullanılmak üzere altı yeni skill eklendi.