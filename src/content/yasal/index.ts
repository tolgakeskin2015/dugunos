import { COMPANY, companyLines } from "@/lib/company";
import { REVIEW_WINDOW_DAYS } from "@/lib/reviews";

/**
 * Yayındaki yasal metinler. Metin koddadır, çünkü üyelerin onay kaydı metnin sürümüyle (LEGAL_VERSION) eşleşir ve eski sürümler git geçmişinde kalır.
 * Kural: yalnızca sitenin gerçekten yaptığı şey yazılır. Yeni bir veri, çerez, tedarikçi ya da ücret eklenince ilgili metin de aynı değişiklikte güncellenir.
 */
export type LegalText = { slug: string; title: string; summary: string; body: string };

const C = COMPANY;
const IDENTITY = companyLines().map((x) => `- **${x.label}:** ${x.value}`).join("\n");

const RIGHTS = `Kanun'un 11. maddesi uyarınca verinizin işlenip işlenmediğini öğrenebilir, bilgi isteyebilir, düzeltilmesini, silinmesini veya yok edilmesini talep edebilir, verinin kimlere aktarıldığını sorabilir, otomatik analiz sonucu aleyhinize çıkan bir sonuca itiraz edebilir ve zarara uğradıysanız giderilmesini isteyebilirsiniz.

Başvurunuzu [${C.email}](mailto:${C.email}) adresine hesabınızda kayıtlı e-postanızdan ya da yukarıdaki posta adresine ıslak imzalı dilekçeyle gönderebilirsiniz. Başvuruda ad soyadınız, T.C. kimlik numaranız (yabancıysanız uyruğunuz ve pasaport veya kimlik numaranız), tebligat adresiniz, varsa telefon ve e-postanız ile talebinizin konusu bulunmalıdır.

Başvurunuzu en geç 30 gün içinde ücretsiz sonuçlandırırız; işlem ayrıca bir maliyet gerektirirse Kurul'un belirlediği tarifedeki ücret istenebilir. Yanıtımızı yeterli bulmazsanız veya süresinde yanıt alamazsanız Kişisel Verileri Koruma Kurulu'na şikâyette bulunabilirsiniz.`;

const PROVIDERS = `| Hizmet sağlayıcı | Ne için | Verinin bulunduğu yer |
| --- | --- | --- |
| Supabase | Veritabanı ve dosya saklama | Almanya (Frankfurt) |
| Cloudflare | Sitenin yayını ve güvenliği, gelen e-postaların yönlendirilmesi, destek sohbetindeki yapay zekâ yanıtları | Almanya ve Cloudflare'in dünya genelindeki merkezleri |
| Resend | Bildirim ve yanıt e-postalarının gönderimi | İrlanda ve ABD |
| Google (Firebase) ve Apple | Telefon uygulamasında izin verdiyseniz bildirimi telefonunuza ulaştırmak | ABD ve şirketlerin dünya genelindeki merkezleri |

Bu sağlayıcıların sunucuları Türkiye dışındadır. Hizmeti kullandığınızda verileriniz bu ülkelere aktarılır; aktarımda Kanun'un yurt dışına aktarımı düzenleyen 9. maddesi uygulanır.`;

export const LEGAL_TEXTS: LegalText[] = [
  {
    slug: "kvkk-aydinlatma-metni",
    title: "KVKK Aydınlatma Metni",
    summary: "Hangi kişisel verilerinizi, neden işlediğimiz, kimlerle paylaştığımız, ne kadar sakladığımız ve haklarınız.",
    body: `Bu metin; site ziyaretçilerini, çift hesabı kullananları, işletme hesabı kullananları ve bize yazan kişileri 6698 sayılı Kişisel Verilerin Korunması Kanunu ("Kanun") uyarınca bilgilendirmek için hazırlandı. Bir düğüne davetliyseniz [Misafirler İçin Aydınlatma Metni](/yasal/misafir-aydinlatma-metni) sizin içindir.

## Veri sorumlusu
${IDENTITY}

## Verilerinizi nasıl topluyoruz
Verileri; üyelik, teklif, randevu ve destek formlarına yazdıklarınızdan, yüklediğiniz dosyalardan, hesabınızı kullanırken oluşan kayıtlardan ve sizi davet eden eşiniz, ailenizden bir üye, düğün planlayıcınız ya da çalıştığınız işletmeden elektronik ortamda toplarız.

## Hangi veriyi, neden işliyoruz
| Veri | Amaç | Hukuki sebep |
| --- | --- | --- |
| Ad, soyad, e-posta, telefon, şifrenin geri çevrilemeyen özeti | Hesap açmak, giriş yapmanızı sağlamak, size ulaşmak | Sözleşmenin kurulması ve ifası (m. 5/2-c) |
| Düğün tarihi, şehir, bütçe, harcama, görev, not, misafir listesi, takı ve hediye kaydı, davetiye ve düğün sitesi içeriği | Planlama araçlarını size ve yetki verdiğiniz kişilere sunmak | Sözleşmenin ifası (m. 5/2-c) |
| Teklif talebi, teklif, mesaj, rezervasyon, sözleşme ve ödeme kaydı | Çift ile işletmenin anlaşmasını ve takibini sağlamak | Sözleşmenin ifası (m. 5/2-c) |
| İşletme unvanı, vergi numarası, adres, yetkili kişi, faaliyet belgesi | İşletmeyi doğrulamak, profilini yayımlamak | Hukuki yükümlülük (m. 5/2-ç), sözleşmenin ifası (m. 5/2-c) |
| Değerlendirme, puan ve işletmenin yanıtı | Gerçek müşteri deneyimini yayımlamak, sahte yorumu önlemek | Hukuki yükümlülük (m. 5/2-ç), meşru menfaat (m. 5/2-f) |
| Destek sohbeti, e-posta yazışması, şikâyet ve itiraz | Sorunuzu yanıtlamak, uyuşmazlığı çözmek | Sözleşmenin ifası (m. 5/2-c), hakkın korunması (m. 5/2-e) |
| IP adresi, tarayıcı bilgisi, giriş ve işlem kayıtları, hata kayıtları | Hesap güvenliği, kötüye kullanımı önleme, arızayı giderme | Hukuki yükümlülük (m. 5/2-ç), meşru menfaat (m. 5/2-f) |
| Telefon uygulaması kullanıyorsanız bildirim adresi, telefonun türü (Android veya iPhone) ve uygulama sürümü | İzin verdiyseniz bildirim göndermek | Sözleşmenin ifası (m. 5/2-c) |
| Davet edilen işletmenin adı, yetkilisi, e-postası, telefonu | İşletmeyi DüğünOS'a davet etmek, ret bildirimini uygulamak | Meşru menfaat (m. 5/2-f) |
| Üye olmayan firmanın adı, adresi, sabit telefonu, web sitesi ve genel e-postası | Çiftlerin bölgelerindeki düğün firmalarını bulması | Meşru menfaat (m. 5/2-f), ayrıntı [Firma rehberi](#firma-rehberi) bölümünde |
| Hizmet aldığınız işletmenin sizi davet ederken yazdığı ad, telefon ve e-posta | Daveti hazırlamak, istenirse e-postayla iletmek, ret bildirimini uygulamak | Meşru menfaat (m. 5/2-f) |
| Kampanya iletisi izni | İzin verdiyseniz duyuru göndermek | Açık rıza (m. 5/1), [onay metni](/yasal/ticari-ileti-onay-metni) |
| Analitik ve pazarlama tercihi, geldiğiniz kaynak | İzin verdiyseniz kaynağı hatırlamak | Açık rıza (m. 5/1), [Çerez Politikası](/yasal/cerez-politikasi) |

Sağlık, din veya biyometrik veri gibi özel nitelikli veri istemeyiz. Not, mesaj ve dosyalara bu tür bilgiler yazmamanızı rica ederiz.

## Firma rehberi
DüğünOS üyesi olmayan firmaları da "Henüz DüğünOS üyesi değil" etiketiyle listeleriz. Bilgileri firmalardan değil, herkese açık harita verisi yayımlayan [Overture Maps Foundation](https://overturemaps.org) kaynağından alırız; bu verinin katkıcıları arasında Meta, Microsoft ve Foursquare bulunur. Yalnızca iş yerinin adı, hizmet türü, adresi, sabit ya da kurumsal telefonu, web sitesi ve info@ gibi genel e-posta adresi yer alır. Cep telefonu ve kişiye ait e-posta alınmaz, fotoğraf ve yorum kopyalanmaz.

Bir çift üye olmayan bir firmadan teklif isterse talep, firma hesabını açıp onaylanınca ona iletilir. Bu arada firmaya kurumsal telefonundan ya da genel e-postasından haber verebiliriz; bu haberde çiftin adı ve iletişim bilgisi yer almaz. Firma kaydını kaldırdıysa ya da ileti almak istemediğini bildirdiyse haber verilmez.

Firma size aitse kaydın sayfasındaki "Kaydımın kaldırılmasını istiyorum" bölümünden üye olmadan kaydı kaldırabilirsiniz; kayıt hemen yayından kalkar. Yanlış bilgi için aşağıdaki başvuru yollarını kullanabilirsiniz. Kaldırılan kaydın bilgileri 30 gün sonra silinir, yalnızca yeniden listelenmesini önleyen ve firmayı açıkça göstermeyen bir özet kalır. Kaynakta artık bulunmayan firma, rehber yenilendiğinde silinir.

## Kimlerle paylaşıyoruz
- **Eşiniz ve davet ettikleriniz:** Ortak plan eşinizle paylaşılır. Aile üyeleri ve planlayıcı yalnızca sizin seçtiğiniz bölümleri görür. Özel notlarınız ve özel harcamalarınız yalnızca size görünür.
- **İşletmeler:** Teklif istediğinizde ihtiyacınız ve düğün bilgileriniz ilgili işletmelere gider. Telefon ve e-postanız, siz bir teklifi kabul edene kadar gösterilmez. Randevu bağlantısından yazdıklarınız doğrudan o işletmeye iletilir. Bir işletmenin davetiyle katılırsanız o işletme yalnızca adınızı ve daveti kabul ettiğinizi görür.
- **Herkes:** Onaylı işletme profilleri, firma rehberi kayıtları, yayımlanan değerlendirmeler (ad ve soyadın baş harfi) ve yayımlanmasını istediğiniz düğün hikâyeleri herkese açıktır.
- **Yetkili kurumlar:** Mevzuatın zorunlu kıldığı hâllerde mahkeme, savcılık ve kamu kurumları.
- **Hizmet sağlayıcılarımız:** Aşağıdaki tabloda yazılı şirketler, yalnızca bize hizmet vermek için.

Verilerinizi satmayız ve reklam şirketleriyle paylaşmayız.

## Hizmet sağlayıcılar ve yurt dışı
${PROVIDERS}

## Yapay zekâ
Destek sohbetinde yazdığınız mesajlar yanıt hazırlanması için Cloudflare'in yapay zekâ hizmetinde işlenir. Adınız ve e-postanız bu hizmete ayrıca eklenmez; bu yüzden mesaja kimlik, kart veya şifre bilgisi yazmayın. Dilediğinizde sohbeti ekibimize aktarabilirsiniz. Hakkınızda yalnızca otomatik sistemle karar verilmez.

## Telefon uygulaması
Uygulama siteyle aynı hesabı ve aynı verileri kullanır. Bildirim izni isteğe bağlıdır; telefonunuzun ayarlarından ya da panelinizdeki Ayarlar sayfasından kapatabilirsiniz. Bildirimde yalnızca kısa bir başlık bulunur, tutarlar yazılmaz. Misafir eklerken telefon rehberini açarsanız rehberinizin tamamına erişmeyiz, yalnızca seçtiğiniz kişilerin adı ve telefonu listenize yazılır. Düğün günü akışınız ve anlaştığınız firmaların telefonları internet yokken görebilmeniz için telefonunuzda saklanır, çıkış yaptığınızda silinir. Uygulamada analitik ve pazarlama çerezi kullanılmaz.

## Ne kadar saklıyoruz
| Kayıt | Süre |
| --- | --- |
| Hesap, plan, misafir listesi, davetiye | Hesabınız açık kaldığı sürece. Hesabınızı kapatıp silme istediğinizde en geç 30 gün içinde silinir |
| Oturum kaydı | 30 gün. Telefon uygulamasını kullandıkça uzar |
| Telefon bildirim adresi | Çıkış yaptığınızda, hesabınızı kapattığınızda veya uygulamayı sildiğinizde silinir |
| Destek sohbeti | Son mesajdan sonra 180 gün |
| Teknik hata kaydı | 60 gün |
| İşlem kayıtlarındaki IP adresi | 2 yıl |
| Teklif, rezervasyon, sözleşme, ödeme ve şikâyet kaydı | İlişkinin sona ermesinden sonra 10 yıl (genel zamanaşımı ve ticari defter süresi) |
| Kampanya iletisi izni ve ret kaydı | İznin sona ermesinden sonra 3 yıl |

Ortak planı kullanan eşinizin hesabı açıksa ortak plan silinmez, sizin hesabınız ve kişisel bilgileriniz silinir. Süresi dolan veri silinir, yok edilir veya kimliğinizle ilişkilendirilemez hâle getirilir.

## İşletmelerin kendi müşteri kayıtları
İşletmeler paneline kendi müşterilerini de kaydeder. Bu kayıtların veri sorumlusu ilgili işletmedir; DüğünOS yalnızca onun adına saklayan veri işleyendir. Bu veriler için başvurunuzu önce işletmeye yapmanız gerekir; bize yazarsanız işletmeye yönlendiririz.

## Haklarınız ve başvuru
${RIGHTS}

Hesabınız varsa Ayarlar bölümünden verilerinizi indirebilir ve hesabınızı kapatıp silme talebi açabilirsiniz.`,
  },
  {
    slug: "misafir-aydinlatma-metni",
    title: "Misafirler İçin Aydınlatma Metni",
    summary: "Bir düğüne davetliyseniz katılım yanıtınız, mesajınız ve fotoğraflarınızın nasıl işlendiği.",
    body: `Size gönderilen davetiye bağlantısı DüğünOS üzerinde çalışır. Bu metin, 6698 sayılı Kanun uyarınca davetlileri bilgilendirir.

## Veri sorumlusu
${IDENTITY}

Davetli listesini evlenen çift hazırlar ve kendi düğünü için kullanır. DüğünOS bu bilgileri davetiye ve katılım hizmetini sunmak için saklar.

## Hangi veriler, neden
- **Çiftin yazdıkları:** adınız, varsa telefonunuz ve e-postanız, davetli grubunuz, masanız. Davetiyenizi hazırlamak ve düğünü planlamak için.
- **Sizin yazdıklarınız:** katılım yanıtınız, kişi sayısı, yemek tercihi, notunuz, anı defteri mesajınız ve yüklediğiniz fotoğraflar. Çifte iletmek için.
- **Teknik kayıt:** davetiyenin açıldığı zaman ve kötüye kullanımı önlemek için kısa süreli IP sayacı.

Veriler elektronik ortamda toplanır. Hukuki sebep, sizin temel haklarınıza zarar vermemek kaydıyla çiftin düğününü düzenlemesindeki ve hizmetin güvenle sunulmasındaki meşru menfaattir (m. 5/2-f). Sağlık bilgisi, hastalık veya alerji gibi özel nitelikli bilgileri forma yazmayın, çifte doğrudan söyleyin.

## Kimler görür
Yanıtınızı çift ve çiftin yetki verdiği aile üyeleri veya planlayıcı görür. Masa ve yemek düzeni için gereken liste, çift isterse mekânla paylaşılabilir. Anı defteri mesajı ve fotoğraflar çift onayladıktan sonra düğün sayfasında diğer davetlilere görünebilir. Verileriniz pazarlama için kullanılmaz.

## Hizmet sağlayıcılar ve yurt dışı
${PROVIDERS}

## Saklama
Bilgileriniz çiftin hesabı açık kaldığı sürece saklanır. Çift sizi listeden çıkarırsa veya hesabını silerse bilgileriniz de silinir. Tek bir mesajın ya da fotoğrafın kaldırılmasını çiftten veya bizden isteyebilirsiniz.

## Başkasının fotoğrafını yüklüyorsanız
Yalnızca paylaşma hakkınız olan fotoğrafları yükleyin. Fotoğrafta görünen biri kaldırılmasını isterse bize yazması yeterlidir.

## Haklarınız ve başvuru
${RIGHTS}`,
  },
  {
    slug: "cerez-politikasi",
    title: "Çerez Politikası",
    summary: "Sitenin cihazınıza kaydettiği çerezler, süreleri ve tercihlerinizi nasıl değiştireceğiniz.",
    body: `Çerez, ziyaret ettiğiniz sitenin tarayıcınıza kaydettiği küçük bir dosyadır. Tarayıcı deposu da (localStorage) benzer şekilde çalışır. DüğünOS'ta reklam çerezi veya üçüncü taraf ölçüm aracı yoktur.

## Zorunlu olanlar
Bunlar olmadan site çalışmaz ya da istediğiniz işlem yapılamaz; bu yüzden izin gerekmez.

| Ad | Ne yapar | Süre |
| --- | --- | --- |
| dos_session | Giriş yapmış kalmanızı sağlar | 30 gün |
| dos_cookie_pref | Çerez tercihinizi hatırlar | 180 gün |
| dos_biz | Birden çok işletmeniz varsa hangisini açtığınızı hatırlar | Tarayıcı kapanana kadar |
| dos_destek | Başlattığınız destek sohbetini sürdürür | 30 gün |
| Düğün sitesi giriş çerezi | Şifreli bir düğün sayfasında kodu yeniden sormaz | 90 gün |
| Araç kayıtları (tarayıcı deposu) | Ücretsiz araçlara yazdığınız bütçe veya tasarımı yalnızca sizin cihazınızda tutar | Siz silene kadar |

## İzninize bağlı olanlar
| Ad | Ne yapar | Süre |
| --- | --- | --- |
| dos_kaynak (tarayıcı deposu, analitik) | Siteye hangi kaynaktan geldiğinizi hatırlar; üye olursanız kaynağın sayımında kullanılır | 30 gün |

Pazarlama çerezi şu anda kullanılmıyor. İleride eklenirse bu sayfa güncellenir ve yalnızca izin verdiyseniz çalışır.

## Çerezsiz ziyaret sayımı
Hangi kaynaktan kaç ziyaret geldiğini günlük toplam olarak sayarız. Bu sayım cihazınıza bir şey kaydetmez ve sizinle eşleştirilmez.

## Videolar
Bazı işletme profillerinde YouTube veya Vimeo videosu bulunur. Videoları bu şirketlerin gizliliği artırılmış oynatıcılarıyla gösteririz; yine de video bulunan bölüm yüklenince bu şirketler IP adresinizi alır, oynattığınızda kendi kayıtlarını tutabilir.

## Tercihinizi değiştirme
[Çerez Tercihleri](/cerez-tercihleri) sayfasından izninizi dilediğiniz zaman verebilir veya geri alabilirsiniz. Tarayıcınızın ayarlarından da bütün çerezleri silebilirsiniz; zorunlu çerezleri silerseniz oturumunuz kapanır.

Kişisel verilerinizle ilgili diğer bilgiler [KVKK Aydınlatma Metni](/yasal/kvkk-aydinlatma-metni) sayfasındadır.`,
  },
  {
    slug: "kullanim-kosullari",
    title: "Kullanım Koşulları",
    summary: "Siteyi ve çift hesabını kullanırken geçerli kurallar, DüğünOS'un rolü ve değerlendirme kuralları.",
    body: `## 1. Taraflar ve kapsam
Bu koşullar, dugunos.com'u ("DüğünOS") işleten ${C.title} ile siteyi ziyaret eden ve hesap açan kişiler arasında geçerlidir. Şirket bilgileri [İletişim](/iletisim) sayfasındadır. İşletme hesapları için ayrıca [İşletme Üyelik ve Aracılık Sözleşmesi](/yasal/isletme-sozlesmesi) uygulanır.

## 2. Üyelik
- Hesap açmak için 18 yaşını doldurmuş olmanız ve doğru bilgi vermeniz gerekir.
- Çift hesabı ve planlama araçları ücretsizdir. İleride ücretli bir özellik eklenirse önceden bildirilir, siz ayrıca onaylamadan ücret alınmaz.
- Şifrenizi kimseyle paylaşmayın. Hesabınızda yetkisiz bir işlem fark ederseniz hemen bize bildirin.
- Hesabınızı Ayarlar bölümünden dilediğiniz zaman kapatabilirsiniz.

## 3. Ortak hesap
Eşinizi, ailenizi veya planlayıcınızı davet ettiğinizde hangi bölümlere erişeceklerini siz belirlersiniz. Yanlış kişiye verdiğiniz erişimi aynı yerden kaldırabilirsiniz.

## 4. DüğünOS'un rolü
DüğünOS, çiftlerle düğün işletmelerini buluşturan bir aracı hizmet sağlayıcıdır. Salon, fotoğraf, gelinlik, organizasyon gibi hizmetleri işletmeler sunar; hizmet sözleşmesi sizinle işletme arasında kurulur.

- DüğünOS ödeme almaz, kapora tutmaz. Ödemeyi doğrudan işletmeye yaparsınız. Panelde tuttuğunuz ödeme kaydı yalnızca takip içindir.
- İşletmelerin faaliyet belgelerini yayından önce inceleriz. Bu inceleme, verilecek hizmetin kalitesine ilişkin bir garanti değildir.
- İşletmenin verdiği bilgi, fiyat ve görsellerden öncelikle işletme sorumludur. Hukuka aykırı bir içeriği öğrendiğimizde gerekli işlemi yaparız.
- Mevzuatın aracı hizmet sağlayıcıya yüklediği sorumluluklar ve tüketici olarak haklarınız saklıdır.

## 5. Teklif, rezervasyon ve iptal
- Bir teklifi kabul etmeniz, işletmeye rezervasyon talebi gönderir. Rezervasyon, işletme onayladığında kesinleşir.
- Ödeme yapmadan önce fiyatı, kaporayı, iptal ve erteleme koşullarını içeren yazılı bir sözleşme yapmanızı öneririz.
- İptal, iade ve cayma hakkında işletmeyle yaptığınız sözleşme ve tüketici mevzuatı uygulanır. Belirli bir tarihte verilecek bazı hizmetlerde mesafeli satışlardaki 14 günlük cayma hakkı bulunmayabilir; işletme bunu sözleşmeden önce size bildirmek zorundadır.
- Bir sorun yaşarsanız Rezervasyonlarım bölümünden anlaşmazlık bildirebilir ya da bize yazabilirsiniz.

## 6. Değerlendirme kuralları
- Değerlendirmeyi yalnızca DüğünOS üzerinden rezervasyonu tamamlanan ve bunu onaylayan çift, hizmetten sonraki ${REVIEW_WINDOW_DAYS} gün içinde yazabilir.
- Değerlendirme yayından önce incelenir. Olumlu ya da olumsuz olması yayın kararını etkilemez.
- Hakaret, tehdit, kişisel veri, telefon, bağlantı, reklam, hizmetle ilgisiz anlatım ve mevzuata aykırı sağlık beyanı içeren değerlendirme yayımlanmaz; nedeni yazana bildirilir.
- Adınız ve soyadınızın baş harfi görünür. Değerlendirmeler tarihe göre sıralanır ve en az bir yıl yayında kalır.
- İşletme yorumu silemez veya değiştiremez, yanıt yazabilir ya da gerekçesiyle itiraz edebilir. İşletme mağduriyetin giderildiğini bildirir ve bu doğrulanırsa bilgi aynı yerde gösterilir.
- Para veya hediye karşılığı yorum yazmak ve sahte yorum yasaktır.

## 7. Arama sıralaması
Aramada varsayılan sıralama; değerlendirme puanı ve sayısı, tekliflere yanıt hızı ve profilin doluluğuna (başlangıç fiyatı, tanıtım yazısı, logo) göre yapılır. Puana, fiyata veya en yeniye göre de sıralayabilirsiniz. Üye olmayan firmalar ayrı bir bölümde ve etiketiyle gösterilir; bu bölümde adres ve telefon bilgisi dolu olan önce gelir. Ücretli öne çıkarma yoktur; eklenirse açıkça "reklam" olarak işaretlenir.

## 8. İçeriğiniz
Yüklediğiniz fotoğraf, yazı ve tasarımlar sizindir. Bunları yalnızca seçtiğiniz hizmeti sunmak için saklar ve gösteririz. Düğün hikâyeniz siz ayrıca onay vermeden herkese açık yayımlanmaz. Yalnızca kullanma hakkınız olan içerikleri yükleyin.

## 9. Yasak kullanımlar
Başkasının adına hesap açmak, yanıltıcı bilgi vermek, sahte teklif veya yorum göndermek, davetlilere ilgisiz ileti yollamak, siteyi izinsiz otomatik araçlarla kopyalamak, güvenliği aşmaya çalışmak ve hukuka aykırı içerik paylaşmak yasaktır. Bu hâllerde içeriği kaldırabilir, gerekçesini bildirerek hesabı askıya alabiliriz. İtirazınızı ${C.email} adresine yazabilirsiniz.

## 10. Yapay zekâ ve bilgi içerikleri
Yapay zekâ yanıtları, öneriler, rehber yazıları ve hesaplama araçları bilgilendirme amaçlıdır ve hata içerebilir; hukuki, mali veya tıbbi danışmanlık yerine geçmez. Siz onaylamadan sizin adınıza rezervasyon, satın alma veya ödeme yapılmaz.

## 11. Siteyle ilgili haklar
DüğünOS adı, logosu, yazılımı, tasarımı ve yazıları izinsiz çoğaltılamaz. Hazırladığınız davetiyeyi ve düğün sitesini kendi düğününüz için serbestçe paylaşabilirsiniz.

## 12. Kesinti ve değişiklik
Bakım, arıza veya mücbir sebeple hizmette kesinti olabilir. Bu koşullarda önemli bir değişiklik yaparsak yürürlükten en az 15 gün önce sitede veya e-postayla bildiririz. Kabul etmezseniz hesabınızı kapatabilirsiniz.

## 13. Uyuşmazlık
Türk hukuku uygulanır. Tüketici işlemlerinde, parasal sınırlara göre yerleşim yerinizdeki veya işlemin yapıldığı yerdeki Tüketici Hakem Heyetine ya da Tüketici Mahkemesine başvurabilirsiniz.

Kişisel verileriniz için [KVKK Aydınlatma Metni](/yasal/kvkk-aydinlatma-metni) geçerlidir.`,
  },
  {
    slug: "isletme-sozlesmesi",
    title: "İşletme Üyelik ve Aracılık Sözleşmesi",
    summary: "İşletme hesabı açan firmalar için hizmetin kapsamı, ücret, sıralama, askıya alma ve veri kuralları.",
    body: `## 1. Taraflar
Bu sözleşme, dugunos.com'u ("DüğünOS") işleten aşağıdaki şirket ile işletme hesabı açan gerçek veya tüzel kişi ("İşletme") arasında elektronik ortamda kurulur.

${IDENTITY}

İşletmenin bilgileri, kayıt formunda verdiği bilgilerdir. Kaydı yapan kişi, işletmeyi temsile yetkili olduğunu beyan eder.

## 2. DüğünOS'un sunduğu hizmet
DüğünOS; onaylanan işletmenin profilini yayımlar, çiftlerin teklif, randevu ve rezervasyon taleplerini iletir, mesajlaşma ve değerlendirme alanı ile takvim, müşteri, teklif, tahsilat ve ekip yönetimi araçlarını sunar. DüğünOS işletmeye belirli sayıda müşteri veya gelir taahhüt etmez.

## 3. Ücret ve ödeme
- Üyelik, profil, panel kullanımı ve teklif verme ücretsizdir. Komisyon, aidat veya ücretli öne çıkarma yoktur.
- Çiftin ödemesi DüğünOS'tan geçmez, doğrudan işletmeye yapılır. Bu nedenle DüğünOS'un işletmeye aktaracağı bir bedel bulunmaz.
- Ücretli bir hizmet eklenirse 11. maddedeki süreyle önceden bildirilir ve işletme ayrıca onaylamadan ücret alınmaz.

## 4. Doğrulama ve güncel bilgi
- İşletme; unvan, vergi numarası, MERSİS numarası (varsa), adres, telefon, e-posta ve faaliyet belgesini doğru verir. DüğünOS bu bilgileri belgelerden veya resmî kayıtlardan doğrular; doğrulanmayan işletme yayımlanmaz.
- Değişiklik, en geç ertesi günün sonuna kadar panelden veya destek hattından bildirilir. DüğünOS bilgileri her yıl yeniden kontrol eder. Güncel olmayan bilgi için en fazla üç iş günü süre verilir; bu sürede düzeltilmezse yeni talepler durdurulabilir, mevcut rezervasyonlar yürütülür.

## 5. İşletmenin yükümlülükleri
- Hizmeti ilan ettiği ve anlaştığı şekilde vermek; fiyatı vergiler dâhil, açık ve gerçek yazmak; gerçeğe aykırı indirim ilan etmemek.
- Tüketiciye sözleşmeden önce gerekli bilgileri vermek; sözleşme, fatura, cayma, iptal ve iade konularında tüketici ve vergi mevzuatına uymak.
- Yalnızca kendisine ait ya da kullanma izni bulunan fotoğraf, video, marka ve metinleri yüklemek. Fotoğrafta görünen kişilerin iznini almak.
- Sahte rezervasyon, sahte değerlendirme veya yorum karşılığı menfaat sağlamamak.
- Hesabına giren çalışanların işlemlerinden sorumlu olmak ve ayrılan çalışanın yetkisini kaldırmak.

İşletme aynı hizmeti başka kanallarda, dilediği fiyatla sunabilir. DüğünOS bunu kısıtlamaz.

## 6. Sıralama
Arama sonuçlarında varsayılan sıra şu ölçütlere göre oluşur: değerlendirme puanı ile sayısının birlikte ağırlığı, teklif taleplerine ortalama yanıt süresi, profilin doluluğu (başlangıç fiyatı, tanıtım yazısı, logo) ve eşitlikte ad sırası. Ziyaretçi puana, fiyata veya en yeniye göre sıralayabilir. Sıra satın alınamaz.

## 7. İç iletişim ve şikâyet
İşletme; sorularını, bilgi değişikliklerini ve şikâyetlerini panelindeki destek hattından veya ${C.email} adresinden iletir. Başvurular en geç 15 gün içinde sonuçlandırılır. Çiftin DüğünOS'a ilettiği cayma, iptal veya şikâyet bildirimi işletmeye iletilir; işletme bunu mevzuattaki sürede yanıtlar.

## 8. Hukuka aykırı içerik ve fikrî haklar
- DüğünOS, hukuka aykırı olduğunu öğrendiği içeriği en geç 48 saat içinde yayından kaldırır ve gerekçesini işletmeye bildirir.
- Marka, telif veya tasarım hakkının ihlal edildiğini düşünen hak sahibi; kimliğini, hakkını gösteren belgeyi, ilgili sayfanın adresini ve gerekçesini yazarak ${C.email} adresine başvurur. Geçerli şikâyet üzerine içerik en geç 48 saat içinde kaldırılır.
- İşletme, hakkını gösteren belgelerle itiraz edebilir. Haklı olduğu açıkça anlaşılırsa içerik 24 saat içinde yeniden yayımlanır.

## 9. Kısıtlama, askıya alma ve sonlandırma
DüğünOS hesabı yalnızca şu hâllerde kısıtlayabilir, askıya alabilir veya sonlandırabilir: yanlış veya güncellenmeyen kimlik ve belge bilgisi, başkasının içeriğini kullanma, yanıltıcı fiyat veya kampanya, sahte değerlendirme, verilen hizmete ilişkin doğrulanmış ciddi veya tekrarlayan şikâyet, kişisel verileri kötüye kullanma, hizmetin güvenliğini tehlikeye atma ve bu sözleşmenin diğer önemli ihlalleri.

- İşlemden önce gerekçe işletmeye bildirilir ve açıklama için en az üç iş günü verilir. Açıklama yeterli bulunmazsa karar yedi iş günü içinde bildirilir.
- Yasal zorunluluk, dolandırıcılık, veri ihlali veya siber güvenlik riski varsa işlem hemen yapılır, gerekçesi ardından bildirilir.
- İşletme karara panelinden itiraz edebilir. Askı süresince kesinleşmiş rezervasyonların yürütülmesi engellenmez.
- İşletme sözleşmeyi dilediği zaman, gerekçe göstermeden ve bedel ödemeden hesabını kapatarak sona erdirebilir. Çiftlere verdiği taahhütler devam eder.

## 10. Kişisel veriler
**Çiftlerin DüğünOS'tan iletilen verileri:** İşletme, kendisine açılan iletişim ve düğün bilgilerini yalnızca teklif vermek ve hizmeti yürütmek için kullanır. Bu verileri başkasına aktaramaz, kişinin ayrı onayı olmadan pazarlamada kullanamaz.

**İşletmenin kendi müşteri kayıtları:** İşletme bu verilerin veri sorumlusu, DüğünOS veri işleyendir. DüğünOS bu verileri yalnızca panel hizmetini sunmak için ve işletmenin talimatıyla saklar, kendi amacı için kullanmaz, gerekli güvenlik önlemlerini alır ve bir ihlal öğrenirse işletmeye gecikmeden bildirir. Müşterilerini aydınlatmak ve verileri panele aktarma yetkisine sahip olmak işletmenin sorumluluğundadır. İşletme, DüğünOS'un [KVKK Aydınlatma Metni](/yasal/kvkk-aydinlatma-metni) içinde yazılı hizmet sağlayıcıları alt veri işleyen olarak kullandığını ve bunların yurt dışında bulunduğunu bilir.

**Sözleşme sona erince:** İşletme, hesabını kapatmadan önce rezervasyon, müşteri ve tahsilat kayıtlarını panelden dosya olarak indirebilir. Kapattıktan sonra da silme tamamlanana kadar kendi verisinin bir kopyasını isteyebilir. Yasal saklama süresi bulunan kayıtlar dışındakiler silinir.

## 11. Sözleşme değişikliği
Değişiklikler panelde ve e-postayla duyurulur, duyurudan en az 15 gün sonra yürürlüğe girer. Ücret, yeni kısıtlama veya yaptırım gibi işletmenin aleyhine değişikliklerde bu süre en az 30 gündür. İşletme bu sürede sözleşmeyi bedel ödemeden sona erdirebilir. Mevzuat gereği zorunlu değişiklikler daha önce yürürlüğe girebilir.

## 12. Sorumluluk
İşletme, verdiği hizmetten ve yüklediği içerikten doğan talepleri karşılar; bu nedenle DüğünOS'un ödemek zorunda kaldığı ve kendi kusurundan kaynaklanmayan bedeli öder. DüğünOS'un kast ve ağır kusurundan doğan sorumluluğu ile mevzuattan kaynaklanan yükümlülükleri saklıdır. Taraflar mücbir sebeple yerine getiremedikleri yükümlülükten sorumlu tutulmaz.

## 13. Uyuşmazlık, kayıtlar ve yürürlük
Türk hukuku uygulanır. İşletme tacir ise Fethiye Mahkemeleri ve İcra Daireleri yetkilidir. DüğünOS'un elektronik kayıtları, aksi ispatlanabilir delil sayılır.

Sözleşme, işletmenin kayıt sırasında veya panelinde onay vermesiyle yürürlüğe girer. Bu metin yayımlanmadan önce üye olan işletmeler, panellerindeki bildirimden onaylayana kadar kabul ettikleri önceki koşullara tabidir.`,
  },
  {
    slug: "ticari-ileti-onay-metni",
    title: "Ticari Elektronik İleti Onay Metni",
    summary: "Kampanya ve duyuru e-postaları için isteğe bağlı onayın kapsamı ve geri alma yolları.",
    body: `Üyelik formunda veya hesap ayarlarında "Kampanya ve duyurular için ticari elektronik ileti almak istiyorum" kutusunu işaretlerseniz aşağıdakilere açık rıza ve onay vermiş olursunuz. Bu onay isteğe bağlıdır; vermemeniz üyeliğinizi ve hizmetleri etkilemez.

## Neye onay veriyorsunuz
- **Gönderen:** ${C.title} (DüğünOS)
- **Kanal:** yalnızca hesabınızdaki e-posta adresi. SMS veya telefon araması bu onaya dâhil değildir.
- **İçerik:** DüğünOS'un yenilikleri, kampanyaları, etkinlikleri ve düğün hazırlığına ilişkin duyuruları.
- **İşlenen veri:** adınız, e-posta adresiniz, hesap türünüz ve onay kaydınız.

E-posta adresiniz işletmelere veya başka şirketlere pazarlama için verilmez.

## Onaya bağlı olmayan iletiler
Hesap doğrulama, şifre yenileme, teklif, rezervasyon, randevu, ödeme hatırlatması ve destek yanıtı gibi iletiler hizmetin parçasıdır; reklam içermez ve bu onaydan bağımsız gönderilir. Bildirim e-postalarını hesap ayarlarından ayrıca yönetebilirsiniz.

## Onayı geri alma
Gerekçe göstermeden ve ücretsiz olarak dilediğiniz zaman vazgeçebilirsiniz: hesap ayarlarındaki kutunun işaretini kaldırın, iletideki ret bağlantısını kullanın veya [${C.email}](mailto:${C.email}) adresine yazın. Talebiniz en geç üç iş günü içinde uygulanır.

Kişisel verilerinizin işlenmesine ilişkin bilgilendirme ayrı bir metindir: [KVKK Aydınlatma Metni](/yasal/kvkk-aydinlatma-metni).`,
  },
];

export const legalText = (slug: string) => LEGAL_TEXTS.find((x) => x.slug === slug);
