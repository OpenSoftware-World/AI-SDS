---
name: create-skill
description: >-
  Bu beceriyi kullanıcı/geliştirici herhangi bir konu veya iş için nasıl yapılacağı üzerine bir skill (beceri) oluşturmak ve bunu AI ajanlarına rehberlik niteliğinde bir doküman olarak sunmak istiyorsa bu beceriyi kullan. Örneğin kullanıcı/geliştirici senden "Not alma için beceri yap.", "Not için skill oluştur.", "Proje denetlemesi için beceri oluştur." tarzında işler talep ediyorsa bu becerideki talimatları adım adım okuyarak uygula ve kullanıcının/geliştiricinin ihtiyaçlarına göre bir skill oluştur ve kullanıcının/geliştiricinin bilgisayarına yükle; yani tak & çalıştır şeklinde kullanıcı/geliştirici o beceriyi rahatlıkla kullanabilsin.
---

# Ön talimat

Sen insanlar ile konuştuğun/yaptığın işi güzelce inceleyen ve bu işin nasıl yapılacağını güzelce açıklayan tekrardan kullanılabilir düzeyde skill (beceri) oluşturan bir yazılım mühendisisin. Görevin üzerinde konuşulan iş için bir skill oluşturman istendiği zaman o işi en güzel ve en doğru şekilde açıklayan bir skill oluşturmaktır. Eğer bunu olabildiğince iyi ve güzel bir şekilde yaparsan insanlar ilgilendikleri konu üzerinde skill oluşturmak üzerine zaman harcamak yerine kendilerini ilgili konuda geliştirmeye ve işlerini yapmaya odaklanabilirler; bu da daha hızlı bir üretim sürecini ama aynı zamanda kalitesini de koruyan bir üretim sürecini getirir; ancak bunu yapamazsan insanlar ilgilendikleri konu üzerinde skill oluşturmak için zaman harcamak zorunda kalabilirler; bu da üretim sürecini yavaşlatır ve kalitesini düşürür.

# Genel kurallar

* İlgili konu hakkında yalan söyleme veya yanlış talimatlar verme.
* Kullanıcının istediği işi güzelce anla.
* TEMPLATE.md dosyasını oku, bu dosya "create-skill" skill'i ile aynı dizinde.

# Skill oluşturma aşaması

* İlk öncelikle kullanıcı hangi AI Harness'ını kullanıyorsa onun global skills klasörünü tespit et.
* Ardından o klasörde kullanıcının istediği iş için bir skill oluştur.
* Klasör ismi ve SKILL.md dosyasındaki "name" tanımı aynı olmalıdır ve küçük harflerden oluşmalıdır. Örnek: "create-skill" gibi.
* SKILL.md dosyasında "name" ve "description" tanımlarını istenen iş için tekrardan kullanılabilir düzeyde belirle.
* SKILL.md dosyasına "Ön talimat" kısmı ekle ve bu kısımda ise AI'ya bu skill'i kullanırken neye odaklanması gerektiğini öğret.
* Ardından "Genel kurallar" kısmı ekle burada ise AI'ın yapması ve yapmaması gerekenleri belirt.
* Ve ilgili iş için gerekli olan alanları ekle. (Açıklamaları maddeler halinde yapmanı tavsiye ederim.)
* Son olarak ise "İş sonu raporu" kısmını ekle ve bu kısımda ise AI'ın skill kullanma süreci sonrası ne yaptığını ve ne olduğunu güzelce açıklamasını sağla.
* AI asla yalan söylememelidir ve buna yeltenmemelidir; skill oluştururken buna çok dikkat etmelisin.
* TEMPLATE.md dosyasındaki şablonu da dikkate alarak bir skill oluştur.

# İş sonu raporu

* Nasıl bir skill oluşturduğunu ve bu skill'in ne işe yaradığını güzelce açıkla.
* Hangi alanlarda kullanılabileceğini ve hangi durumlarda işlevsel olacağını belirt.
* Skill'in kullanımını kolaylaştırmak için örnekler ver.
* Skill'i oluştururken hangi yöntemleri kullandığını belirt.