---
title: Vibe code nedir?
description: AI ile yazılım yapmanın ne demek olduğunu kısacası vibe code kavramınının ne olduğunu anlatıyorum.
date: 2026-12-05
time: 17:13:34
tags: AI, Yapay zekâ, AI destekli kod yazma, Vibe code, Vibe coding
author: OpenSoftware-World
lang: tr
draft: false
---

Eskiden insanlar kod yazmak veya bir proje geliştirmek istedikleri zaman öncelikle planlama yaparlardı. Ardından bu projenin nasıl olması gerektiği hakkında fikir yürüterek projeyi geliştirmeye başlarlardı. Yani kısacası eskiden olay şuydu:

* **Fikir bul -> Planlama yap -> Nasıl olmalı sorusuna cevap ver -> Geliştirme aşaması -> Ürünleştirme aşaması**

Ancak son yıllarda AI modellerinin ve AI Harness'ların (AI'ya bilgisayarınızda iş yaptırmak için kullanılan araçlar) gelişmesiyle beraber insanlar artık AI ile kodlama yapmaya, proje geliştirmeye yöneldi. Yani olay şuna döndü:

* **İyi bir AI sistemi kur (Örnek: AI-SDS + İkinci Beyin) -> Fikir bul -> İyi bir prompt yaz, yani AI'ya ne yapması gerektiğini açıkla -> Ardından AI ürünü geliştirsin -> Sen de son kontrolleri yap ve yayımla**

Ve tabii ki de böylelikle hayatımıza yeni bir kavram girmiş oldu: **Vibe code**

## Vibe code veya Vibe coding nedir?

Kısacası hissederek kodlama, yani en azından ben öyle biliyorum. Ancak neyi ifade ediyor diye soracak olursanız AI'ya proje yaptırma anlamına gelir. Bakın, burada olay farklı. Yani AI'ya proje yaptırmakla AI ile geliştirme yapmanın arasında ince bir fark vardır. AI ile proje yaparsanız vibe coding yapmış olursunuz. AI ile beraber geliştirme yaparsanız kendi projeniz üzerinde çalışmış/geliştirme yapmış olursunuz.

## Vibe code'u öğrendik, peki ya vibe code nasıl yapılır?

Vibe code yapmak istiyorsanız size verebileceğim en iyi tavsiye şudur: Hemen başlamayın. Bunun yerine yazılım ve teknik jargonu öğrenin. Kısacası yazılımla ilgilenenlerin konuştuğu kavramları ve anlamlarını öğrenin, kendinizi teknik konularda geliştirin. En önemlisi ise temel düzeyde de olsa bir İngilizceniz olmalı. Bunları yaptıktan sonra veya bunları hayatınıza kattıktan sonra ilk iş kendiniz için uygun bir AI Harness (AI aracı) seçiniz. Ben [OpenCode](https://opencode.ai/) kullanıyorum ve size de OpenCode'u tavsiye ederim. Çünkü açık kaynak olmasının yanı sıra geniş bir eklenti mağazası ve topluluğu var. İhtiyacınıza uygun olan eklentileri kurabiliyorsunuz. Ayrıca istediğiniz AI model sağlayıcısını da ekleyip entegre edebiliyorsunuz. AI aracı seçtikten sonra yapmak istediğiniz iş/görev için en uygun modeli seçiniz. Sadece fiyat olarak demiyorum, yapmak istediğiniz işi en iyi yapan modeli seçmelisiniz. Model konusunda bir model tavsiyesi veremem ancak "DeepSeek", "Claude", "GPT" modellerini incelemeniz ve araştırmanız üzerinde bir tavsiye verebilirim.

## Vibe code yapmaya başlarken

Yukarıdaki adımları ve yapılması gerekenleri yaptıysanız artık vibe code yapmaya büyük ölçüde hazırsınız demektir. İlk öncelikle bir proje fikri bulunuz. Ardından fikrinizi detaylandırınız. Bunu AI'ya güzelce açıkladıktan sonra AI'ya projeyi yaptırınız. Ancak proje bittikten sonra kodu okuyup veya testleri çalıştırıp projeyi bizzat kendinizin kontrol etmesini ve denemenizi öneriyorum. Bu sayede kritik hataları veya kötü duran kısımları düzeltebilirsiniz.

## Çıktı kalitesini artırmak mümkün mü?

Tabii ki de. Öncelikle [AI-SDS](https://opensoftware-world.com/AI-SDS/) talimatlarını kurmanızı tavsiye ederim. AI-SDS, AI ile vibe code veya bir proje üzerinde geliştirme yaparken AI'ın dikkat etmesi gereken yerleri, yazılım geliştirirken uyması gereken talimatları yazılımın mühendislik tarafına uygun bir şekilde anlatır. AI-SDS veya benzeri bir sistem kurduktan sonra verebileceğim bir tavsiye daha var: Mutlaka "İkinci Beyin" sistemini kurunuz. İkinci Beyin, AI'ya sizi en iyi şekilde tanıtır ve bunu sizin AI ile konuşurken verdiğiniz, dikkat ettiğiniz yerleri kaydederek yapar. Bu arada merak etmeyin, yakın bir zamanda İkinci Beyin olayını detaylı bir şekilde açıklayan bir blog yazım da olacaktır. Peki, İkinci Beyin için ne kullanmanızı tavsiye ederim? Tabii ki de [avenoxai](https://github.com/avenoxai) tarafından geliştirilmiş olan [avenoxbeyin](https://github.com/avenoxai/avenoxbeyin) sistemini tavsiye ederim. Kurulumu da oldukça basit: "https://avenox.io/beyin.md adresini oku. Bu klasöre ikinci beynimi kur. Mevcut kurulum varsa notlarımı koruyarak güncelle. Gerekli indirme ve kurulum adımlarını sen yap. Sonunda örnek bir bilgiyi kaydedip yeni oturumda geri okuyarak birlikte doğrulayalım." Bu promptu AI ajanınıza gönderdikten sonra kurulumu AI ajanınız üstlenecektir. Ardından size bir takım sorular sorarak verdiğiniz cevapları "İkinci Beyin" sistemine kaydederek bunları daha sonra kullanabilmeniz için sabit diskinizde tutacaktır.

## Kapanış

AI hızla gelişirken ben de AI-SDS ile insanların AI ile daha rahat vibe code yapabilmesini veya projeleri üzerinde çalışabilmelerini amaçladım ve bu yüzden de [AI-SDS](https://opensoftware-world.com/AI-SDS/)'yi geliştirdim. Bu arada şunu da belirtmekte fayda var: Bu bir reklam vs. değildir. Ben kendi hayat tecrübeme göre ve deneyimlerime göre vibe code'u anlatmak istedim. [avenoxai](https://www.youtube.com/@avenoxai) YouTube kanalına da bakabilirsiniz. (Benim kanalım vs. değildir. Avenox ile bir alakam yoktur ancak videolarını, projelerini vs. sevdiğim için tavsiye etmek istedim.)