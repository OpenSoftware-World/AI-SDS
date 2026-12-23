---
title: AI-SDS ile yazılım geliştirmek
description: AI-SDS ile nasıl yazılım geliştirileceğini kısaca anlatıyorum.
date: 2026-12-07
time: 22:08:32
tags: AI, Yapay zekâ, AI destekli kod yazma, AI-SDS, AI için talimatlar
author: OpenSoftware-World
lang: tr
draft: false
---

Tekrardan merhabalar, geçen gün sizlere "Vibe code nedir?" adlı blog gönderimde AI ile yazılım geliştirmenin ne olduğunu ve hayatımıza yeni giren bir kavram olan "vibe code" kavramının ne olduğunu anlatmıştım. Bugün ise o konudan çok sapmadan yani kısacası sıfırdan yepyeni bir konuya girmeden AI-SDS'yi yani AI ile yazılım geliştirmeyi daha sistematik hale getirmeyi amaçlayan AI talimat sistemini kullanarak nasıl yazılım geliştirebileceğinizi ve nasıl kullanabileceğinizi örneklendirerek anlatacağım, yani en azından bunu hedefliyorum :D

Biliyorsunuz ki benim AI-SDS ile amaçladığım şey şu: İnsanlar AI kullansın ancak AI ile yazılım geliştirme yaparken zarar görmesinler; yani AI'ın yaptığı düşük kalite işler onları daha fazla mesai yapmaları için zorlamasın. Ben de AI-SDS ile sistem kurarak yani AI'ya yazılımda mühendisliğin ne olduğunu sistematik bir şekilde anlatarak ve ona nasıl yazılım geliştirmesi gerektiğini söyleyerek geliştiricilerin AI ile beraber geliştirme yapabilmelerini hedefliyorum. Bu arada ufak bir bilgi daha vereyim: evet, AI-SDS sistemi tek başına kullanılabilir ancak AI-SDS'yi bir ikinci beyin sistemiyle kullanmanız AI'ın size sağladığı faydayı arttıracaktır çünkü modele istenen veriyi vermiş oluyorsunuz. Neyse lafı fazla uzatmadan konuya gelelim.

## İlk öncelikle AI-SDS nasıl indirilir ve kurulur?

[AI-SDS](https://github.com/OpenSoftware-World/AI-SDS) GitHub reposunu tarayıcınızda açtıktan sonra orada karşınıza "Kod" yazan yeşil bir buton çıkacak; ona tıklayın, ardından "ZIP dosyasını indir" veya "ZIP olarak indir" tarzında bir buton çıkması lazım, ona tıklayın ve AI-SDS'yi bilgisayarınıza indirin. Ardından ZIP'i çıkarın ve AI-SDS'yi hangi dilde kullanmak istiyorsanız o klasörü açın. Türkçe ise "instructions/tr/" klasörüne tıklayın ve AI-SDS'de faydalı gördüğünüz ve kullanmak istediğiniz parçaları alıp nasıl kullanmak istediğinize göre değişebilecek adımlarla bilgisayarınıza kurun.

## AI-SDS neleri içerir ve neleri kurmalıyız?

Yazılım geliştirmeyi sistematik bir şekilde anlatan bir "AGENTS.md" dosyası içerir; bu dosya AI-SDS'nin en önemli bileşenidir, bunu kesinlikle kullanmanızı öneriyorum. "agents" klasöründe ise opencode gibi kodlama ajanlarında kullanabileceğiniz özel yapılandırılmış "Ask" ajanını içerir, yani "ask.md". Eğer AI ajanınızla sadece kod yazmak değil de onu yalnızca soru/cevap şeklinde kullanmak isteyebileceğiniz durumlar için "Ask" ajanını kullanabilirsiniz. Eğer AI ajanınızla ağırlıklı olarak iş yapıyorsanız bunu kurmanıza gerek yok, isteğe bağlı olarak kurabilirsiniz. "commands" klasöründe ise proje için çalıştırılabilir testler oluşturmaktan tutun doküman oluşturma ve incelemeye kadar kullanabileceğiniz özel komutlar mevcuttur; bu komutlarla ekstra bir değişiklik yapmadan sadece komutun adını yazarak ilgili işi AI ajanınıza yaptırabilirsiniz. Örneğin "/docs" AI ajanına doküman oluşturmasını söyler. Eğer bu tarz böyle rutin olabilecek, rutine oturtulabilecek işler yapıyorsanız özel komutları kurmanızı yine aynı şekilde kesinlikle öneriyorum çünkü yazılım geliştirme süreçlerinize oldukça katkı sağlayacaktır. Ve son olarak "skills" klasörüne gelelim :D Yani AI-SDS'nin asıl meyvesini vereceği kısma. Bu klasörde yer alan beceriler sayesinde AI ajanınızın gerekli gördüğü durumlarda ilgili talimatları okuyarak yani kısacası ilgili beceriyi kullanarak o işi daha kaliteli yapmasını sağlayabilirsiniz. Örneğin AI ajanınıza "Bana not almak için 'not-olustur' adında bir skill oluştur." derseniz AI ajanınız "create-skill" becerisini okuyup onu kullanarak sizlere "not-olustur" adında bir beceri oluşturacaktır ve bunu bilgisayarınıza yükleyecektir. Eğer bu tarz böyle spesifik işler için de AI'dan en yüksek verimi almak istiyorsanız özel becerileri de aynı şekilde kesinlikle kurmanızı öneririm.

Yani özetle:

AI-SDS şunları içerir:

* "AGENTS.md" (ana talimatlar) -> kesinlikle kurmalısınız; bu dosya AI-SDS'nin çekirdek yani en önemli kısmını oluşturuyor.
* "agents/Ask" (Soru/Cevap için özel ajan) -> Eğer AI'ya iş yaptırmak dışında çok kullanmıyorsanız bunu kurmanıza gerek yoktur, isteğe bağlıdır.
* Özel komutlar (Rutin işler ve detaylı prompt) -> Eğer AI ile yukarıda bahsedilen rutin işleri hızlıca ama kaliteli çıktı verecek şekilde yaptırmak istiyorsanız bunu kurabilirsiniz ama zorunlu bir kısım değildir.
* Özel beceriler/Skills (İhtiyaca göre kullanılan özel talimatlar) -> Eğer AI ile yukarıda bahsedilen spesifik işlerde AI'dan en yüksek verimi almak istiyorsanız kesinlikle kurmalısınız; AI-SDS'nin en önemli kısımlarından birisini oluşturur.

## Peki AI-SDS nasıl kurulur?

İlk başlıkta da bahsettiğimiz gibi AI-SDS'yi indirip bir klasöre çıkartmanız gerekiyor. Ardından kullandığınız AI Harness'a (AI aracına) göre AI-SDS içeriklerini ilgili dosyalara yerleştirmeniz lazım. Ben Linux Mint kullanıyorum ve AI Harness olarak ise opencode kullanıyorum, bu yüzden "/home/user_name/.config/opencode/..." yolunu kullanacağım. AGENTS.md'yi bu klasörün içine bırakın. Ardından agents klasörünü olduğu gibi opencode klasörünün içine atın ve aynı işlemi diğer klasörler için de uygulayın. (Not: ayar dosyalarınızın içinde önemli veriler ve kaybolmaması gereken projeler olabilir; her ihtimale karşı kontrol ediniz.)

## AI-SDS hangi işletim sisteminde ve hangi araç ile test edildi?

Bu konuda dürüst olacağım: AI-SDS'yi yalnızca bir Linux dağıtımı ve OpenCode ile test ettim; başka AI Harness'lar üzerinde çalıştığını doğrulamadım ancak merak etmeyin, ilerleyen zamanlarda gerekli doğrulamaları da yapacağım.

## AI-SDS kurulumu bitti peki ya bunu nasıl kullanacağız?

AI-SDS kurulumunu tamamladıysanız artık önemli bir eşiği atlattınız demektir; şimdi sizin için en önemli olan şey artık nasıl kullanılması gerektiğidir. OpenCode'u açın ve kullandığınız AI modelinden bir yazılım yapmasını isteyin; "Bana Flask kullanarak insanların not tutabileceği basit bir web app oluştur." misal bu metni gönderin ve AI ajanı işi bitirince siz de AGENTS.md'ye uyup uymadığını denetleyin. Diyelim ki uymadı, AI'ya uyması için talimat verin; bunu özellikle belirtin, AI-SDS'nin artık sizlere somut bir katkı sağlaması gerekiyor. İkinci olarak ise özel komutlardan birisini deneyin; misal "/review" ile projenizi inceletin ve sizin onayınız ile beraber bir REVIEW.md dosyasına kaydetmesini isteyin. Ardından incelemeyi okuyun, orada projeniz için faydalı olabilecek pek çok sayıda değerli bilgiye ulaşacaksınız. Ve gel gelelim özel becerilere; bunu kullanmak için örneğin AI ajanınıza "Bana AI ajanlarının not almasını kolaylaştırmak için not-olustur adında bir skill oluştur." bunu söyleyin ve ardından "create-skill" becerisini kullanarak AI ajanı sizlere güzel bir not oluşturma becerisini oluşturup bilgisayarınıza yükleyecektir.

## AI-SDS ile yazılım geliştirmek

AI-SDS'yi kurdunuz ve denediniz, daha doğrusu artık AI-SDS'yi olabildiğince iyi bir şekilde anladınız; bu çok güzel bir şey. Artık AI-SDS'yi kullanarak yazılım geliştirebiliriz. İster 0'dan başlayın isterseniz de var olan bir projeniz üzerinden devam etmek istiyor olun, hiç fark etmez; AI-SDS bu durumlar için özel olarak tasarlandı. Güzel, işe yarar bir fikir bulun ve onu güzel bir şekilde açıklayıp AI ajanınıza sunun; misal "Bana C/C++ ile Windows'ta kullanılabilecek bir not defteri yapmanı istiyorum." diyin ve 0'dan yazılım geliştirmeye başlayın. Veya "Bu projemde hata düzeltmeleri yapmak ve güvenlik açığı kapatmak istiyorum, bana bu konuda yardımcı olabilir misin?" bunu söyleyerek ise zaten mevcut olan bir projeniz üzerinden devam edebilirsiniz. AI-SDS ile yazılım geliştirirken bol keyif almanızı umuyorum; umarım AI-SDS sizin için keyifli bir ürün haline gelir.

## AI-SDS'yi yazılımlarımıza yani iş süreçlerimize entegre etmek

AI-SDS ile yazılım geliştirmeyi de anladığımıza göre artık AI-SDS'yi iyice hayatımıza entegre etmenin vakti geldi. Bir projenizin ana dizinine gidin ve orada terminali açıp örneğin "opencode" yazın; tabii opencode kullanıyorsanız yapın. Bu arada ilerleyen zamanlarda AI araçları hakkında bir blog gönderim de olabilir ancak buna söz veremem. Neyse asıl konuya gelelim: opencode'u açın ve AI ile ne yapmak istiyorsanız onu açıklayın ve AI'dan yapmasını isteyin; iş tamamlanınca kontrol edin ve eğer uygun görürseniz onu yayımlayın. İşte bu kadar basit :D AI-SDS'ye alışmanın en iyi yolu onu olabildiğince fazla bir şekilde kullanmaktır.

## İkinci beyin olayına bir geri dönüş yapalım

AI-SDS'nin ne kadar faydalı olabileceğine değindik ancak bu faydayı arttırmanın güzel bir yolu daha var: tabii ki de ikinci beyin kurmak. İkinci beyin kısacası sizin konuşma tarzınızı/çalışma tarzınızı/ilgi alanlarınızı ve sizinle alakalı daha birçok şeyi kaydedebilmeniz ve AI ajanına faydalanması için referans olarak gösterebileceğiniz bir sistemdir. Önceki blog gönderimde olduğu gibi ben, [avenoxbeyin](https://github.com/avenoxai/avenoxbeyin) ikinci beyin sistemini kullanmanızı öneriyorum çünkü sizlere faydalı olabilecek hazır bir şablon sunuyor ve AI ajanınıza bunu kurmasını söylemek oldukça kolay: "https://github.com/avenoxai/avenoxbeyin bunu bu klasöre kurar mısın" bu promptu yapıştırın ve AI ajanınız sizin için ikinci beyin sistemini hızlıca kursun.

## Kapanış

Öncelikle şunu söylemekte fayda var: bu bir reklam vs. değildir; amacım her zaman olduğu gibi deneyimlerimi, düşüncelerimi ve faydalı olabileceğini düşündüğüm bilgileri aktarmak için bir blog yazmak istedim, bu da başka bir blog konum oldu.

Bakmanızı önerdiğim bağlantılar:

* [AI-SDS](https://opensoftware-world.com/AI-SDS/)
* [avenoxai youtube](https://www.youtube.com/@avenoxai)
* [avenoxai github](https://github.com/avenoxai)
* [Maymun Aklı](https://www.youtube.com/@MaymunAkli)

Bunları AI'yı gerçekten kullanan ve ilgilenen insanlardan da, AI kullanımı hakkında yararlı içerik üreten insanlardan da dinlemenizi ve bakmanızı öneriyorum. Dediğim gibi reklam değil; amacım deneyimlerimi ve tecrübelerimi ön plana çıkartmak ve bu kanalların bana gerçekten çok büyük bir katkısı oldu.