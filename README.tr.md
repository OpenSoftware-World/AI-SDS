# AI-SDS (Yapay Zekâ Destekli Yazılım Geliştirme Sistemi)

[English](README.md) |
[Türkçe](README.tr.md) |
[Deutsch](README.de.md) |
[Español](README.es.md) |
[Français](README.fr.md) |
[Italiano](README.it.md) |
[Svenska](README.sv.md) |
[Nederlands](README.nl.md) |
[Dansk](README.da.md) |
[Suomi](README.fi.md) |
[Gaeilge](README.ga.md) |
[Norsk bokmål](README.nb.md) |
[Português](README.pt.md) |
[Português (Brasil)](README.pt-BR.md) |
[日本語](README.ja.md) |
[한국어](README.ko.md) |
[简体中文](README.zh-CN.md)

## Bu proje nedir?

Bu, çeşitli yapay zekâ destekli kodlama araçlarının yardımıyla "vibe coding" yaklaşımını kullanarak uygulama geliştiren (veya geliştirmeyi düşünen) kişilere ya da kendi projelerinde belirli görevler için yapay zekâdan yararlanmak isteyen geliştiricilere bu yapay zekâ araçlarını kolayca kullanmalarında yardımcı olmak için tasarlanmış talimat setleridir.

## Projenin amacı

Daha sistematik ve doğru mimari kararlarla karakterize edilen, yapay zekâ destekli kodlama araçlarını kullanarak yazılım geliştirmektir.

## Bu projedeki hedefim nedir?

Yapay zekâ destekli kodlama araçlarını kullanarak yazılım geliştirmek isteyen geliştiricilerin ve kişilerin işini kolaylaştırmak; aynı zamanda insanları bu projeye katkıda bulunmaya ve bu projeyi seçmeye teşvik eden bir sistem oluşturmak.

## Benim bakış açımdan değeri nedir?

Birkaç ay önce, yazılım geliştirme süreçlerinde yapay zekâ kullanımını pek benimsemeyen biriydim ve bir ölçüde hâlâ öyle hissediyorum. Buna rağmen bu zorluğu ele almak için bir proje geliştirmek istedim. Amacım, daha sistematik ve yazılım geliştirme iş akışlarıyla daha iyi uyumlu talimat setleri oluşturarak yapay zekâ modellerinin yazılım geliştirmeyi daha derinlemesine anlamasına yardımcı olmak ve nihayetinde daha yüksek kaliteli yazılım ürünlerinin ortaya çıkmasını sağlamaktı.

## Hangi araçlar üzerinde test yaptım?

Şu ana kadar yalnızca "opencode" üzerinde testler yaptığımı ve her zamankinden daha iyi sonuçlar görmeye başladığımı söyleyebilirim.

## Dikkat edilmesi gereken noktalar / olası riskler

* Bu talimat setlerini kullanmaya başlamadan önce, kendi geliştirme süreçlerinizle uyumlu olup olmadığını ve özel ihtiyaçlarınızı karşılayıp karşılamadığını lütfen doğrulayın. Bu proje şu anda iş akışınıza uygun değilse, daha fazla geliştirilmesine katkıda bulunmayı düşünebilirsiniz.
* Bu talimatların her zaman %100 doğru sonuç vereceğini varsaymamalısınız; yapay zekânın sağladığı çıktıyı doğrulamanızı öneririm.
* Bu talimatları farklı yapay zekâ modelleri üzerinde de test edebilirsiniz. Bulgularınızı, özellikle hangi modellerin en doğru sonuçları ürettiğini paylaşmanız bu depoyu birlikte geliştirmemiz için değerli bir katkı olacaktır.

## Neleri içerir?

Talimat setleri, tıpkı AI-SDS web sitesinde olduğu gibi 17 dilde mevcuttur. Her dil aynı içerik dosyalarını kullanır. (Örneğin: `instructions/tr/`, `instructions/en/`, `instructions/de/`, `instructions/fr/` vb.)

* Kodlama ajanları için sistematik kurallar tanımlayan `AGENTS.md` dosyası.
* Açık kaynaklı bir projeyi incelemenize ve eksiklerini belirlemenize olanak tanıyan `commands/review.md` komutu.
* Projeniz için dokümantasyon oluşturmanızı sağlayan `commands/docs.md` komutu.
* `commands/create-test`, projeleriniz için çalıştırılabilir testler oluşturmak için kullanılır.
* `commands/run-test`, projelerinizin mevcut testlerini çalıştırır ve sonuçları raporlar.
* `agents/` klasörü on bir ajan içerir: işi planlayan ve dağıtan bir birincil `orchestrator` ajanı, salt-okunur bir `ask` ajanı (tüm eylem izinleri reddedilir, yalnızca soruları yanıtlar) ve dokuz uzman alt ajan: `debugger`, `designer`, `developer`, `documenter`, `release-engineer`, `researcher`, `reviewer`, `security-auditor` ve `tester`.
* Ve çeşitli ihtiyaçlar için yeniden kullanılabilir olacak şekilde tasarlanmış yetenekler.

## Nasıl kullanırım?

* Dil klasörünüzü seçin: Türkçe için `instructions/tr/`, İngilizce için `instructions/en/`, Almanca için `instructions/de/` veya Fransızca için `instructions/fr/` (AI-SDS web sitesinde belirtildiği gibi 17 farklı dilde mevcuttur.).
* Bir Linux dağıtımı kullanıyorsanız ".config/opencode" dizinine gidin ve seçtiğiniz dil klasöründeki `AGENTS.md` dosyasını oraya kopyalayın.
* Özel komutlar için ".config/opencode/commands" dizinine gidin ve özel komutlarınızı oraya kopyalayın.
* Ajanlar ve yetenekler için seçtiğiniz dil klasöründeki `agents/` ve `skills/` klasörlerini ".config/opencode" içine kopyalayın.

## Yıldız Geçmişi

<a href="https://www.star-history.com/?repos=OpenSoftware-World%2FAI-SDS&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
   <img alt="Yıldız Geçmişi Grafiği" src="https://api.star-history.com/chart?repos=OpenSoftware-World/AI-SDS&type=date&legend=top-left" />
 </picture>
</a>
