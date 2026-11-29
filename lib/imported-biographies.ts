import records from "@/data/imported-biographies.json";
import mehmedUzun from "@/data/mehmed-uzun.json";
import celadetBedirxan from "@/data/celadet-ali-bedirxan.json";
import eliserKocgiri from "@/data/eliser-kocgiri.json";
import leylaBedirxan from "@/data/leyla-bedirxan.json";

export type BiographySection = { title?: string; content?: string };
export type ImportedPerson = {
  id: string;
  name: string;
  slug: string;
  birth?: string;
  death?: string;
  category?: string;
  tags?: string[];
  imageUrl?: string;
  imageCredit?: string;
  media?: Record<string, { kind: string; format: string; url: string; title: string; source?: string; sourceUrl?: string; date?: string }>;
  shortBio?: string;
  biography?: BiographySection[];
  sources?: string[];
  aliases: string[];
  originalFileName: string;
  sourceKind: string;
  importedAt: string;
  importFormatVersion: number;
  legacyBiographyHash: string;
};

export const archiveEdition = "2026-11-29";
function hasArchiveEdition(slug: string, edition?: string): boolean {
  return edition === archiveEdition || (!newArchiveSlugs.has(slug) && edition === "2026-11-25");
}
const editionSlugs = new Set(["nuri-dersimi", "memduh-selim-bey", "remzi-nafi", "seydaye-tirej", "dr-sivan", "sakiro", "firike-usiv", "wekil-mustafayev"]);
export function isCurrentArchiveEdition(slug: string): boolean {
  return editionSlugs.has(slug) || newArchiveSlugs.has(slug);
}

const newArchivePeople: ImportedPerson[] = [
  {
    "id": "pdf-sureyya-bedirxan",
    "slug": "sureyya-bedirxan",
    "name": "Süreyya Bedirxan",
    "birth": "1883",
    "death": "1938",
    "category": "Yazar, gazeteci ve siyasi şahsiyet",
    "aliases": [
      "Süreyya Bedirhan",
      "Sureya Bedir Khan",
      "Ahmet Süreyya Bedirhan",
      "Sûreyya Bedirxan",
      "Blêç Şêrko",
      "sureyya-bedir-khan"
    ],
    "tags": [
      "Bedirxan ailesi",
      "Kürt basını",
      "Xoybûn"
    ],
    "shortBio": "Osmanlı sonrası Kürt siyasi düşüncesinin basın, diplomasi ve sürgün çevrelerindeki temsilcilerinden; Emin Ali Bedirxan'ın oğlu ve Xoybûn'un kuruluşunda yer alan yazar.",
    "biography": [
      {
        "title": "Ailenin tarihsel mirası",
        "content": "Süreyya Bedirxan, 1883 yılında, Botan emirliğinin eski yönetici ailesinin Osmanlı coğrafyasının farklı şehirlerine dağılmış olduğu bir dönemde dünyaya geldi. Babası hukukçu ve siyasetçi Emin Ali Bedirxan, dedesi Botan emiri Bedirxan Beg'di. Doğum yeri hakkında İstanbul ve Suriye'yi gösteren farklı biyografik kayıtlar bulunduğundan kesin bir şehir belirtilmemiştir. Ailenin sürgün deneyimi ile modern eğitim ve bürokrasiye katılımı, sonraki kuşağın siyasi dünyasını anlamak bakımından önemlidir."
      },
      {
        "title": "Geç Osmanlı döneminde siyasi düşünce",
        "content": "İmparatorluğun son yıllarında Kürt aydınları arasında kültürel haklar, eğitim, idari özerklik ve bağımsızlık gibi farklı fikirler tartışılıyordu. Süreyya'nın faaliyetleri, Bedirxan ailesinin bütün üyelerine tek bir siyasi tutum atfetmeden, bu tartışmaların içinde değerlendirilmelidir. İttihat ve Terakki ile yaşanan ayrılıklar ve savaş yıllarının yarattığı ortam, onun ülke dışındaki siyasi faaliyetlerine zemin hazırladı."
      },
      {
        "title": "Kürdistan gazetesi ve Kahire",
        "content": "Kürt basınının ilk gazetesi olan Kurdistan, 1898 yılında amcası Mikdad Midhat Bedirxan tarafından Kahire'de çıkarılmıştı. Süreyya ilk gazetenin kurucusu değildir. Barbara Henning'in araştırmasına göre 1918'de Kürt bağımsızlığı için bir komite oluşturdu ve aynı adı taşıyan yayın geleneğini yeniden canlandırdı. Böylece basın aracılığıyla Kürtlerin taleplerini farklı ülkelerdeki okuyuculara ulaştırmayı amaçladı."
      },
      {
        "title": "Birinci Dünya Savaşı sonrasında diplomasi",
        "content": "Osmanlı İmparatorluğu'nun çözülmesinin ardından Kürtlerin siyasi geleceği uluslararası antlaşmaların ve sınır düzenlemelerinin konusu oldu. British Library'nin 1918–1920 dönemi arşiv kataloğunda Kürt Bağımsızlık Komitesi adına genel sekreter Süreyya Bedirxan'ın yazışmaları ve bir dilekçe kaydı bulunmaktadır. Bu kayıt, faaliyetlerinin yalnızca sonradan yazılmış hatıralara dayanmadığını gösterir. Ancak yabancı devletlerle temas kurmak, bu devletlerin Kürt bağımsızlığını desteklediği anlamına gelmez."
      },
      {
        "title": "Sürgün ve Mısır'daki çalışmalar",
        "content": "Süreyya, savaş sonrasındaki dönemde Suriye ve Mısır arasında faaliyet gösterdi. 1920'lerden itibaren Kahire, siyasi ve yayıncılık çalışmalarının önemli merkezlerinden biri oldu. Mısır'daki Kürt komitesiyle ilişkisinin yanı sıra farklı dillerde kaleme alınan metinler yoluyla uluslararası kamuoyuna seslendi. Bu faaliyetler, Kürt siyasetinin sınırlar ötesindeki örgütlenmesini anlamak için önemli bir örnektir."
      },
      {
        "title": "Xoybûn ve Ağrı dönemi",
        "content": "1927'de kurulan Xoybûn, farklı Kürt siyasi çevrelerini bir araya getirme iddiasıyla ortaya çıktı. Süreyya, kardeşleriyle birlikte kuruluş sürecinde yer aldı. Örgütün Ağrı hareketiyle ilişkili olduğu yıllarda onun rolü özellikle yayın ve dış kamuoyuna dönük siyasi savunuculukla belirginleşti. Xoybûn'un hedefleri, örgütün kendi belgelerindeki iddialar ve dönemin uluslararası dengeleri birlikte okunmalıdır."
      },
      {
        "title": "The Case of Kurdistan Against Turkey",
        "content": "Süreyya'nın adıyla yayımlanan bu İngilizce metin, 1920'lerin sonundaki Kürt bağımsızlık savunusunun birincil kaynaklarından biridir. Yayın tarihi bazı katalog ve dijital kopyalarda farklı verildiği için burada kesin baskı yılı belirtilmemektedir. Eser, dönemin Türk devlet politikalarına yönelik siyasi eleştiriler ve uluslararası müdahale talepleri içerir. Tarihsel kaynak olarak değer taşır; metindeki her iddia bağımsız biçimde doğrulanmış bir olay olarak kabul edilmemelidir."
      },
      {
        "title": "Ölümü ve tarihsel mirası",
        "content": "1938'de hayatını kaybeden Süreyya Bedirxan'ın tarihsel önemi, aileden devralınan yerel otorite geleneğinin modern basın ve diplomasiyle nasıl değiştiğini göstermesidir. Celadet ve Kamuran'ın dil, kültür ve yayıncılık faaliyetleriyle bağlantılı fakat kendine özgü siyasi bir çizgisi vardı. KURDNAME bu mirası, belgelenmiş faaliyetler ile siyasi metinlerin kendi dönemine özgü yorumlarını birbirinden ayırarak ele alır."
      }
    ],
    "sources": [
      "Mehmed Uzun, Encyclopaedia Iranica, Bedir Khan: https://www.iranicaonline.org/articles/bedir-khan-badr-khan-d/",
      "Barbara Henning, University of Bamberg Press, 2018: https://www.uni-bamberg.de/ubp/verlagsprogramm/neuerscheinungen/neuerscheinungen-2018/",
      "British Library, IOR/L/PS/10/781/2: https://searcharchives.bl.uk/catalog/041-000545964",
      "Qatar Digital Library, Kurdistan and the Kurds: https://www.qdl.qa/en/archive/81055/vdc_100035251755.0x00004e",
      "The Case of Kurdistan Against Turkey, dijital metin: https://www.saradistribution.com/thecaseofkurdistan.htm",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Bedir_Khan_brothers.jpg"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Bedir_Khan_brothers.jpg",
    "imageCredit": "Institut kurde de Paris / Wikimedia Commons, kamu malı; Süreyya ortadadır, grup fotoğrafı.",
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  },
  {
    "id": "pdf-mir-bedirxan",
    "slug": "mir-bedirxan",
    "name": "Mîr Bedirxan Beg",
    "birth": "1800'lerin başı",
    "death": "1867–1869 (kaynaklar farklı)",
    "category": "Botan emiri",
    "aliases": [
      "Bedirxan Beg",
      "Bedirhan Bey",
      "Bedir Khan Beg",
      "Mir Bedirhan",
      "Bedirhan Paşa",
      "Mîr Bedirxan",
      "Bedirxan Paşa",
      "bedirhan-bey",
      "bedirxan-beg"
    ],
    "tags": [
      "Botan",
      "Cizre",
      "Osmanlı dönemi",
      "Bedirxan ailesi"
    ],
    "shortBio": "19. yüzyılda Botan Emirliği'ni yöneten, Osmanlı merkezileşmesiyle çatışması 1847'de emirliğin sona ermesiyle sonuçlanan Kürt emiri.",
    "biography": [
      {
        "title": "Botan'ın tarihsel coğrafyası",
        "content": "Botan Emirliği, merkezi Cizre olan ve Osmanlı yönetimi altında değişen derecelerde yerel idare yetkisine sahip Kürt siyasi yapılarından biriydi. 19. yüzyılın ilk yarısında emirlikler, imparatorluğun merkezileşme girişimleriyle karşı karşıya kaldı. Bedirxan Beg'in hayatı bu dönüşümün merkezinde yer alır."
      },
      {
        "title": "Doğumu ve emirliğe geçişi",
        "content": "Bedirxan'ın doğumu 1802 veya 1803 gibi farklı tarihlerle verilir. Çocukluk ve eğitim yıllarına ilişkin bilgiler, sonraki siyasi hayatına ait belgeler kadar ayrıntılı değildir. TDV İslâm Ansiklopedisi, 1821 yılında Botan'ın yönetimini üstlendiğini belirtir. O dönemde yerel hanedanların otoritesi aile bağları, ekonomik kaynaklar ve Osmanlı yönetimiyle kurulan ilişkiler üzerinden şekilleniyordu."
      },
      {
        "title": "Botan'da yönetim ve bölgesel ilişkiler",
        "content": "Bedirxan, yerel idari otoritesini güçlendirmeye ve çevredeki emirlerle ilişkiler kurmaya çalıştı. Hakkâri emiri Nûrullah Bey ve Müküs emiri Mahmud Han ile yakınlaşması bu siyasetin önemli parçalarıydı. 1839 Nizip yenilgisi sonrasında Osmanlı merkezinin bölgedeki denetim kapasitesinin değişmesi yerel güçlerin hareket alanını genişletti."
      },
      {
        "title": "Tanzimat ve merkezileşme",
        "content": "1839 Tanzimat Fermanı ile güçlenen merkezi idare arayışı, emirliklerin geleneksel yetkileriyle çatıştı. Vergi, yönetim, askerlik ve siyasi bağlılık konularındaki anlaşmazlıklar Bedirxan'ın Osmanlı yönetimiyle ilişkilerinde giderek daha belirleyici oldu. Kürt tarih yazımında bu süreç bazen ulusal bağımsızlık mücadelesinin erken aşamalarından biri olarak yorumlanır; dönemin yerel hanedan siyaseti ile modern milliyetçilik kavramları aynı şey değildir."
      },
      {
        "title": "Hakkâri'deki Hristiyan topluluklara yönelik şiddet",
        "content": "1840'larda Bedirxan ve müttefiklerinin Nasturi/Doğu Süryani topluluklarına yönelik seferleri ağır sivil kayıplara, zorunlu yer değiştirmelere ve uluslararası tepkilere yol açtı. Bu olaylar, emirliğin tarihini incelerken göz ardı edilmemesi gereken bir insani trajedidir. Kürt yerel özerkliği bakımından taşıdığı tarihsel önem, Hristiyan toplulukların uğradığı şiddeti ortadan kaldırmaz. Dönemin misyoner raporları, Osmanlı belgeleri ve modern tarih araştırmaları farklı bakış açılarıyla değerlendirilmelidir."
      },
      {
        "title": "1847 ve emirliğin sona erişi",
        "content": "Osmanlı yönetimiyle uzlaşmazlık 1847'de askeri müdahaleye ve Bedirxan'ın teslim olmasıyla sonuçlanan bir sürece dönüştü. Teslimiyetin kesin günü farklı kaynaklarda farklı verilir. Emirliğin tasfiyesi, yerel Kürt hanedanlarının imparatorluk içindeki geleneksel siyasi konumunun gerilemesinde önemli bir dönüm noktası oldu."
      },
      {
        "title": "Sürgün yılları",
        "content": "Bedirxan ve ailesi Botan'dan uzaklaştırıldı; İstanbul ve Girit sürgün sürecinin önemli duraklarıydı. Son yıllarını Şam'da geçirdiği aktarılır. Ölüm yılı konusunda Encyclopaedia Iranica'nın kendi maddesinde dahi 1867 ve 1868 farklı biçimlerde yer alırken, Cabir Doğan'ın doktora tezinde 1869 belirtilir. Bu nedenle arşiv kaydında tartışmalı tarih aralığı açıkça gösterilmiştir."
      },
      {
        "title": "Bedirxan ailesinin sonraki kuşakları",
        "content": "Emirliğin sona ermesi ailenin tarihsel rolünü sonlandırmadı. Çocukları ve torunları Osmanlı bürokrasisinde, Kürt basınında, siyasal hareketlerde ve kültür çalışmalarında farklı yollar izledi. Mikdad Midhat'ın Kurdistan gazetesi, Emin Ali'nin siyasi faaliyetleri, Süreyya'nın dış kamuoyuna dönük çalışmaları ve Celadet'in dil araştırmaları bu uzun dönüşümün farklı örnekleridir."
      },
      {
        "title": "Tarihsel değerlendirme",
        "content": "Mîr Bedirxan, Kürt emirliklerinden modern devlet düzenine geçişin anlaşılması açısından temel şahsiyetlerden biridir. Onun tarihini yalnızca romantik bir anlatı ya da yalnızca Osmanlı merkezinin bakış açısıyla okumak yetersiz kalır. Siyasi otorite, yerel toplumların ilişkileri, Hristiyan toplulukların deneyimi ve sonraki kuşakların kültürel mirası birlikte değerlendirilmelidir."
      }
    ],
    "sources": [
      "Cabir Doğan, Cizre ve Bohtan Emiri Bedirhan Bey (1802–1869), doktora tezi: https://acikerisim.aku.edu.tr/items/7199b308-505e-4cb4-a532-d8e0ecfe61cf",
      "Mehmed Uzun, Encyclopaedia Iranica, Bedir Khan: https://www.iranicaonline.org/articles/bedir-khan-badr-khan-d/",
      "TDV İslâm Ansiklopedisi, Kürtler: https://islamansiklopedisi.org.tr/kurtler",
      "Barbara Henning, University of Bamberg Press, 2018: https://www.uni-bamberg.de/ubp/verlagsprogramm/neuerscheinungen/neuerscheinungen-2018/",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Bedirkhan_Beg.jpg"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Bedirkhan_Beg.jpg",
    "imageCredit": "Tarihî tasvir; Wikimedia Commons, kamu malı olarak işaretlenmiş.",
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  },
  {
    "id": "pdf-seyh-said",
    "slug": "seyh-said",
    "name": "Şêx Seîd",
    "birth": "1865 (yaygın kabul)",
    "death": "29 Haziran 1925",
    "category": "Dinî ve siyasi şahsiyet",
    "aliases": [
      "Şeyh Said",
      "Şeyh Sait",
      "Şêx Said",
      "Şêx Seîdê Pîranî",
      "Sheikh Said",
      "seyh-sait",
      "sex-seid",
      "sex-said",
      "Şeyh Said Piran"
    ],
    "tags": [
      "1925 hareketi",
      "Palu",
      "Hınıs",
      "Nakşibendîlik"
    ],
    "shortBio": "Nakşibendî-Hâlidî geleneğinde yetişen ve 1925'te erken Cumhuriyet döneminin önemli silahlı ayaklanmalarından birinin merkezinde yer alan Kürt dinî önder.",
    "biography": [
      {
        "title": "Aile ve yetiştiği çevre",
        "content": "Şêx Seîd'in doğumu genellikle 1865 ve Palu ile ilişkilendirilir. Dinî otorite sahibi bir aileden geliyordu. Aile çevresinin Palu ve Hınıs ile kurduğu ilişkiler, onun toplumsal nüfuzunun coğrafyasını anlamada önemlidir. Çocukluğuna ilişkin kaynakların sınırlılığı nedeniyle doğrulanmamış ayrıntılara yer verilmemektedir."
      },
      {
        "title": "Medrese ve Nakşibendî geleneği",
        "content": "Şêx Seîd, medrese ve tarikat çevrelerinde yetişmiş, Nakşibendîliğin Hâlidî koluna mensup bir şeyhti. Geç Osmanlı döneminde bu tür dinî ağlar yalnızca ibadet ve öğretimle değil, toplumsal ilişkiler ve yerel arabuluculukla da bağlantılıydı. Şêx Seîd'in dinî kimliği sonraki siyasi faaliyetlerinin anlaşılmasında önemli bir unsurdur."
      },
      {
        "title": "Cumhuriyet'in kuruluş yılları",
        "content": "1923'te Cumhuriyet'in ilanı ve 1924'te hilafetin kaldırılması, yeni devletin merkezileşme ve laikleşme siyasetinin önemli adımlarıydı. Bölgedeki farklı toplumsal kesimler bu değişiklikleri farklı biçimlerde karşıladı. Kürt kimliği ve yerel siyasi yetkiler etrafındaki talepler, dinî kurumların geleceğine yönelik kaygılarla aynı dönemde gündeme geldi."
      },
      {
        "title": "Azadî ile ilişkiler ve kaynak tartışması",
        "content": "Cibranlı Halid ve Yusuf Ziya gibi isimlerin yer aldığı Azadî çevresi, Kürt siyasi örgütlenmesinin erken Cumhuriyet dönemindeki önemli örneklerindendi. Şêx Seîd'in bu çevrelerle bağlantısı literatürde geniş biçimde tartışılmıştır. Ancak örgütteki kesin konumu ve 1925 olaylarının önceden ayrıntılı biçimde planlanıp planlanmadığı konusunda araştırmacılar aynı görüşte değildir. TDV maddesi, örgütsel ilişkinin kesin biçimde kanıtlanması açısından ihtiyatlıdır."
      },
      {
        "title": "1925 hareketinin başlangıcı",
        "content": "13 Şubat 1925'te Piran'da patlak veren olaylar, kısa sürede bölgesel bir silahlı ayaklanmaya dönüştü. Harekete katılan çevrelerin beklentileri homojen değildi. Dinî gerekçeler, Kürt siyasi talepleri ve merkezi idareyle yaşanan çatışmalar farklı kaynaklarda farklı ağırlıklarla değerlendirilir. Olayların genişlemesi bölge halkı üzerinde ciddi sonuçlar doğurdu."
      },
      {
        "title": "Siyasi ve dinî boyutlar",
        "content": "Şêx Seîd'in bildirileri ve mahkeme savunmasında dinî talepler belirgin biçimde yer alır. Kürt milliyetçi tarih yazımında ise hareket, Kürtlerin siyasi statü ve kimlik talepleriyle bağlantılı olarak incelenir. Bu iki okuma birbirini her durumda dışlamak zorunda değildir. Bununla birlikte bütün katılımcılara tek ve aynı amaç yüklemek, dönemin karmaşık toplumsal yapısını basitleştirir. İngilizlerin hareketi tertiplediği iddiası için yeterli kanıt bulunmadığı da akademik kaynaklarda belirtilir."
      },
      {
        "title": "Bastırılma, yargılama ve ölüm",
        "content": "Hareket 1925 baharında devlet tarafından bastırıldı. Şêx Seîd Diyarbakır'da Şark İstiklâl Mahkemesi önünde yargılandı. 28 Haziran'da verilen idam kararı 29 Haziran 1925'te infaz edildi. Olağanüstü yetkili mahkemelerin işleyişi ve savunma güvenceleri, erken Cumhuriyet'in hukuk tarihi bakımından tartışma konusu olmaya devam eder."
      },
      {
        "title": "Türkiye'nin siyasi hayatına etkileri",
        "content": "1925 olayları Takrir-i Sükûn Kanunu'nun yürürlüğe girmesi, muhalif basın üzerindeki baskılar ve Terakkiperver Cumhuriyet Fırkası'nın kapatılması gibi gelişmelerle aynı tarihsel süreç içinde yer aldı. Olayın etkisi yalnızca doğu vilayetleriyle sınırlı kalmadı; ülkenin siyasi kurumları ve ifade alanı da önemli biçimde değişti."
      },
      {
        "title": "Toplumsal hafıza",
        "content": "Şêx Seîd'in adı, Kürt toplumsal hafızasının bir bölümünde kimlik, adalet ve siyasi tanınma arayışlarıyla; başka çevrelerde ise Cumhuriyet'e karşı ayaklanmayla ilişkilendirilir. Son sözlerine dair çeşitli anlatılar bulunmakla birlikte bunların hepsi çağdaş belgelerle doğrulanamaz. Bu kayıt, şahsın tarihsel yerini tartışırken farklı toplumların deneyimlerini ve şiddetin insani sonuçlarını da dikkate alır."
      }
    ],
    "sources": [
      "TDV İslâm Ansiklopedisi, Şeyh Said: https://islamansiklopedisi.org.tr/seyh-said",
      "Atatürk Ansiklopedisi, Şeyh Sait Ayaklanması: https://ataturkansiklopedisi.gov.tr/detay/257/%C5%9Eeyh-Sait-Ayaklanmas%C4%B1",
      "Robert W. Olson, The Emergence of Kurdish Nationalism and the Sheikh Said Rebellion, 1880–1925 (1989); bibliyografya ve tartışma için TDV maddesi.",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Sheikh_Said.jpg"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Sheikh_Said.jpg",
    "imageCredit": "1925 tarihli portre, fotoğrafçı bilinmiyor; Wikimedia Commons, kamu malı.",
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  },
  {
    "id": "pdf-seyid-riza",
    "slug": "seyid-riza",
    "name": "Seyîd Riza",
    "birth": "1860'ların başı (tartışmalı)",
    "death": "15 Kasım 1937",
    "category": "Dersim'in toplumsal ve dinî önderi",
    "aliases": [
      "Seyit Rıza",
      "Seyid Rıza",
      "Seyit Riza",
      "Seyîd Rıza",
      "Sey Rıza",
      "Seyid Riza",
      "seyit-riza",
      "Pir Sey Rıza"
    ],
    "tags": [
      "Dersim",
      "Alevilik",
      "1937–1938",
      "Toplumsal hafıza"
    ],
    "shortBio": "Dersim'in yerel ve inanç temelli toplumsal yapısında önemli bir konuma sahip olan, 1937'deki devlet müdahalesi sırasında yargılanarak Elazığ'da idam edilen şahsiyet.",
    "biography": [
      {
        "title": "Dersim'in toplumsal dünyası",
        "content": "Dersim, Osmanlı'nın son döneminden Cumhuriyet'e uzanan süreçte kendine özgü yerel otorite, ocak, aşiret ve inanç ilişkileriyle biçimlenmiş bir bölgeydi. Alevi toplulukların önemli bir kesimi burada yaşıyor, Kırmanckî/Zazakî ve Kurmancî gibi diller bölgenin kültürel dünyasında yer alıyordu. Seyîd Riza'nın tarihsel konumu bu toplumsal ilişkilerden bağımsız anlaşılamaz."
      },
      {
        "title": "Doğum ve yerel otorite",
        "content": "Seyîd Riza'nın doğum yılı çeşitli biyografilerde 1862 ve 1863 gibi farklı tarihlerle belirtilmektedir. Güvenilir ve kesin bir doğum kaydına dayanılmadığından doğum tarihi yaklaşık verilmiştir. İnanç temelli saygınlığı ve yerel siyasi otoritesi, Dersim'deki farklı topluluklarla ilişki kurabilmesinde etkiliydi. Bununla birlikte bütün Dersim halkını tek başına temsil ettiğini söylemek tarihsel çeşitliliği göz ardı eder."
      },
      {
        "title": "Geç Osmanlı ve erken Cumhuriyet yılları",
        "content": "Seyîd Riza'nın adı, Osmanlı'nın son döneminden itibaren bölgesel ilişkilerle bağlantılı belgelerde görülür. Arşiv araştırmaları 1917 çevresinde yerel otoritesinin tanındığını, sonraki yıllarda aşiretler arasındaki anlaşmazlıklarda ve uzlaşma girişimlerinde adının geçtiğini ortaya koyar. Koçgiri ile Dersim arasındaki ilişkiler ayrıca incelenmelidir; bireysel roller hakkındaki her iddiayı kesin kabul etmek doğru değildir."
      },
      {
        "title": "1930'larda merkezileşme",
        "content": "1935 tarihli Tunceli Kanunu ve ardından bölgenin özel bir idari rejim altında yönetilmesi, merkezi hükümet ile yerel toplumsal yapı arasındaki gerilimi artırdı. Yeni idari düzen, iskân, ulaşım ve güvenlik politikaları devletin bölgedeki otoritesini dönüştürmeyi amaçlıyordu. Yerel halkın bu değişikliklere tepkileri tek tip değildi; farklı aşiret ve ailelerin tutumları değişebiliyordu."
      },
      {
        "title": "1937–1938 Dersim olayları",
        "content": "1937 yılında başlayan askeri müdahaleler, 1938 yılında daha geniş çaplı devlet operasyonlarına dönüştü. Seyîd Riza 1937 sürecinin en çok anılan yerel önderlerinden biri oldu. Dönemin resmi belgelerinde olaylar isyan olarak tanımlanırken, çok sayıda araştırmacı özellikle sivil ölümleri ve zorunlu iskân nedeniyle katliam kavramını kullanır. Bu tarihsel şiddetin mağdurları, olayların değerlendirilmesinde merkezi bir yer tutar."
      },
      {
        "title": "Uluslararası mektuplar hakkındaki tartışma",
        "content": "Milletler Cemiyeti ve Birleşik Krallık'a gönderilen, Seyîd Riza'ya atfedilen mektupların yazarlığı tartışmalıdır. İbrahim Bozkurt'un 2023 tarihli araştırması, bu metinleri Nuri Dersimi'nin Seyîd Riza'nın bilgisi dışında kaleme aldığı sonucuna varır. Bu, tartışmanın bütün araştırmacılar tarafından aynı biçimde sonuçlandırıldığı anlamına gelmez. Mektuplar burada doğrudan Seyîd Riza'nın kesin ifadeleri olarak sunulmamaktadır."
      },
      {
        "title": "Yargılama ve infaz",
        "content": "Seyîd Riza 1937 sonbaharında devletin eline geçti. Elazığ'da görülen yargılamanın ardından 15 Kasım 1937 tarihinde oğlu ve diğer hükümlülerle birlikte idam edildi. Dava süreci, sanıkların yaşlarının belirlenmesi ve savunma hakları konusundaki iddialar nedeniyle hukuk tarihi açısından tartışmalıdır. Bu iddiaların bir kısmı sonradan yayımlanan tanıklıklara dayanmaktadır."
      },
      {
        "title": "Mezar yeri ve hatırlama hakkı",
        "content": "Seyîd Riza'nın mezarının yeri kamuya açık ve kesin biçimde doğrulanmış değildir. Ailesinin ve Dersim toplumunun mezar yerinin açıklanması talepleri, toplumsal hafızanın ve geçmişle yüzleşme tartışmalarının önemli parçasıdır. Son sözlerine atfedilen farklı anlatılar da güvenilir bir özgün tutanakla teyit edilmeden doğrudan alıntı olarak verilmemelidir."
      },
      {
        "title": "Tarihsel miras",
        "content": "Seyîd Riza'nın kişiliği, Dersim'deki inanç, yerel özerklik, kimlik ve devlet-toplum ilişkilerini incelemek için önemli bir tarihsel giriş noktasıdır. Onun hatırasını araştırmak aynı zamanda 1937–1938 döneminde yaşamını yitiren, yerinden edilen veya ailelerinden koparılan insanların deneyimlerini de hatırlamayı gerektirir."
      }
    ],
    "sources": [
      "Sciences Po, Dersim Massacre, 1937–1938: https://www.sciencespo.fr/mass-violence-war-massacre-resistance/en/document/dersim-massacre-1937-1938.html",
      "İbrahim Bozkurt, Seyit Rıza Milletler Cemiyeti'yle Birleşik Krallık'tan Yardım İstedi mi?, 2023: https://dergipark.org.tr/tr/pub/tkhcbva/article/1179377",
      "Arşiv Belgelerine Göre 1937–1938 Dersim İsyanı, History Studies: https://www.academia.edu/98455715/According_to_Archival_Documents_Dersim_Rebellion_in_1937_1938",
      "Martin van Bruinessen, The Suppression of the Dersim Rebellion in Turkey (1937–38): https://dspace.library.uu.nl/handle/1874/20698",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Seyid_Riza_with_his_sons.jpg"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Seyid_Riza_with_his_sons.jpg",
    "imageCredit": "Seyîd Riza ve oğulları, tarihî aile fotoğrafı; Wikimedia Commons, kamu malı.",
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  },
  {
    "id": "pdf-mama-risa",
    "slug": "mama-risa",
    "name": "Mama Rîşa",
    "birth": "1955 veya 1957",
    "death": "1985",
    "category": "Peşmerge mensubu",
    "aliases": [
      "Mama Risha",
      "Mama Rısha",
      "Mama Rişa",
      "Mame Rîşe",
      "Mamê Rîşê",
      "Necmedin Şükrü Rauf",
      "Najmadin Shukr Rauf",
      "mama-risha"
    ],
    "tags": [
      "Germiyan",
      "Çemçemal",
      "Irak Kürt tarihi",
      "YNK"
    ],
    "shortBio": "Necmedîn Şükr Rauf adıyla bilinen, Irak'ta Baas yönetimine karşı yürütülen çatışmalarda YNK'ye bağlı Peşmerge saflarında yer almış ve Kürt sözlü hafızasında önemli bir figür haline gelmiş şahsiyet.",
    "biography": [
      {
        "title": "Kimliği ve isminin yazımı",
        "content": "Sorani Kürtçesinde مامه‌ ڕیشه‌ biçiminde yazılan Mama Rîşa lakabı, sakallı amca anlamına gelir. Kaynaklarda asıl adı Najmadin Shukr Rauf şeklinde geçer; Türkçe ve Kürtçe Latin harfli yazımlarda farklı biçimler kullanılır. Lakabın kökenine dair çeşitli anlatılar vardır. Bunların tümü doğrudan belgelenmiş değildir."
      },
      {
        "title": "Doğumu ve köy hayatı",
        "content": "2018'de ailesiyle yapılan Rudaw söyleşisinde 1957'de Kerkük yakınlarındaki Talaban köyünde yoksul bir ailede doğduğu aktarılır. Esta'nın 2024 tarihli anma haberinde ise 1955 yılı ve Çemçemal çevresi belirtilmektedir. Bu farklılık nedeniyle kesin gün, ay ve yıl verilmemiştir. Çocukluğuna ilişkin anlatılar esas olarak sonradan aktarılan aile hatıralarına dayanır."
      },
      {
        "title": "Irak'ta yetiştiği siyasi ortam",
        "content": "Mama Rîşa'nın gençlik yılları, Irak merkezi yönetimiyle Kürt siyasi hareketleri arasındaki uzun süreli çatışmaların yaşandığı döneme denk gelir. 1970 özerklik mutabakatının uygulanmasında çıkan anlaşmazlıklar, 1975 Cezayir Anlaşması ve ardından Kürt hareketinin yeniden örgütlenmesi bu kuşağın siyasi ortamını biçimlendirdi. Baas yönetiminin baskı politikaları çok sayıda Kürt ailesinin hayatını etkiledi."
      },
      {
        "title": "Peşmerge yılları",
        "content": "Aile anlatısına göre genç yaşta Yekîtiya Niştimanî ya Kurdistan'a (YNK) bağlı Peşmerge güçlerine katıldı. Germiyan çevresindeki birliklerde görev aldığı ve zamanla komuta sorumluluğu üstlendiği aktarılır. Bu döneme ilişkin kamuya açık bağımsız belgeler sınırlıdır; çatışmalara dair kahramanlık anlatıları ile doğrulanabilir görev bilgileri birbirinden ayrılmalıdır."
      },
      {
        "title": "Ailesi ve gündelik hayatı",
        "content": "Simon Ross Valentine'ın 2018'de Çemçemal'de yaptığı söyleşide eşi Niştiman ve kardeşi Muhammed Şorof onun aile hayatından söz eder. Eşinin anlatımına göre 1983'te evlendiler; yüzmeye ve beden eğitimine ilgi duyuyordu. Bu bilgiler, savaş yıllarının ötesinde kişisel hayatını anlamak açısından kıymetli olmakla beraber aile tanıklığı niteliğindedir."
      },
      {
        "title": "1985'te ölümü",
        "content": "Kaynaklar Mama Rîşa'nın 1985'te öldüğü konusunda birleşir. Bununla birlikte gün ve olayın koşulları konusunda önemli farklılıklar vardır: Rudaw'daki aile tanıklığı ocak ayının sonunu, Esta'nın anma yazısı ise farklı bir tarihi vermektedir. Çelişkili anlatılar kesinleştirilmeden olayın ayrıntılarına yer verilmemiştir."
      },
      {
        "title": "Kürt toplumsal hafızasındaki yeri",
        "content": "Ölümünden sonra fotoğraflar, aile hatıraları ve anma etkinlikleri aracılığıyla özellikle Germiyan ve Kerkük çevresindeki Kürtlerin hafızasında yer edinmiştir. Bu anma kültürü, Baas döneminin aileler üzerinde bıraktığı izleri ve bölge toplumlarının geçmişle ilişkisini gösterir. Şahsa ilişkin tarihsel inceleme, silahlı çatışmanın yüceltilmesi değil, dönemin toplum ve siyaset tarihinin anlaşılması amacını taşır."
      },
      {
        "title": "Kaynakların sınırları",
        "content": "Mama Rîşa hakkında erişilebilen ayrıntılı akademik biyografi sayısı sınırlıdır. Mevcut bilgilerin önemli kısmı basın haberleri ve yakınlarının tanıklıklarından gelir. Bu nedenle kesinlik taşımayan tarihler, sözler ve askerî başarı iddiaları burada doğrulanmış gerçekler olarak aktarılmamıştır."
      }
    ],
    "sources": [
      "Simon Ross Valentine, Kurds remember Mama Risha and his Peshmerga legacy, Rudaw, 4 Şubat 2018: https://www.rudaw.net/english/categories/kurdistan/1016572",
      "Esta, The 39th anniversary of Mama Risha's martyrdom is today, 2024; tarih farklılıkları için: https://esta.krd/en/289735/"
    ],
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  },
  {
    "id": "pdf-celal-talabani",
    "slug": "celal-talabani",
    "name": "Mam Celal (Celal Talabanî)",
    "birth": "12 Kasım 1933",
    "death": "3 Ekim 2017",
    "category": "Siyasetçi ve Irak Cumhurbaşkanı",
    "aliases": [
      "Celal Talabani",
      "Jalal Talabani",
      "Mam Jalal",
      "Mam Celal",
      "Celal Talebanî",
      "Celal Talabani",
      "mam-celal",
      "jalal-talabani"
    ],
    "tags": [
      "YNK",
      "Kürdistan Bölgesi",
      "Irak Cumhurbaşkanlığı",
      "Diplomasi"
    ],
    "shortBio": "Kürt siyasi hareketinin önde gelen temsilcilerinden, Kürdistan Yurtseverler Birliği'nin kurucularından ve 2005–2014 yılları arasında Irak Cumhurbaşkanı.",
    "biography": [
      {
        "title": "Çocukluğu ve eğitim hayatı",
        "content": "Celal Talabanî 12 Kasım 1933'te Irak'ın Kürdistan bölgesindeki Kelkan (Kalkan) köyünde doğdu. Henüz gençlik yıllarında Kürt siyasi faaliyetlerine ilgi gösterdi. Bağdat Üniversitesi'nde hukuk okudu; siyasi baskılarla kesintiye uğrayan eğitimini 1959'da tamamladı. Hukuk eğitimi, sonraki yıllarda müzakere ve devlet yönetimi alanındaki faaliyetleri için önemli bir zemin oluşturdu."
      },
      {
        "title": "KDP ile başlayan siyasi hayatı",
        "content": "1947'de, henüz on dört yaşındayken Kürdistan Demokrat Partisi'ne (KDP) katıldı. Öğrenci hareketleri ve parti çalışmalarında erken yaşta sorumluluk üstlendi. Irak monarşisinin 1958'de devrilmesi, Kürt siyasetinin Bağdat'la yeni bir ilişki kurabileceği umudunu doğurdu."
      },
      {
        "title": "1960'larda siyasi ve diplomatik faaliyetler",
        "content": "1961'de merkezi yönetimle Kürt hareketi arasındaki silahlı çatışmalar yeniden başladığında Talabanî, KDP bünyesinde siyasi ve askerî görevler üstlendi. 1963'te Bağdat ile görüşmelere katıldı; Mısır ve Cezayir gibi ülkelerde diplomatik temaslarda bulundu. Kürt taleplerini Arap siyasi çevrelerine anlatması sonraki diplomatik yaklaşımının erken örneklerinden biridir."
      },
      {
        "title": "Barzanî ile görüş ayrılıkları",
        "content": "KDP içindeki siyasi ve örgütsel ayrışmalar, Talabanî ile Mustafa Barzanî'nin farklı liderlik anlayışlarını görünür hale getirdi. İbrahim Ahmed'in de yer aldığı çevre, partinin ideolojik yönelimi ve örgütlenme biçimi konusunda Barzanî liderliğiyle anlaşmazlık yaşadı. Bu rekabet zaman zaman uzlaşmaya, zaman zaman da ağır çatışmalara dönüştü; Kürt siyasi hayatının sonraki kurumsal yapısını etkiledi."
      },
      {
        "title": "YNK'nin kuruluşu",
        "content": "1975 Cezayir Anlaşması sonrasında önceki Kürt hareketinin ağır yenilgisi yeni bir örgütlenme sürecine yol açtı. Talabanî, Haziran 1975'te kurulan Kürdistan Yurtseverler Birliği'nin (YNK/PUK) başlıca kurucusu oldu. Yeni örgüt farklı sol ve milliyetçi çevreleri bir araya getirmeyi hedefledi. Kuruluşundan sonra Irak merkezi yönetimine karşı siyasi ve silahlı muhalefette yer aldı."
      },
      {
        "title": "Aile hayatı",
        "content": "1970 yılında İbrahim Ahmed'in kızı Hero İbrahim Ahmed ile evlendi. Hero, Kürt siyasi ve kültürel hayatında kendi çalışmalarıyla da tanınır. Talabanî'nin iki oğlu Bafel ve Kubad, sonraki dönemlerde Kürdistan Bölgesi siyasetinde görevler üstlendi. Aile ilişkileri ile siyasi kurumların işleyişi birbirine karıştırılmadan değerlendirilmelidir."
      },
      {
        "title": "1980'ler, Enfal ve Irak muhalefeti",
        "content": "İran-Irak Savaşı ve Baas yönetiminin Kürt bölgelerine yönelik baskısı Talabanî'nin liderlik döneminin en ağır tarihsel koşullarını oluşturdu. Enfal süreci ve Halepçe'de yaşanan kimyasal saldırı, Kürt sivillerin maruz kaldığı şiddetin uluslararası alanda da tartışılmasına yol açtı. Talabanî bu dönemde Irak muhalefetinin farklı unsurlarıyla ilişkiler kurdu."
      },
      {
        "title": "1991 sonrasında Kürdistan Bölgesi",
        "content": "1991 ayaklanmasının ardından kuzey Irak'ta oluşan yeni siyasi ortam, Kürtlerin bölgesel kurumlar oluşturmasına imkân sağladı. 1992 seçimlerinin ardından KDP ve YNK arasında iktidar paylaşımı denendi. Ancak 1990'ların ortasında iki parti arasında yaşanan silahlı iç çatışma ciddi insani ve siyasi sonuçlar doğurdu. 1998 Washington Anlaşması iki tarafın uzlaşma sürecinde önemli bir aşamaydı."
      },
      {
        "title": "Irak Cumhurbaşkanlığı",
        "content": "Saddam Hüseyin yönetiminin 2003'te devrilmesinden sonra Talabanî Irak'ın yeniden yapılanmasında etkili oldu. 2005'te Irak Cumhurbaşkanı seçilmesi, Kürtlerin merkezi devlet düzeyindeki siyasi temsili açısından dönüm noktasıydı. 2014'e kadar sürdürdüğü görevinde, farklı etnik ve mezhepsel siyasi aktörler arasında uzlaşma arayışlarıyla tanındı."
      },
      {
        "title": "Sağlığı, ölümü ve mirası",
        "content": "Aralık 2012'de geçirdiği felç sonrasında aktif siyasi yaşamdan büyük ölçüde uzaklaştı. 3 Ekim 2017'de Berlin'de hayatını kaybetti. Mam Celal olarak anılması, Kürt toplumunda kişiliğine atfedilen yakınlığın ifadesidir. Mirası, diplomasisi ve federal Irak'taki siyasi temsilinin yanında parti içi yönetim, liderlik devri ve Kürtler arası çatışmalar konusundaki eleştirilerle birlikte incelenmelidir."
      }
    ],
    "sources": [
      "Jalal Talabani, former Iraqi president and PUK leader, Rudaw: https://www.rudaw.net/english/categories/kurdistan/1011631",
      "President Jalal Talabani Foundation, Journey from a Leader and Opposition Figure to Head of State in Iraq (kurumsal biyografi): https://www.pjtfoundation.org/english/detail/1337",
      "The Guardian, Jalal Talabani obituary, 4 Ekim 2017: https://www.theguardian.com/world/2017/oct/04/jalal-talabani-obituary",
      "The Washington Post, Jalal Talabani, 3 Ekim 2017: https://www.washingtonpost.com/local/obituaries/jalal-talabani-unifying-former-president-of-iraq-dies-at-83/2017/10/03/64dc51c0-a843-11e7-b3aa-c0e2e1d41e38_story.html",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Jalal_Talabani.jpg"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Jalal_Talabani.jpg",
    "imageCredit": "ABD Tarım Bakanlığı (USDA) / Wikimedia Commons, kamu malı.",
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  },
  {
    "id": "pdf-mustafa-barzani",
    "slug": "mustafa-barzani",
    "name": "Mistefa Barzanî",
    "birth": "1903 (yaygın kabul)",
    "death": "1 Mart 1979",
    "category": "Kürt siyasi önderi",
    "aliases": [
      "Mustafa Barzani",
      "Mustafa Barzanî",
      "Mûstafa Barzanî",
      "Mela Mistefayê Barzanî",
      "Molla Mustafa Barzani",
      "Mela Mistefa",
      "mistefa-barzani",
      "molla-mustafa-barzani"
    ],
    "tags": [
      "Barzan",
      "Mahabad",
      "KDP",
      "1970 özerklik anlaşması"
    ],
    "shortBio": "20. yüzyıl Irak Kürt siyasetinin belirleyici önderlerinden, Mahabad Kürt Cumhuriyeti'nin askerî kadrosunda yer almış ve Kürdistan Demokrat Partisi'nin uzun süreli başkanı olmuş şahsiyet.",
    "biography": [
      {
        "title": "Doğumu ve Barzan çevresi",
        "content": "Mistefa Barzanî, Osmanlı İmparatorluğu döneminde Barzan'da dünyaya geldi. Doğum yılı çoğu biyografide 1903 olarak verilir; Encyclopaedia Iranica'nın ilgili maddesinde 1904 kaydı da bulunur. Barzan'ın dinî ve toplumsal önderlik geleneği ile ailesinin bölgedeki konumu, onun sonraki siyasi hayatının anlaşılmasında önemlidir."
      },
      {
        "title": "Aile ve Irak'ın kuruluş dönemi",
        "content": "Birinci Dünya Savaşı'ndan sonra Irak'ın yeni bir devlet olarak biçimlenmesi, Kürtlerin siyasi statüsünü yeniden tartışmaya açtı. Barzan ailesinin merkezi hükümetle yaşadığı gerilimlerde ağabeyi Şeyh Ahmed Barzanî önemli bir rol oynadı. Mistefa Barzanî'nin gençlik ve yetişkinlik yılları yerel özerklik talepleri, merkezi idareyle çatışmalar ve sürgün deneyimleriyle iç içe geçti."
      },
      {
        "title": "1940'lar ve İran'a geçiş",
        "content": "İkinci Dünya Savaşı yıllarında bölgesel güç dengelerindeki değişim Kürt siyasi hareketlerine yeni bir hareket alanı açtı. Barzanî'nin Irak'taki merkezi yönetimle anlaşmazlıklarının ardından İran'a geçmesi, onun Mahabad çevresinde oluşan Kürt siyasi hareketiyle yakınlaşmasına yol açtı."
      },
      {
        "title": "Mahabad Kürt Cumhuriyeti",
        "content": "1946'da İran'ın Mahabad kentinde Qazî Mihemed öncülüğünde kurulan kısa ömürlü Kürt Cumhuriyeti'nde Barzanî askerî yönetim içinde general olarak görev aldı. Cumhuriyet, bölgedeki Sovyet varlığı ve İran merkezi yönetiminin otoritesini yeniden tesis etme çabası bağlamında gelişti. Aynı yıl sona ermesi, Kürt siyasi tarihindeki en önemli devletleşme deneyimlerinden birinin çöküşü anlamına geldi."
      },
      {
        "title": "KDP ve Sovyetler Birliği yılları",
        "content": "Irak Kürdistan Demokrat Partisi 1946'da kurulduğunda Barzanî başkanlığa seçildi. Mahabad'ın sona ermesinin ardından Sovyetler Birliği'nde uzun yıllar sürgün hayatı yaşadı. 1947 ile 1958 arasındaki bu dönem, Irak'taki siyasi hayatından fiilen uzak kaldığı ancak Kürt hareketinin liderliğiyle bağının devam ettiği bir süreçti."
      },
      {
        "title": "1958'de dönüş",
        "content": "Irak monarşisinin Temmuz 1958'de devrilmesi ve Abdülkerim Kasım'ın iktidara gelmesi, Barzanî'nin Irak'a dönmesini mümkün kıldı. Başlangıçta yeni rejimle ilişkiler görece umut vericiydi. Ancak Kürtlerin siyasi ve idari taleplerinin karşılanması konusunda ortaya çıkan anlaşmazlıklar bu yakınlaşmayı kalıcı kılmadı."
      },
      {
        "title": "1961–1970 ve özerklik müzakereleri",
        "content": "1961'den itibaren Irak merkezi hükümeti ile Kürt hareketi arasında uzun süreli silahlı çatışma yaşandı. Barzanî'nin liderliği bu dönemde siyasi talepler ve müzakere süreçleri üzerinde belirleyiciydi. 11 Mart 1970'te varılan mutabakat Kürtlerin ulusal kimliğinin tanınması ve bölgesel özerklik düzenlenmesi bakımından önemli bir gelişmeydi. Ancak uygulamaya ilişkin anlaşmazlıklar sürdü."
      },
      {
        "title": "Kürt hareketi içindeki görüş ayrılıkları",
        "content": "Barzanî'nin KDP liderliği sırasında İbrahim Ahmed ve Celal Talabanî'nin içinde bulunduğu çevreyle yaşanan ayrışmalar Kürt siyasetindeki farklı ideolojik ve örgütsel yaklaşımları görünür kıldı. Bir yandan Barzanî geniş bir toplumsal desteğe sahipti; diğer yandan parti içindeki otorite ve karar alma süreçleri eleştiriliyordu. Bu ayrımlar daha sonraki Kürt partilerinin oluşumunu da etkiledi."
      },
      {
        "title": "1974–1975 ve Cezayir Anlaşması",
        "content": "1970 mutabakatının uygulanması, özellikle özerk bölgenin sınırları ve Kerkük gibi tartışmalı bölgelerin statüsü konusunda sonuç vermedi. 1974'te çatışmalar yeniden yoğunlaştı. Mart 1975'te Irak ile İran arasında imzalanan Cezayir Anlaşması, İran'ın Kürt hareketine verdiği desteği sona erdirdi. Bu gelişme Barzanî liderliğindeki hareketin çöküşüne ve geniş çaplı göçe yol açtı. Uluslararası desteğin değişkenliği, dönemin Kürt siyasetinin kırılganlığını ortaya koydu."
      },
      {
        "title": "Son yılları ve ölüm",
        "content": "Barzanî, 1975'ten sonra Irak dışında yaşadı ve sağlık sorunları nedeniyle Amerika Birleşik Devletleri'nde tedavi gördü. 1 Mart 1979'da Washington'da hayatını kaybetti. İlk olarak İran'da defnedildi; daha sonra naaşı Barzan'a nakledildi. Mezarının Barzan'da bulunması, ailesinin ve siyasi mirasının doğduğu coğrafyayla bağını simgeler."
      },
      {
        "title": "Kürt tarihindeki yeri",
        "content": "Mistefa Barzanî'nin hayatı, Kürtlerin modern Irak'taki siyasi statü arayışlarının ve sınır ötesi ilişkilerinin önemli bir bölümünü kapsar. Onun mirasını değerlendirirken özerklik müzakereleri, Mahabad deneyimi ve sürgün yılları kadar savaşların sivil halka etkisi, parti içi muhalefet ve bölgesel devletlerin değişen politikaları da dikkate alınmalıdır."
      }
    ],
    "sources": [
      "Encyclopaedia Iranica, Bārzānī: https://www.iranicaonline.org/articles/barzani-the-name-of-a-kurdish-tribe-from-barzan-a-town-in-the-former-hakkari-bahdinan-territory-of-northeastern-iraq/",
      "Washington Kurdish Institute, Mustafa Barzani: https://dckurd.org/2018/07/23/mustafa-barzani/",
      "J. Y. Smith, Gen. Mustafa Barzani, Exiled Kurdish Chieftain, Dies, The Washington Post, 3 Mart 1979: https://www.washingtonpost.com/archive/local/1979/03/03/gen-mustafa-barzani-exiled-kurdish-chieftain-dies/d3982e1e-bb5f-4d13-8105-f9ada7bac486/",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Mustafa_Barzani.jpg"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Mustafa_Barzani.jpg",
    "imageCredit": "Mahabad dönemine ait portre; Wikimedia Commons, tarihî görsel.",
    "originalFileName": "KURDNAME araştırma dosyası",
    "sourceKind": "editorial",
    "importedAt": "2026-11-29",
    "importFormatVersion": 2,
    "legacyBiographyHash": ""
  }
];
const newArchiveSlugs = new Set(newArchivePeople.map(person => person.slug));

export const importedPeople: ImportedPerson[] = [...newArchivePeople, ...([...records, mehmedUzun, celadetBedirxan, eliserKocgiri, leylaBedirxan] as ImportedPerson[]).filter(old => !newArchivePeople.some(person => matches(old, person)))];


function legacyHash(text: string): string {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

function containsOriginalUnstructuredText(
  current: { biography?: BiographySection[] },
  imported: ImportedPerson
): boolean {
  if (!Array.isArray(current.biography) || current.biography.length !== 1) return false;
  const body = current.biography[0]?.content;
  return typeof body === "string" && legacyHash(body) === imported.legacyBiographyHash;
}

function normalizeName(input: string): string {
  return input
    .toLocaleLowerCase("tr")
    .replace(/[ıî]/g, "i")
    .replace(/[êé]/g, "e")
    .replace(/ş/g, "s")
    .replace(/ğ/g, "g")
    .replace(/ç/g, "c")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function matches(person: { slug: string; name: string }, record: ImportedPerson): boolean {
  const keys = [record.slug, record.name, ...record.aliases].map(normalizeName);
  return keys.includes(normalizeName(person.slug)) || keys.includes(normalizeName(person.name));
}

export function findImportedPerson(slugOrName: string): ImportedPerson | null {
  const key = normalizeName(slugOrName);
  return importedPeople.find((person) =>
    [person.slug, person.name, ...person.aliases].some((value) => normalizeName(value) === key)
  ) || null;
}

export function mergeImportedPeople<T extends { id: string; slug: string; name: string }>(remote: T[]): T[] {
  const result = [...remote];
  for (const record of importedPeople.filter((item) => isCurrentArchiveEdition(item.slug))) {
    const index = result.findIndex((entry) => matches(entry, record));
    if (index >= 0) {
      const entry = result[index] as T & { archiveEdition?: string };
      if (!hasArchiveEdition(record.slug, entry.archiveEdition)) {
        result[index] = { ...entry, name: record.name, shortBio: record.shortBio, ...(newArchiveSlugs.has(record.slug) ? { birth: record.birth, death: record.death, imageUrl: (entry as T & { imageUrl?: string }).imageUrl || record.imageUrl } : {}) } as T;
      }
    }
  }
  for (const person of importedPeople) {
    if (!result.some((entry) => matches(entry, person))) {
      result.push(person as unknown as T);
    }
  }
  return result;
}

export function mergeImportedPerson<T extends {
  id: string;
  slug: string;
  name: string;
  biography?: BiographySection[];
  shortBio?: string;
  sources?: string[];
}>(remote: T | null, requestedSlug: string): T | null {
  const imported = importedPeople.find((person) =>
    [person.slug, person.name, ...person.aliases].some((value) => normalizeName(value) === normalizeName(requestedSlug)) ||
    (remote !== null && matches(remote, person))
  );
  if (!imported) return remote;
  if (!remote) return imported as unknown as T;
  if (isCurrentArchiveEdition(imported.slug) && !hasArchiveEdition(imported.slug, (remote as T & { archiveEdition?: string }).archiveEdition)) {
    return {
      ...remote,
      name: imported.name,
      birth: imported.birth,
      death: imported.death,
      shortBio: imported.shortBio,
      biography: imported.biography,
      sources: imported.sources,
      tags: imported.tags,
      ...(newArchiveSlugs.has(imported.slug) ? { imageUrl: (remote as T & { imageUrl?: string }).imageUrl || imported.imageUrl, imageCredit: (remote as T & { imageUrl?: string; imageCredit?: string }).imageUrl ? (remote as T & { imageCredit?: string }).imageCredit : imported.imageCredit } : {}),
    } as T;
  }
  const legacyBiography = containsOriginalUnstructuredText(remote, imported);
  const existingBiography = !legacyBiography && Array.isArray(remote.biography) &&
    remote.biography.some((section) => typeof section.content === "string" && section.content.trim().length > 0);
  const revisedSlugs = new Set([
    "abdurrahman-qasimlo", "dildar", "haci-qadire-koyi", "leyla-qasim",
    "sex-mehmude-berzenci", "celadet-ali-bedirxan",
    "eliser-kocgiri", "leyla-bedirxan",
  ]);
  const contentLength = (sections?: BiographySection[]) =>
    (sections || []).reduce((total, section) => total + (section.content?.length || 0), 0);
  // Prefer the longer, sectioned archival revision over a stale short Firebase copy.
  // Explicitly preserve any Firebase biography that is at least as detailed.
  const preferRevised = revisedSlugs.has(imported.slug) &&
    contentLength(imported.biography) > contentLength(remote.biography);
  return {
    ...imported,
    ...remote,
    biography: preferRevised || !existingBiography ? imported.biography : remote.biography,
    shortBio: remote.shortBio?.trim() ? remote.shortBio : imported.shortBio,
    sources: Array.isArray(remote.sources) && remote.sources.length ? remote.sources : imported.sources,
  } as T;
}
