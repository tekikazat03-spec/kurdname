import faikBucak from "@/data/faik-bucak.json";
import records from "@/data/imported-biographies.json";
import thirdBatchRecords from "@/data/biographies-2026-12-25.json";
import { applyBiographyRevision } from "@/lib/biography-revisions";
import hesenZirek from "@/data/hesen-zirek.json";
import mehmedUzun from "@/data/mehmed-uzun.json";
import celadetBedirxan from "@/data/celadet-ali-bedirxan.json";
import eliserKocgiri from "@/data/eliser-kocgiri.json";
import leylaBedirxan from "@/data/leyla-bedirxan.json";

export type BiographySection = { title?: string; content?: string };
export type ImportedPerson = {
  id: string;
  name: string;
  author?: string;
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
  "id": "archive-haco-aga",
  "slug": "haco-aga",
  "name": "Haco Ağa (Haco Axayê Hevêrkan)",
  "imageUrl": "https://upload.wikimedia.org/wikipedia/commons/9/9a/Hadjo_Agha.jpg",
  "imageCredit": "Haco Ağa, 1920’ler; Nezirê Cibo / Kovara Bîr arşivi; fotoğrafçı bilinmiyor, Commons PD-Turkey",
  "birth": "19. yüzyılın ikinci yarısı (kesin değil)",
  "death": "Nisan 1940",
  "category": "Aşiret lideri ve siyasi şahsiyet",
  "aliases": [
    "Haco Ağa",
    "Hajo Agha",
    "Hacho Agha",
    "III. Haco",
    "Haco Axayê Hevêrkan",
    "Haco Axayê Heverkan"
  ],
  "tags": [
    "Hevêrkan",
    "Xoybûn",
    "Cezîre",
    "Kürt siyasi tarihi"
  ],
  "shortBio": "Hevêrkan konfederasyonunun önde gelen liderlerinden, 1926 yılında Suriye’ye geçen ve 1927’de Xoybûn’un kuruluşuna katılan Kürt siyasi şahsiyeti. Fransız mandası döneminde Cezîre’nin toplumsal, ekonomik ve siyasi dönüşümünde rol oynamıştır.",
  "originalFileName": "KURDNAME tarihsel araştırma",
  "sourceKind": "research",
  "importedAt": "2026-12-02",
  "importFormatVersion": 1,
  "legacyBiographyHash": "haco-aga-2026-12-02",
  "biography": [
    {
      "title": "Tarihsel kişiliği",
      "content": "III. Haco olarak da anılan Haco Ağa’nın hayatı, Osmanlı taşra düzeni ile modern ulus devletlerin kuruluşu arasındaki geçişi yansıtır. Midyat çevresindeki yerel liderlik mücadelesinden Suriye’deki bölgesel siyasete uzanan kariyeri, aşiret yönetimi, devlet otoritesi, sınırların oluşumu ve Kürt ulusal örgütlenmesi arasındaki ilişkileri görünür kılar. Onu yalnızca bir aşiret reisi veya yalnızca bir milliyetçi örgüt üyesi olarak değerlendirmek, yaşamındaki farklı evreleri açıklamakta yetersiz kalır.\n\nHaco’nun bağlı bulunduğu toplumsal çevre, modern siyasi partilerin henüz kırsal toplumda güçlü bir kurumsal tabana sahip olmadığı bir dünyaydı. Bu nedenle şahsi ilişkiler, aile dayanışması ve yerel nüfuz siyasi örgütlenmenin önemli bileşenleri olarak kaldı. 1920’lerin ikinci yarısında Xoybûn’a katılması bu birikimi yeni bir siyasi çerçeveye taşıdı."
    },
    {
      "title": "Doğumu, ailesi ve adlandırma",
      "content": "Haco Ağa’nın kesin doğum günü ve doğum yılı konusunda kaynaklar yeterince açık değildir. Bu kayıtta belirli bir yıl, köy veya ebeveyn adı kesin bir nüfus kaydıyla desteklenmediğinden kullanılmamıştır. Avrupa dillerindeki Hajo ve Hacho yazımları ile Türkçe Haco Ağa ve Kürtçe Haco Axayê Hevêrkan ifadeleri aynı tarihsel şahsiyeti anlatır.\n\nMartin van Bruinessen’in Hevêrkan üzerine araştırmasında III. Haco adı kullanılır. Bu numaralandırma, konfederasyonun önde gelen ailesinde tekrarlanan isimlerin birbirine karıştırılmasını önlemek bakımından önemlidir. Araştırmada Mala Osman adıyla anılan ailenin kısmi soyağacı yer alır. Ancak kısmi bir aile şeması, çocukluk ve eğitim yıllarına ilişkin eksik bilgileri kendiliğinden tamamlamaz. Bu nedenle aileye ilişkin sözlü rivayetler ile çağdaş kayıtların birbirinden ayrılması gerekir."
    },
    {
      "title": "Tur Abdin coğrafyası ve Hevêrkan",
      "content": "Hevêrkan’ın tarihsel yurdu, Mardin ile Cizre arasındaki Tur Abdin çevresidir. Midyat ve yakınındaki kırsal yerleşimler, farklı dil ve inanç topluluklarının uzun süre bir arada yaşadığı bir alan oluşturuyordu. Tarım, hayvancılık ve yerel ticaret, aşiret ilişkilerinin ekonomik zeminini meydana getiriyordu.\n\nHevêrkan tek bir soy çizgisinden gelen, değişmez bir topluluk değildi. Konfederasyon niteliği, farklı yerel grupların kendi liderlerini koruyabilmesine ve ortak bir üst otoriteyle ilişki kurabilmesine imkân veriyordu. Müslüman Kürtler, Êzidîler ve Hristiyan toplulukların ilişkileri bu bağlamda incelenmelidir. Bir konfederasyon reisinin etkisi bütün üyeler üzerinde sürekli ve mutlak değildi; bağlılıklar ekonomik koşullara, güvenlik ihtiyacına ve rekabet eden liderlere göre değişebiliyordu."
    },
    {
      "title": "Osmanlı’dan Cumhuriyet’e geçiş",
      "content": "Haco’nun gençlik ve yetişkinlik dönemlerinin ayrıntıları eksik olmakla birlikte, onun yükseldiği çevre Osmanlı merkeziyetçiliğinin taşra üzerindeki etkisinin arttığı bir dönemden geçmişti. Yerel yöneticiler ve aşiret ileri gelenleri arasındaki ilişkiler, vergi, güvenlik ve siyasi sadakat meseleleri etrafında şekilleniyordu.\n\nBirinci Dünya Savaşı, bu düzeni ağır biçimde sarstı. Bölgenin Hristiyan halkları kitlesel tehcir ve şiddete maruz kaldı; savaşın ardından eski idari dengeler çözüldü. Hevêrkan içerisindeki yerel himaye ve çatışma ilişkileri bu geniş tarihsel ortamdan ayrı düşünülemez. Haco’nun kendisine ilişkin kanıtlanmamış kurtarma veya şiddet anlatıları ise kesin kişisel eylemler olarak kayda geçirilmemelidir."
    },
    {
      "title": "Ali Batî sonrası liderlik rekabeti",
      "content": "Van Bruinessen, konfederasyon tarihini aktarırken Elik adıyla da bilinen liderin 1919’da öldürülmesinin ardından ortak otoritenin parçalanmasına dikkat çeker. Çelebi ve Serhan’ın çevresinde toplanan gruplar ile III. Haco’yu tanıyan kesimler arasında yeni bir siyasi denge ortaya çıktı. Bazı yerel gruplar ise bağımsız kaldı.\n\nBu dönemde liderlik yalnızca mirasla kazanılan bir makam değildi. Yerleşimlerin hangi liderin korumasını tercih ettiği, aileler arasındaki anlaşmazlıklar ve kaynakların paylaşımı otoritenin yeniden oluşmasında etkiliydi. Haco’nun yükselişi de konfederasyonun bütününün bir anda kendisine bağlanması anlamına gelmedi. Rakipleri varlıklarını sürdürdü; Haco farklı alt topluluklarda destek edinerek konumunu genişletti."
    },
    {
      "title": "1925 hareketi ve siyasi tutum",
      "content": "Şeyh Said öncülüğündeki 1925 ayaklanması sırasında Haco’nun tutumu, sonraki Xoybûn faaliyetlerinden farklıydı. Van Bruinessen’in anlatısına göre hükümetin çağrısına uyan Hevêrkan kesimleri içinde yer aldı fakat ayaklananlarla doğrudan karşılaşmaktan kaçındı. Bu anlatı, Haco’nun o dönemde ayaklanmanın liderlerinden biri olarak gösterilmesini desteklemez.\n\nAraştırmacıların Haco’nun neden bu yolu seçtiğine ilişkin yorumları, kesin olarak belgelenmiş kişisel niyetlerden ayrılmalıdır. Yerel otoritesini korumak, siyasi riskleri sınırlamak ve rakipleriyle ilişkilerini gözetmek olası açıklamalar olsa da bunlar doğrudan kendi ifadeleriyle doğrulanmış değildir. 1925’in ardından merkezi yönetimle ilişkileri değişmiş ve ertesi yıl açık çatışmaya dönüşmüştür."
    },
    {
      "title": "1926 kırılması ve ayaklanma",
      "content": "1926 baharında Haco’nun merkezi yönetimle karşı karşıya gelmesi yaşamının en önemli dönüm noktasıdır. Midyat ve çevresinde ortaya çıkan silahlı ayaklanma, daha geniş bir aşiret dayanışması oluşturma girişimiyle bağlantılıydı. Bununla birlikte diğer aşiretlerin tamamı Haco’nun etrafında birleşmedi.\n\nVan Bruinessen ayaklanmanın nedenlerinin tam olarak aydınlatılamadığını belirtir. 1925 sonrasındaki devlet politikalarının etkisi, önceki yerel rekabetler ve siyasi örgütlenme arayışları birlikte değerlendirilmelidir. Hareketin başarısız olması üzerine Haco Suriye’ye çekildi. Bu gelişme, Türkiye’deki eski liderlik alanının kaybedilmesiyle birlikte sınırın güneyinde yeni bir toplumsal ve siyasi çevre kurulmasına yol açtı."
    },
    {
      "title": "Sınırın oluşumu ve göçün anlamı",
      "content": "Türkiye ile Fransız mandası altındaki Suriye arasındaki sınır, önceden yakın ekonomik ve akrabalık ilişkileri içindeki yerleşimleri farklı idari sistemlere ayırdı. Haco’nun göçü bu değişimin kişisel bir örneği olmakla beraber, kendisine bağlı ailelerin yaşam düzenini de etkiledi.\n\nGöç edenlerin barınma, arazi edinme ve geçim ihtiyaçları yeni bir siyasi ilişki ağını gerekli kılıyordu. Sınırın güneyindeki yerel topluluklar ise yeni gelenlerle toprak ve otorite paylaşımı konusunda farklı tutumlar geliştirebiliyordu. Bu nedenle Suriye’ye geçiş yalnızca bir sürgün anlatısı değil, toplumsal yeniden yapılanma süreci olarak da ele alınmalıdır."
    },
    {
      "title": "Fransız manda yönetimiyle ilişkiler",
      "content": "Haco’nun Suriye’de konum kazanması, Fransız yönetiminin kuzeydoğudaki yerel aktörlerle geliştirdiği ilişkilerle yakından bağlantılıydı. Fransızlar idari nüfuzlarını genişletmeye çalışırken, göç etmiş aşiret liderleri yerleşim ve güvenlik konusunda yeni güvenceler arıyordu. Arap Tay ve Kürt Miran çevreleriyle ilişkiler de bu dönemin yerel siyasetinin parçasıydı.\n\nBu ilişkinin tarafları aynı hedeflere sahip değildi. Manda yönetiminin önceliği kendi idari ve stratejik çıkarlarıydı; Haco’nun faaliyetleri ise aşiret mensuplarının geleceği, kendi nüfuzu ve Kürt siyasi örgütlenmesi gibi farklı amaçları içeriyordu. Fransız desteği sağladığı imkânlar kadar, Haco’nun yerel rakipleri ve bazı Kürt aydınları nezdinde eleştirilmesine de zemin hazırladı."
    },
    {
      "title": "Tirbê Spî ve ekonomik dönüşüm",
      "content": "Fuccaro’nun araştırmasına göre Haco, 1926’da yaklaşık dört yüz aileyle Suriye’ye geçti. 1927’de Tirbê Spî’de (Qubur el-Bid) sürekli yerleşim hakkı elde etti; 1931’de Hasekê’deki konumu güçlendi. Bu tarihte nüfuz ettiği tarımsal mülklerin on dört köye ulaştığı belirtilir.\n\nYerleşik tarımın gelişmesi, aşiret mensuplarının hayatını ve liderlik ilişkilerini değiştirdi. Arazi sahibi olmak, üretimden gelir elde etmek ve yerel idareyle ilişki kurmak, geleneksel aşiret liderliğine yeni ekonomik araçlar ekledi. Bu dönüşüm her topluluk için aynı sonucu doğurmadı. Mülkiyetin belirli aileler etrafında yoğunlaşması ile yerel halkın çıkarları arasındaki farklılıklar da hesaba katılmalıdır."
    },
    {
      "title": "Xoybûn’un kuruluşu",
      "content": "1927 Ekiminde Lübnan’da kurulan Xoybûn, Kürt siyasi örgütlenmesinin sürgün koşullarında yeniden biçimlendiği bir dönemin ürünüdür. Jordi Tejel, Haco Ağa’yı Ekim 1927’de Lübnan’ın Bihamdun kentinde toplanan kuruluş kongresinin katılımcıları arasında gösterir. Seîd Veroj’un aktardığı 30 Ağustos 1928 tarihli İngiliz istihbarat raporunda ise Haco Ağa, Xoybûn’un faal üyeleri arasında geçer. Örgüt, Osmanlı sonrası farklı siyasi tecrübelerden gelen kişileri Kürt ulusal hedefleri etrafında bir araya getirmeye çalıştı.\n\nHaco’nun örgütle ilişkisini önemli kılan husus, kırsal topluluklarla şehirli siyasi çevreler arasında kurabileceği bağlantılardı. Aşiretlerin örgütsel yapıya katılması, ulusal kimliğin yalnızca aydın çevrelerinin tartışma konusu olarak kalmaması bakımından önemliydi. Ancak geleneksel liderlerin ve eğitimli siyasi kadroların öncelikleri her zaman örtüşmüyordu."
    },
    {
      "title": "Ağrı hareketiyle bağlantısı",
      "content": "Xoybûn, Ağrı merkezli hareketin siyasi örgütlenmesinde etkiliydi. Haco’nun adı bu dönemde Suriye sınırındaki faaliyetler ve aşiretler arası ilişkiler bağlamında geçmektedir. Van Bruinessen, Haco’nun Ağrı’daki mücadeleye destek amacı taşıyan sınır ötesi girişimlerinden söz eder.\n\nHaco’nun Ağrı’daki komuta yapısının başında bulunduğunu ileri sürmek için yeterli dayanak yoktur. İhsan Nuri Paşa’nın sahadaki rolü ile Haco’nun Suriye merkezli faaliyetleri ayrı değerlendirilmelidir. Bu ayrım Xoybûn’un siyasi ağının farklı bölgelerde farklı biçimlerde işlediğini anlamayı kolaylaştırır."
    },
    {
      "title": "Kürt aydınları ve kültürel çevreler",
      "content": "Xoybûn çevresinde Celadet Alî Bedirxan gibi aydınlarla aşiret liderleri ortak siyasi meseleler etrafında buluştu. 1930’larda Kürtçe basın ve edebiyat, sürgün çevrelerinde ulusal kimliğin tartışıldığı önemli alanlar haline geldi. Hawar dergisi bu kültürel dönüşümün başlıca örneklerindendir.\n\nFuccaro, Haco’nun Hawar çevresindeki kültürel canlanmaya katıldığını belirtir. Bu katılım onun doğrudan dilbilimci veya derginin kurucusu olduğu anlamına gelmez. Haco’nun kültürel faaliyetleri toplumsal nüfuzu ve siyasi ilişkileri bağlamında anlaşılmalıdır.\n\nHawar’ın 23 Ocak 1933 tarihli 15. sayısı, Haco Ağa’nın Hevêrkan ağzıyla dikte ettiği “Şêx û axa û mineweran” başlıklı metni yayımladı. Derginin Fransızca yayın notuna göre metin hem Arap hem Latin harfleriyle basıldı; Latin harfli nüsha Hevêrkan ağzını belgelemek için yayımlandı. Haco, eğitimli Kürt gençleriyle şeyh ve ağaların birlikte çalışmasını savunuyor ve 1925 Şêx Seîd hareketinin neden başarısız olduğuna dair kendi görüşünü aktarıyordu. Derginin 17. sayısında Evîn Cîwelek takma adıyla yayımlanan yanıt, özellikle Şêx Seîd’e kimlerin karşı çıktığı konusunda Haco’ya itiraz etti."
    },
    {
      "title": "Şengal ile ilişkiler",
      "content": "Fransız arşivlerine dayanan sınır oluşumu araştırmaları, Haco’nun Kürt ulusal düşüncesinin aşiretler arasında yayılmasına yönelik çalışmalarının Suriye Cezîresi ile sınırlı kalmadığını, Şengal çevresine de uzandığını kaydeder.\n\nŞengal’in Êzidî topluluklarının kendine özgü dini kurumları ve yerel siyasi ilişkileri bulunuyordu. Bu toplulukların tamamını tek bir siyasi tutuma sahipmiş gibi değerlendirmek yanlış olur. Haco’nun temasları, sınırların yeni oluştuğu dönemde farklı bölgelerdeki toplumsal ağların devam ettiğini gösteren örneklerdendir."
    },
    {
      "title": "1936–1938 Cezîre özerklik hareketi",
      "content": "Fransa ile Suriye arasındaki 1936 antlaşması görüşmeleri, manda rejiminin sona ermesi ihtimalini gündeme getirdi. Cezîre’deki bazı Kürt ve Hristiyan ileri gelenleri, yeni merkezi yönetim içerisinde bölgenin özel bir statüye sahip olmasını savundu. Haco bu bölgesel hareketin önde gelen isimleri arasındaydı.\n\n1938 tarihli Cezîre manifestosuna ilişkin akademik aktarımlar, özel idari statü ve uluslararası güvence taleplerini ortaya koyar. Hareketin bu aşamadaki talepleri Suriye vatandaşlığını reddetmekten ziyade ülke içinde belirli idari ve güvenlik güvenceleri elde etmeye yönelikti. Bu nedenle Xoybûn’un Türkiye’ye dönük bağımsızlık hedefleriyle Cezîre’nin bölgesel taleplerini birbirine eşitlemek doğru değildir."
    },
    {
      "title": "Kürt-Hristiyan siyasi iş birliği",
      "content": "Cezîre hareketinde çeşitli Kürt ve Hristiyan ileri gelenlerinin ortaklaşması, farklı toplulukların yeni merkezi idare karşısındaki kaygılarıyla ilişkiliydi. Bununla beraber ittifak bütün Kürtleri veya bütün Hristiyanları temsil etmiyordu. Merkezi yönetimle bütünleşmeyi savunan yerel aktörler de vardı.\n\nİttifakın 1938’e doğru çözülmesi, ortak taleplerin kalıcı bir siyasi birlik oluşturmak için yeterli olmadığını gösterdi. Haco, manda yönetimiyle bağlarını sürdürdü. Hareketin değerlendirilmesinde yerel toplulukların çıkarları ile Fransız yönetiminin politikaları ayrı ayrı ele alınmalıdır."
    },
    {
      "title": "Son yılları ve ölümü",
      "content": "Haco Ağa 1940 yılının nisan ayında hayatını kaybetti. Fransız arşivlerine atıf yapan çalışmalar, ölümüne kadar manda yönetimiyle yakın ilişkilerinin sürdüğünü göstermektedir. Ehmed Namî’nin Hawar’ın 30. sayısında yayımlanan “Diljaniya Haco Axa” adlı ağıdı, ölümünü 22 Nisan 1940’a tarihler ve ertesi gün tabutun mezara ulaştığını anlatır. Kaynaklar ölüm günü konusunda ayrıldığı için biyografinin tarih alanında yalnızca ay ve yıl gösterilmiştir.\n\nCezîre kronolojisi üzerine ikincil bir derleme, mezarının Qamişlo ile Demir Kapı arasındaki Dûger’de bulunduğunu aktarır. Bu ayrıntının özgün mezar kaydıyla ayrıca doğrulanması gerekir. Zehirlenme iddialarına ilişkin sözlü anlatılar bulunmakla birlikte, bunları doğrulayan kesin tıbbi veya adli belge ortaya konulmadan ölüm sebebi olarak kabul edilemez."
    },
    {
      "title": "Tarihsel mirası ve araştırma sınırları",
      "content": "Haco Ağa’nın hayatı, Kürt siyasi tarihinin yalnızca örgütlerin kuruluşları ve ayaklanmalar üzerinden anlaşılamayacağını gösterir. Yerleşim, toprak mülkiyeti, sınırlar, devletlerle ilişkiler ve çok inançlı toplumsal yapı da siyasi dönüşümün temel unsurlarıdır. Haco’nun 1925’teki tutumu ile sonraki Xoybûn üyeliği, bu değişken ilişkilerin açık örneklerindendir.\n\nBu biyografide kesin doğum yılı, kişisel niyetler, ölüm nedeni ve doğrulanmamış aile ayrıntıları açık bırakılmıştır. Van Bruinessen’in sözlü tarih ve toplumsal yapı araştırması, Fuccaro’nun Suriye Kürtleri üzerine çalışması ve Fransız belgelerine dayanan sınır tarihi araştırmaları farklı bakış açıları sunar. Yeni belgeler ortaya çıktığında kaydın genişletilmesi, tarihsel arşivin doğruluğunu korumanın bir parçasıdır."
    }
  ],
  "sources": [
    "Görsel kaynağı ve künye (Commons PD-Turkey) | https://commons.wikimedia.org/wiki/File:Hadjo_Agha.jpg",
    "Martin van Bruinessen, Agha, Shaikh and State: The Social and Political Structures of Kurdistan, Heverkan incelemesi | https://dspace.library.uu.nl/bitstream/handle/1874/420970/ASS_Zed.pdf?sequence=1#page=112",
    "Martin van Bruinessen, Haco ve Heverkan konfederasyonu, Türkçe metin | https://www.mizizex.net/tr/kitap-edebiyat/martin-van-bruinessen-haco-ve-heverkan-konfederasyonu",
    "Nelida Fuccaro, Sömürge Yönetimi Altındaki Suriye’de Kürtler ve Kürt Milliyetçiliği: Siyaset, Kültür ve Kimlik | https://kovarabir.com/yazi/somurge-yonetimi-altindaki-suriyede-kurtler-nelida-fuccarove-kurt-milliyetciligi-siyaset-kultur-ve-kimlik/?lang=kmr",
    "Rethinking State and Border Formation, s. 112 ve Fransız arşiv referansları | https://edinburghuniversitypress.com/pub/media/ebooks/9781399503679.pdf#page=121",
    "Cezîre kronolojisi, Fransız belgelerine ve tarih çalışmalarına dayalı ikincil derleme | https://almuharir.net/jazira/",
    "Hawar, sayı 15 (23 Ocak 1933), Haco Ağa’nın metni ve yayın notu, özgün baskı | https://bnk.institutkurde.org/images/pdf/1UFEMGV7RH.pdf#page=309",
    "Hawar, sayı 15, “Şêx û axa û mineweran”, okunabilir çevriyazı | https://bnk.institutkurde.org/images/pdf/1UFEMGV7RH.pdf#page=538",
    "Hawar, sayı 17, Evîn Cîwelek’in Haco Ağa’ya yanıtı | https://bnk.institutkurde.org/images/pdf/1UFEMGV7RH.pdf#page=545",
    "Hawar, sayı 30 (1 Temmuz 1941), Ehmed Namî, “Diljaniya Haco Axa” | https://bnk.institutkurde.org/images/pdf/DX8L5PTACN.pdf#page=69",
    "Jordi Tejel, La Ligue Khoyboun (1927–1944), Bihamdun kongresi ve katılımcılar, s. 8–9 | https://api.pageplace.de/preview/DT0400.9782296180017_A24212019/preview-9782296180017_A24212019.pdf#page=7",
    "Seîd Veroj, Memduh Selim ve Xoybûn’un Kuruluş Çalışmaları (8), kongre listeleri ve 1928 raporu | https://www.rupelanu.org/seid-veroj-memduh-selim-ve-xoybun-hoybunun-kurulus-calismalari-8-30112h.htm"
  ]
},
  hesenZirek,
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
        "content": "Süreyya Bedirxan, 1883 yılında, Botan emirliğinin eski yönetici ailesinin Osmanlı coğrafyasının farklı şehirlerine dağılmış olduğu bir dönemde dünyaya geldi. Babası hukukçu ve siyasetçi Emin Ali Bedirxan, dedesi Botan emiri Bedirxan Beg'di. Doğum yeri hakkında İstanbul ve Suriye'yi gösteren farklı biyografik kayıtlar bulunduğundan kesin bir şehir belirtilmemiştir. Ailenin sürgün deneyimi ile modern eğitim ve bürokrasiye katılımı, sonraki kuşağın siyasi dünyasını anlamak bakımından önemlidir.\n\nAilenin 1847 sonrasında yaşadığı dağılma, Süreyya'nın doğduğu dünyanın en belirleyici tarihsel arka planıdır. Botan'daki eski emirlik düzeni artık mevcut değildi. Ailenin farklı kolları Şam, İstanbul ve başka Osmanlı şehirlerinde memuriyet, eğitim ve yayıncılık gibi alanlara yönelmişti. Süreyya'nın babasının ailesi de bu dönüşümün içindeydi. Celadet ve Kamuran onun küçük kardeşleriydi. Aynı aileden çıkan bu üç aydının farklı çalışma alanları, bir kuşağın Kürt kimliğini korumak için yalnızca geleneksel siyasi otoriteye değil, modern yazılı kültüre ve uluslararası ilişkilere başvurduğunu gösterir.\n\nCelal Temel'in biyografisi Süreyya'nın Suriye'de doğduğunu, İstanbul'da Mekteb-i Sultânî ile ilişkili bir öğrenim gördüğünü ve 1905 yılında mezun olduğunu aktarır. Öğrenim dalına ilişkin farklı tanımlamalar bulunduğundan, bir diploma kaydı görülmeden kesin meslek unvanı verilmemiştir. İstanbul'daki okul hayatının onun farklı düşünce çevrelerini tanımasına imkân veren bir dönem olduğu söylenebilir; ancak çocukluk hayatına ilişkin kişisel mektupları veya günlükleri elde olmadan özel hayatı hakkında kesin bir portre çizilemez."
      },
      {
        "title": "Geç Osmanlı döneminde siyasi düşünce",
        "content": "İmparatorluğun son yıllarında Kürt aydınları arasında kültürel haklar, eğitim, idari özerklik ve bağımsızlık gibi farklı fikirler tartışılıyordu. Süreyya'nın faaliyetleri, Bedirxan ailesinin bütün üyelerine tek bir siyasi tutum atfetmeden, bu tartışmaların içinde değerlendirilmelidir. İttihat ve Terakki ile yaşanan ayrılıklar ve savaş yıllarının yarattığı ortam, onun ülke dışındaki siyasi faaliyetlerine zemin hazırladı.\n\n1905 yılında tutuklandığını ve birkaç yıllık cezaevi ve sürgün dönemi geçirdiğini Celal Temel aktarır. 1906'da İstanbul Şehremini Rıdvan Paşa'nın öldürülmesiyle bağlantılı soruşturma Bedirxan ailesinin çok sayıda mensubunu etkiledi. Aile adı nedeniyle karşılaşılan toplu baskı ile bir kişiye atfedilebilecek hukuki sorumluluk ayrı meselelerdir. Bu nedenle Süreyya'nın bu vakadaki konumu hakkında mahkeme belgesi olmadan hüküm verilmemelidir.\n\n1908 Meşrutiyeti'nin ilanı basın ve cemiyetler için yeni bir dönem açtı. Kürt aydınlarının İstanbul'da yürüttüğü çalışmalar başlangıçta anayasal düzen içerisinde kimlik ve eğitim meselelerini gündeme getirmek için imkân sağladı. Bununla birlikte Süreyya'nın hayatında bu açıklık uzun sürmedi. 1909 sonrasındaki tutuklanmalar ve İstanbul'a dönüş girişimleri, siyasi yayın yapmanın ne derece kırılgan bir zeminde olduğunu ortaya koymaktadır. 1913'e gelindiğinde sürgün deneyimi onun hayatında tekrar belirleyici olmuştu."
      },
      {
        "title": "Kurdistan gazetesi: İstanbul ve Mısır",
        "content": "Kürt basınının ilk gazetesi olan Kurdistan, 1898 yılında amcası Mikdad Midhat Bedirxan tarafından Kahire'de çıkarılmıştı. Süreyya ilk gazetenin kurucusu değildir. II. Meşrutiyet’in ardından Kurdistan’ı İstanbul’da yeniden yayımladı. Kasım 1908 tarihli Osmanlı Dâhiliye Nezâreti yazışması (BOA, DH.MKT 2651/48), Süreyya’nın bir yüzü Türkçe, diğer yüzü Kürtçe olacak haftalık bir Kurdistan gazetesi için ruhsat istediğini gösterir. Bu belge, ruhsat başvurusuna ilişkin yazışmadır; gazetenin ilk baskı tarihini göstermez. Seîd Veroj, günümüze ulaşan 3. sayıyı 25 Şubat 1909’a, 4. sayıyı 18 Mart 1909’a tarihler. İstanbul yayınının kesin başlangıç tarihi bilinmiyor. Barbara Henning'in araştırmasına göre 1918'de Kürt bağımsızlığı için bir komite oluşturdu ve aynı adı taşıyan yayın geleneğini yeniden canlandırdı. Böylece basın aracılığıyla Kürtlerin taleplerini farklı ülkelerdeki okuyuculara ulaştırmayı amaçladı.\n\nKurdistan gazetesinin önemi yalnızca ilk Kürt gazetesi olmasından kaynaklanmaz. Kürtçe yazının siyasi düşünceleri tartışmak için kullanılabileceğini gösteren bir yayın geleneği yaratması da önemlidir. Gazetenin farklı dönemleri birbirinden ayrılmalıdır: Mikdad Midhat'ın 1898'deki girişimi ile Süreyya'nın daha sonraki yayın çalışmaları aynı tarihli bir kuruluş değildir. Gazetenin adı, süreklilik taşıyan bir düşünce çevresinin simgesine dönüşmüştü.\n\nSüreyya'nın Kahire'ye yönelmesi Mısır'ın Osmanlı sonrası siyasi basın ve göçmen aydın çevreleri açısından taşıdığı anlamla bağlantılıdır. Orada farklı dillerde yazan gazetecilerle ve çeşitli siyasi gruplarla aynı kamusal alan içerisinde faaliyet gösterebildi. Bir gazetecinin bir komite içinde görev alması, yayıncılık ile siyasi temsilin birbirinden ayrılmadığı bu dönemin özelliğiydi. Elde bulunan sayılar incelenmeden gazetenin her nüshasının içeriğini veya hangi yazıların Süreyya'ya ait olduğunu belirlemek mümkün değildir."
      },
      {
        "title": "Birinci Dünya Savaşı sonrasında diplomasi",
        "content": "Osmanlı İmparatorluğu'nun çözülmesinin ardından Kürtlerin siyasi geleceği uluslararası antlaşmaların ve sınır düzenlemelerinin konusu oldu. British Library'nin 1918–1920 dönemi arşiv kataloğunda Kürt Bağımsızlık Komitesi adına genel sekreter Süreyya Bedirxan'ın yazışmaları ve bir dilekçe kaydı bulunmaktadır. Bu kayıt, faaliyetlerinin yalnızca sonradan yazılmış hatıralara dayanmadığını gösterir. Ancak yabancı devletlerle temas kurmak, bu devletlerin Kürt bağımsızlığını desteklediği anlamına gelmez.\n\nSavaşın bitiminde ortaya çıkan siyasi boşluk, farklı milletlerin geleceğini barış konferanslarının gündemine taşıdı. Kürtler adına konuştuğunu belirten birden fazla siyasi çevre bulunuyordu. Şerif Paşa'nın Paris'teki temsil girişimi ile Süreyya'nın Kahire'deki komitesi ayrı yapılardı. Bu nedenle birinin sunduğu belgeyi diğerinin kaleme aldığını söylemek doğru olmaz.\n\n1920 Sevr Antlaşması'nın Kürtlere ilişkin hükümleri belirli koşullara bağlı bir siyasi gelecek tasavvur ediyordu. Antlaşmanın uygulanmaması ve 1923 Lozan Antlaşması'nın ardından ortaya çıkan yeni düzen, Süreyya'nın mensubu olduğu kuşağın diplomatik beklentilerini kökten değiştirdi. Onun dış kamuoyuna yönelik metinleri bu değişen ortam içerisinde okunmalıdır. British Library ve Qatar Digital Library katalogları, dönemin İngiliz idaresinin Kürt komitelerinden gelen talepleri nasıl kayda geçirdiğini araştırmak için kullanılabilir. Arşivde bir dilekçenin bulunması, içeriğinin İngiliz hükümetince kabul edildiğinin kanıtı değildir."
      },
      {
        "title": "Sürgün ve Mısır'daki çalışmalar",
        "content": "Süreyya, savaş sonrasındaki dönemde Suriye ve Mısır arasında faaliyet gösterdi. 1920'lerden itibaren Kahire, siyasi ve yayıncılık çalışmalarının önemli merkezlerinden biri oldu. Mısır'daki Kürt komitesiyle ilişkisinin yanı sıra farklı dillerde kaleme alınan metinler yoluyla uluslararası kamuoyuna seslendi. Bu faaliyetler, Kürt siyasetinin sınırlar ötesindeki örgütlenmesini anlamak için önemli bir örnektir.\n\nOsmanlı'nın eski şehir ağları yeni sınırlar, vatandaşlık düzenlemeleri ve manda yönetimleriyle parçalandı. Süreyya'nın Kahire merkezli faaliyetleri bu dönüşümün bir parçasıdır. Sürgündeki Kürt aydınlarının aile üyeleriyle ilişkilerini, yayınlarını ve siyasi temaslarını sürdürmesi, tek bir devletin sınırları içerisinde hareket etmekten farklı koşullar gerektiriyordu.\n\nBarbara Henning'in aile tarihine ilişkin araştırması, Bedirxan mensuplarının yeni siyasi koşullar karşısında geçmişlerini nasıl yorumladıklarını anlamaya yardımcı olur. Süreyya için de sürgün yalnızca memleketinden uzak yaşamak anlamına gelmiyordu; gündeme getirdiği meseleleri başka diller ve başka siyasi kurumlar üzerinden anlatmak zorunda olduğu bir yaşam biçimiydi. Bu dönemden kalan yazışmalar, onun siyasi düşüncesinin daha ayrıntılı biçimde incelenebilmesi için özellikle değerlidir."
      },
      {
        "title": "Xoybûn ve Ağrı dönemi",
        "content": "1927'de kurulan Xoybûn, farklı Kürt siyasi çevrelerini bir araya getirme iddiasıyla ortaya çıktı. Barbara Henning’in arşiv araştırmasına göre Süreyya, 1927 sonbaharında Kahire’deydi ve Beyrut’taki kuruluş toplantısına bizzat katılmadı. Bununla birlikte, babası Emin Ali Bey’in hazırladığı bayrak taslağının kongreye sunulmasını istedi. Kuruluşun ardından Xoybûn’un Kahire temsilcisi olarak çalıştı ve örgütün dış bağlantılarında aracılık yaptı (s. 360–361, 480–481). Örgütün Ağrı hareketiyle ilişkili olduğu yıllarda onun rolü özellikle yayın ve dış kamuoyuna dönük siyasi savunuculukla belirginleşti. Xoybûn'un hedefleri, örgütün kendi belgelerindeki iddialar ve dönemin uluslararası dengeleri birlikte okunmalıdır.\n\nXoybûn'un kuruluşu, Türkiye dışındaki Kürt siyasi çevrelerinin ortak bir örgütsel çerçeve aradığı dönemin önemli gelişmelerinden biriydi. Farklı toplumsal ve siyasi geçmişlere sahip şahsiyetleri bir araya getirmesi, örgütün içindeki görüşlerin tümünün aynı olduğu anlamına gelmez. Bedirxan ailesi mensupları da bu çevrelerde değişen roller üstlendiler.\n\nAğrı hareketi sırasında Xoybûn'un siyasal ve uluslararası faaliyetleri daha görünür hale geldi. Süreyya'nın bu tarih içindeki yeri, yayıncılık ve dış temsil belgeleri üzerinden değerlendirilebilir. Örgütün yabancı devletlerle temaslarının sonuçları, bu devletlerin kendi bölgesel çıkarlarından ayrı düşünülemez. Suriye ve Lübnan'ın manda statüsü de sürgündeki siyasi çevrelerin faaliyet alanını belirleyen etkenlerden biriydi. Süreyya'nın örgüt içindeki her görevini kesinleştirmek için kongre belgeleri ve imzalı yazışmalar gereklidir."
      },
      {
        "title": "The Case of Kurdistan Against Turkey",
        "content": "Süreyya'nın adıyla yayımlanan bu İngilizce metin, 1920'lerin sonundaki Kürt bağımsızlık savunusunun birincil kaynaklarından biridir. Yayın tarihi bazı katalog ve dijital kopyalarda farklı verildiği için burada kesin baskı yılı belirtilmemektedir. Eser, dönemin Türk devlet politikalarına yönelik siyasi eleştiriler ve uluslararası müdahale talepleri içerir. Tarihsel kaynak olarak değer taşır; metindeki her iddia bağımsız biçimde doğrulanmış bir olay olarak kabul edilmemelidir.\n\nİngilizce bir siyasi metin yayımlamak, Süreyya'nın yalnızca Kürt okuyuculara değil yabancı diplomatlara ve kamuoyuna hitap etmeyi amaçladığını göstermektedir. Metnin başlığı, dönemin milletlerarası hukuk ve siyasi tanınma dilini kullanan bir savunma niteliğinde olduğunu ortaya koyar. Kürtlerin tarihsel varlığını, toplumsal durumunu ve siyasi taleplerini uluslararası bir tartışmanın parçası haline getirme çabası eserin merkezindedir.\n\nBu tür siyasi broşürler tarih araştırmacısı için iki bakımdan önemlidir. Birincisi, yazarın kendi siyasi dünyasını ve önceliklerini doğrudan yansıtır. İkincisi, başka kaynaklarla karşılaştırılabilecek tarihsel iddialar içerir. Ancak savunuculuk amacı taşıyan bir metnin tarafsız bir istatistik veya mahkeme kaydı gibi kullanılması doğru değildir. Farklı baskılar arasındaki tarih ve içerik farklılıkları da araştırılmalıdır."
      },
      {
        "title": "Ölümü ve tarihsel mirası",
        "content": "1938'de hayatını kaybeden Süreyya Bedirxan'ın tarihsel önemi, aileden devralınan yerel otorite geleneğinin modern basın ve diplomasiyle nasıl değiştiğini göstermesidir. Celadet ve Kamuran'ın dil, kültür ve yayıncılık faaliyetleriyle bağlantılı fakat kendine özgü siyasi bir çizgisi vardı. KURDNAME bu mirası, belgelenmiş faaliyetler ile siyasi metinlerin kendi dönemine özgü yorumlarını birbirinden ayırarak ele alır.\n\nSüreyya'nın hayatının son dönemine ait ayrıntılar, siyasi faaliyetlerinin en yoğun yıllarına kıyasla daha sınırlı biçimde belgelenmiştir. 1938 ölüm yılı farklı biyografilerde ortak biçimde yer alır. Ölümün kesin koşulları ve mezar bilgisi için güvenilir bir kayıt ortaya konulmadığından arşiv bunları açık bırakmaktadır. Bir kişinin son yılları hakkında belge bulunmaması, o yılların hayalî olaylarla tamamlanmasını gerektirmez.\n\nOnun adı Kürt basın tarihinin yanı sıra erken dönem Kürt diplomasisinin tarihi içerisinde değerlendirilmelidir. Ailesinin eski bir emirlikten gelmesi tarihsel bir başlangıç noktasıdır; fakat Süreyya'nın özgün katkısı, siyasi düşüncesini modern yazılı ve uluslararası iletişim araçlarıyla ifade etmesidir. Bu nedenle Süreyya'yı yalnızca Celadet'in ağabeyi veya Mîr Bedirxan'ın torunu olarak tanımlamak hayatının önemli bir kısmını görünmez kılar."
      }
    ],
    "sources": [
      "Mehmed Uzun, Encyclopaedia Iranica, Bedir Khan: https://www.iranicaonline.org/articles/bedir-khan-badr-khan-d/",
      "Barbara Henning, University of Bamberg Press, 2018: https://www.uni-bamberg.de/ubp/verlagsprogramm/neuerscheinungen/neuerscheinungen-2018/",
      "British Library, IOR/L/PS/10/781/2: https://searcharchives.bl.uk/catalog/041-000545964",
      "Qatar Digital Library, Kurdistan and the Kurds: https://www.qdl.qa/en/archive/81055/vdc_100035251755.0x00004e",
      "The Case of Kurdistan Against Turkey, dijital metin: https://www.saradistribution.com/thecaseofkurdistan.htm",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Bedir_Khan_brothers.jpg",
      "Seîd Veroj, Osmanlı İmparatorluğu’nun Son Döneminde Kürt Basını, Kebikeç, sayı 52 | https://kebikec.org/sayi-52/makale/64-osmanli-imparatorlugu-nun-son-doneminde-kurt-basini",
      "Kurdistan gazetesinin 1898 Kahire sayısının ilk sayfası | https://commons.wikimedia.org/wiki/File:Kurdistan_newspaper_1898.jpg",
      "BOA, DH.MKT 2651/48, Kasım 1908: Süreyya’nın gazete ruhsatı talebi hakkında yazışma (Kürt Tarihi Dergisi, Ek 1, belge görüntüsü) | https://kurttarihidergisi.com/files/upload/images/EK1.png",
      "Yener Koç, Kürdistan Gazetesi (1908–1909) Üzerine Birkaç Not, Ek 1: yazışmanın çevriyazısı | https://kurttarihidergisi.com/blog/kurdistan-gazetesi-1908-1909-uzerine-birkac-not",
      "Kurdistan, sayı 1, Kahire, 22 Nisan 1898: M. Emîn Bozarslan’ın Latin harfli Kurmancî aktarımı | https://portal.arsivakurd.org/wp-content/uploads/2021/08/Kurdistan-Cilt_1.pdf#page=113",
      "Kurdistan, 1898 Kahire ilk sayfası ve başyazının Latin harfli aktarımı (Paris Kürt Enstitüsü) | https://bnk.institutkurde.org/images/pdf/9H187CFBQJ.pdf#page=173",
      "Celal Temel, Kılıçlar altında ilk dönem Kürd önder ve aydınları – 8 (14 Nisan 2022): https://www.rupelanu.org/kiliclar-altinda-ilk-donem-kurd-onder-ve-aydinlari-8-1036yy.htm",
      "Barbara Henning, Narratives of the History of the Ottoman-Kurdish Bedirhani Family (2018), özellikle s. 357–361 ve 480–481, üniversite açık erişim kaydı: https://extern.fis.uni-bamberg.de/en/entities/publication/46f1679d-12d1-43ee-8087-852c014fdc5b/"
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
    "death": "1869, Şam (arşiv çalışmalarına göre)",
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
        "content": "Botan Emirliği, merkezi Cizre olan ve Osmanlı yönetimi altında değişen derecelerde yerel idare yetkisine sahip Kürt siyasi yapılarından biriydi. 19. yüzyılın ilk yarısında emirlikler, imparatorluğun merkezileşme girişimleriyle karşı karşıya kaldı. Bedirxan Beg'in hayatı bu dönüşümün merkezinde yer alır.\n\nBotan, Dicle havzasının ekonomik ve siyasi ilişkileri bakımından önemli bir konumdaydı. Cizre, bölgenin ticaret, dinî eğitim ve yerel idare merkezlerinden biri olarak farklı toplulukları bir araya getiriyordu. Emirlik, yalnızca bir aşiret reisliğinden ibaret değildi; çeşitli yerleşimlerin ve toplumsal grupların tabi olduğu bir yönetim düzenine sahipti. Ancak sınırları ve yetkileri zaman içerisinde değişiyordu.\n\nOsmanlı yönetimi, özellikle sınır bölgelerinde yerel hanedanların nüfuzundan yararlanmıştı. Bu ilişkinin biçimi her zaman aynı değildi: yerel yöneticiler hem kendi bölgelerindeki geleneksel otoritelerini koruyor hem de imparatorlukla vergi, askerî yükümlülük ve atamalar üzerinden ilişki kuruyordu. Bedirxan'ın yönetimini anlamak için modern bağımsız devlet ile Osmanlı'ya bağlı bir emirlik arasındaki bu farkı gözetmek gerekir."
      },
      {
        "title": "Doğumu ve emirliğe geçişi",
        "content": "Bedirxan'ın doğumu 1802 veya 1803 gibi farklı tarihlerle verilir. Çocukluk ve eğitim yıllarına ilişkin bilgiler, sonraki siyasi hayatına ait belgeler kadar ayrıntılı değildir. TDV İslâm Ansiklopedisi, 1821 yılında Botan'ın yönetimini üstlendiğini belirtir. O dönemde yerel hanedanların otoritesi aile bağları, ekonomik kaynaklar ve Osmanlı yönetimiyle kurulan ilişkiler üzerinden şekilleniyordu.\n\nBedirxan ailesinin yönetim geleneği kendisinden daha eskiydi. Onun siyasi nüfuzu bir günde kurulmadı; ailesinin bölgedeki konumu, çevresindeki yerel idarecilerle ilişkileri ve Osmanlı devletinin bölgeye yönelik politikaları bu yükselişte etkili oldu. Cabir Doğan'ın doktora tezinde doğum yılı 1802 olarak tercih edilir. Başka çalışmalarda küçük tarih farklarıyla karşılaşılır.\n\n1821 yılında emirliğin başına geçtiğine ilişkin yaygın anlatıyı da Fatih Gencer'in merkezileşme konulu çalışmasındaki eleştirel değerlendirmeler ışığında okumak gerekir. Geleneksel yönetim yetkisine sahip olmak ile Bâbıâli tarafından belirli bir idari makama atanmak aynı tarihsel işlem değildir. Gençlik yıllarında aldığı eğitime veya şahsi özelliklerine ilişkin sonradan aktarılan anlatılar, siyasi yazışmalar kadar sağlam bir belge temeline sahip değildir."
      },
      {
        "title": "Botan'da yönetim ve bölgesel ilişkiler",
        "content": "Bedirxan, yerel idari otoritesini güçlendirmeye ve çevredeki emirlerle ilişkiler kurmaya çalıştı. Hakkâri emiri Nûrullah Bey ve Müküs emiri Mahmud Han ile yakınlaşması bu siyasetin önemli parçalarıydı. 1839 Nizip yenilgisi sonrasında Osmanlı merkezinin bölgedeki denetim kapasitesinin değişmesi yerel güçlerin hareket alanını genişletti.\n\n1830'lar ve 1840'larda Bedirxan'ın otoritesi, Cizre'nin idarî konumu üzerinde yapılan düzenlemelerle birlikte önem kazandı. Musul ve Diyarbakır gibi merkezlerin yetki alanları arasındaki ilişkiler, yerel yönetimlerin statüsünü doğrudan etkiliyordu. Emirliğin çıkarları açısından bir kazanın başka bir eyalete bağlanması yalnızca bir harita değişikliği değil, gelirlerin ve yönetim yetkisinin el değiştirmesi anlamına gelebiliyordu.\n\nBedirxan'ın Hakkâri ve Müküs çevresindeki yöneticilerle ilişkileri, merkezileşmeye karşı bölgesel bir siyasi dayanışma yaratma girişimleri olarak incelenir. Ancak bu dayanışma her konuda birleşmiş, modern anlamda tek bir ulusal devlet yapısına dönüşmüş değildi. Yerel hanedanların kendi çıkarları, aile rekabetleri ve Osmanlı idaresiyle ayrı ilişkileri bulunuyordu. Bu durum, sonradan yaşanan ayrışmaların anlaşılması için de önemlidir."
      },
      {
        "title": "Tanzimat ve merkezileşme",
        "content": "1839 Tanzimat Fermanı ile güçlenen merkezi idare arayışı, emirliklerin geleneksel yetkileriyle çatıştı. Vergi, yönetim, askerlik ve siyasi bağlılık konularındaki anlaşmazlıklar Bedirxan'ın Osmanlı yönetimiyle ilişkilerinde giderek daha belirleyici oldu. Kürt tarih yazımında bu süreç bazen ulusal bağımsızlık mücadelesinin erken aşamalarından biri olarak yorumlanır; dönemin yerel hanedan siyaseti ile modern milliyetçilik kavramları aynı şey değildir.\n\nTanzimat'ın uygulanması devletin vergi toplama, yönetici atama ve düzenli askerlik alanlarında daha doğrudan denetim kurmasını öngörüyordu. Yerel hanedanlar açısından bu değişim, geçmişten devraldıkları yönetim ayrıcalıklarının kaybı anlamına gelebiliyordu. Merkez açısından ise farklı bölgelerdeki yönetimin ortak bir idari düzene bağlanması hedefleniyordu.\n\nFatih Gencer'in çalışması Bedirxan olayını özellikle bu idari dönüşüm üzerinden inceler. 1840'lı yıllarda bölgedeki başka yerel direnişlerle kurulan ilişkiler, çatışmanın yalnızca bir şahsın kişisel tutumuyla açıklanamayacağını göstermektedir. Osmanlı arşiv belgelerindeki merkezî otorite dili ile Kürt aile tarihindeki özerklik anlatısı farklı önceliklere sahiptir. Her ikisinin de kendi yazıldığı koşullar gözetilerek okunması gerekir."
      },
      {
        "title": "Hakkâri'deki Hristiyan topluluklara yönelik şiddet",
        "content": "1840'larda Bedirxan ve müttefiklerinin Nasturi/Doğu Süryani topluluklarına yönelik seferleri ağır sivil kayıplara, zorunlu yer değiştirmelere ve uluslararası tepkilere yol açtı. Bu olaylar, emirliğin tarihini incelerken göz ardı edilmemesi gereken bir insani trajedidir. Kürt yerel özerkliği bakımından taşıdığı tarihsel önem, Hristiyan toplulukların uğradığı şiddeti ortadan kaldırmaz. Dönemin misyoner raporları, Osmanlı belgeleri ve modern tarih araştırmaları farklı bakış açılarıyla değerlendirilmelidir.\n\n1843 ve 1846 yıllarında Hakkâri'deki Doğu Kilisesi topluluklarına yönelik ağır şiddet, Bedirxan'ın yönetiminin en tartışmalı ve en acı tarihsel boyutlarından biridir. Bölgedeki Hristiyan köylerinin zarar görmesi ve insanların yerlerinden edilmesi, yerel siyasi rekabetin siviller bakımından nasıl bir felakete dönüşebildiğini gösterir. Olayların öncesinde Hakkâri'deki emirlik otoritesi, kilise çevreleri ve yabancı misyonerlerle ilgili anlaşmazlıklar bulunuyordu; bu koşullar sivillere yönelik şiddeti haklı çıkarmaz.\n\nAvrupa devletlerinin ve misyoner çevrelerinin tepkileri Osmanlı merkezinin bölgeye yönelik yaklaşımını da etkiledi. Dönemin dış yazışmaları siyasi çıkarlar içerebilir; bu, şiddete maruz kalan toplulukların tanıklıklarının değersiz olduğu anlamına gelmez. Nasturi adı dönemin kaynaklarında sık geçmektedir; günümüzde bu toplulukların kendilerini tanımlama biçimleri de göz önünde bulundurulmalıdır."
      },
      {
        "title": "1847 ve emirliğin sona erişi",
        "content": "Osmanlı yönetimiyle uzlaşmazlık 1847'de askeri müdahaleye ve Bedirxan'ın teslim olmasıyla sonuçlanan bir sürece dönüştü. Teslimiyetin kesin günü farklı kaynaklarda farklı verilir. Emirliğin tasfiyesi, yerel Kürt hanedanlarının imparatorluk içindeki geleneksel siyasi konumunun gerilemesinde önemli bir dönüm noktası oldu.\n\n1847'deki teslimiyetin ardından yerel yönetim düzeninin yeniden kurulması, Bedirxan'ın kendi siyasi hayatından daha geniş sonuçlar doğurdu. Bâbıâli, bölgedeki geleneksel hanedanların yerine doğrudan devlet görevlilerinin etkin olduğu bir idareyi yerleştirmeyi amaçladı. Cizre'nin hangi idari birimlere bağlanacağı ve yerel nüfuz sahiplerinin nasıl konumlandırılacağı bu değişimin önemli meseleleriydi.\n\n13 Aralık 1847'de Kürdistan Eyaleti'nin kurulması, bu yeniden yapılanmanın dikkat çekici sonuçlarından biriydi. Eyaletin adı Osmanlı'nın kendi idari belgelerinde kullanılan tarihsel bir adlandırmadır. Bununla birlikte eyaletin kurulması Bedirxan'ın emirliğinin bağımsız biçimde devam ettiği anlamına gelmez; tersine merkezin bölgesel denetimi güçlendirme çabasının parçasıydı. Cizre'nin sonraki yüzyıldaki idari tarihi bu dönüşümün izlerini taşımaktadır."
      },
      {
        "title": "Sürgün yılları",
        "content": "Bedirxan ve ailesi Botan'dan uzaklaştırıldı; İstanbul ve Girit sürgün sürecinin önemli duraklarıydı. Arşivlere dayanan çalışmalarda ölüm yılı için en güçlü destek 1869’dur. Cabir Doğan, Bedirxan’ın 1868’de yazdığı bir dilekçeyi ve ölümünün ardından ailesinin verdiği, 1 Mayıs 1869’a tarihlediği maaş dilekçesini aktarır. Temmuz 1869’daki resmî yazışmalar da maaşın aileye paylaştırılmasıyla ilgilidir. Doğan bu belgelerden hareketle Nisan 1869’u, Ahmet Kardam Haziran 1869’u, Barbara Henning ise 1869 yazını verir. Encyclopaedia Iranica’nın girişinde 1867, madde metninde 1868 yazılıdır. Bu nedenle burada Şam’da 1869’da öldüğü görüşüne öncelik verilir; ay ve gün kesinleştirilmez.\n\nGirit'e sürgün, Bedirxan'ın hayatındaki uzun bir dönemi kapsar. Ailesinden çok sayıda kişi onunla birlikte Botan dışına çıkarıldı. Sürgün hem hanedanın eski yönetim merkezinden uzaklaştırılması hem de sonraki kuşakların farklı bir sosyal çevrede yetişmesi açısından önemlidir. Osmanlı idaresinin sürgündeki aileye yönelik düzenlemeleri ve aile üyelerinin geçim koşulları, Cabir Doğan ile David Barchard'ın çalışmalarında araştırılan konulardır.\n\nGirit sonrasında İstanbul'a dönmesi ve hayatının son bölümünü Şam'da geçirmesi, onun 1847 sonrasındaki yaşamının temel duraklarını oluşturur. Mezarı Şam’ın Rukneddin semtindedir. Ahmet Kardam’a göre Celal Talabanî, Abdülhamid Derwîş ve Kemal Burkay’ın bağışlarıyla mezar daha sonra bir anıt mezara dönüştürülmüştür.\n\nBibliotheca Kurdica Barcelona’da BKB-151 numarasıyla kayıtlı 7 Şubat 1866 tarihli Farsça özel mektup, bu döneme kişisel bir pencere açar. Bedirxan mektupta ev halkının iyi olduğunu, Ramazan orucunu tuttuklarını ve yazışmayı sürdürmek istediğini anlatır. Metinde yazıldığı yer belirtilmez; katalog İstanbul’u olası yer olarak gösterir."
      },
      {
        "title": "Bedirxan ailesinin sonraki kuşakları",
        "content": "Emirliğin sona ermesi ailenin tarihsel rolünü sonlandırmadı. Çocukları ve torunları Osmanlı bürokrasisinde, Kürt basınında, siyasal hareketlerde ve kültür çalışmalarında farklı yollar izledi. Mikdad Midhat'ın Kurdistan gazetesi, Emin Ali'nin siyasi faaliyetleri, Süreyya'nın dış kamuoyuna dönük çalışmaları ve Celadet'in dil araştırmaları bu uzun dönüşümün farklı örnekleridir.\n\nBedirxan ailesinin sonraki kuşağında Osmanlı devlet hizmetine girenler, sürgün yaşayanlar, gazeteciler, dil araştırmacıları ve siyasi örgütlerde çalışanlar vardı. Bu çeşitlilik ailenin tek bir siyasi programı kesintisiz biçimde izlediği şeklindeki basit anlatıya sığmaz. Barbara Henning'in çalışması tam da bu farklılaşmayı aile üyelerinin hayat hikâyeleri üzerinden ele alır.\n\nMikdad Midhat'ın 1898'de başlattığı gazete, Süreyya'nın uluslararası siyasi yazıları, Celadet'in Kürtçe dil çalışmaları ve Kamuran'ın Avrupa'daki faaliyetleri birbirini izleyen fakat farklı amaçlara sahip girişimlerdir. Mîr Bedirxan'ın hatırası bu yeni kuşakların yazılarında yeniden yorumlanmıştır. Emirliğin tarihini araştırırken daha sonraki siyasi metinlerin dedelerinin geçmişine yüklediği anlam ile 1840'larda mevcut olan siyasi gerçeklik ayrılmalıdır."
      },
      {
        "title": "Tarihsel değerlendirme",
        "content": "Mîr Bedirxan, Kürt emirliklerinden modern devlet düzenine geçişin anlaşılması açısından temel şahsiyetlerden biridir. Onun tarihini yalnızca romantik bir anlatı ya da yalnızca Osmanlı merkezinin bakış açısıyla okumak yetersiz kalır. Siyasi otorite, yerel toplumların ilişkileri, Hristiyan toplulukların deneyimi ve sonraki kuşakların kültürel mirası birlikte değerlendirilmelidir.\n\nBedirxan'ın hayatında üç ayrı tarihsel katman bulunmaktadır: yerel hanedan düzeninde yetişmesi, merkezileşme karşısında bölgesel otoritesini koruma çabası ve emirliğin sonlanmasıyla başlayan sürgün hayatı. Bu katmanları birlikte ele almak, onun yalnızca 1847 olaylarıyla özdeşleştirilmesini önler.\n\nKürt tarihine ilişkin bir arşiv için Botan emirliğinin yönetim biçimi, Osmanlı idari dönüşümleri ve Bedirxan ailesinin sonraki kültürel faaliyetleri büyük önem taşır. Aynı arşivin Hristiyan toplulukların yaşadığı felaketi açıkça kaydetmesi de tarihsel sorumluluğun gereğidir. Bir şahsiyetin toplum hafızasındaki önemini teslim etmek, onun dönemindeki her uygulamayı onaylamak anlamına gelmez."
      }
    ],
    "sources": [
      "Cabir Doğan, Cizre ve Bohtan Emiri Bedirhan Bey (1802–1869), doktora tezi: https://acikerisim.aku.edu.tr/items/7199b308-505e-4cb4-a532-d8e0ecfe61cf",
      "Cabir Doğan, doktora tezinin Şam ve ölüm tarihi bölümü, s. 216–217 | https://acikerisim.aku.edu.tr/server/api/core/bitstreams/50223763-0852-4610-8939-d1c3685a42c7/content#page=237",
      "Ahmet Kardam, Emir Bedir Khan: Exile Years, Studia Kurdica | https://www.etudeskurdes.org/article/emir-bedir-khan-exile-years/",
      "Mehmed Uzun, Encyclopaedia Iranica, Bedir Khan: https://www.iranicaonline.org/articles/bedir-khan-badr-khan-d/",
      "TDV İslâm Ansiklopedisi, Kürtler: https://islamansiklopedisi.org.tr/kurtler",
      "Barbara Henning, University of Bamberg Press, 2018: https://www.uni-bamberg.de/ubp/verlagsprogramm/neuerscheinungen/neuerscheinungen-2018/",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Bedirkhan_Beg.jpg",
      "Fatih Gencer, Merkeziyetçi idari düzenlemeler bağlamında Bedirhan Bey olayı (2010), tez kaydı: https://tezara.org/theses/273294",
      "David Barchard, Bedirhan Bey In Crete (2008), s. 343–351: https://makale.isam.org.tr/items/6bb246f6-91fb-4b72-8b71-69ca7267f9b8",
      "Barbara Henning (2018), tam bibliyografik kayıt: https://doi.org/10.20378/irbo-50996",
      "Bibliotheca Kurdica Barcelona, BKB-151, Mîr Bedirxan’ın 7 Şubat 1866 tarihli Farsça özel mektubu: https://bibliothecakurdica.omeka.net/items/show/833"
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
        "content": "Şêx Seîd'in doğumu genellikle 1865 ve Palu ile ilişkilendirilir. Dinî otorite sahibi bir aileden geliyordu. Aile çevresinin Palu ve Hınıs ile kurduğu ilişkiler, onun toplumsal nüfuzunun coğrafyasını anlamada önemlidir. Çocukluğuna ilişkin kaynakların sınırlılığı nedeniyle doğrulanmamış ayrıntılara yer verilmemektedir.\n\nTDV İslâm Ansiklopedisi, onun ailesini Palu ve Piran çevresindeki dinî eğitim geleneğiyle ilişkilendirir. Ailenin Hınıs'a yerleşmesiyle Erzurum ve Diyarbakır çevresi arasında geniş bir sosyal ilişki ağı oluşmuştu. Bu ağ, Şêx Seîd'in yalnızca doğduğu yerle sınırlı bir toplumsal konuma sahip olmadığını anlamak bakımından önemlidir.\n\nBirinci Dünya Savaşı'nın bölgedeki yıkımı aileyi yeniden Piran tarafına yöneltmiş, savaş sonrasında Hınıs'a dönüş gerçekleşmiştir. Savaş yıllarında yerinden edilme, ekonomik zorluklar ve bölgenin demografik dönüşümü birçok aileyi etkilemiştir. Şêx Seîd'in kişisel geçmişini bu geniş toplumsal tecrübeden bağımsız ele almak güçtür. Aile soyu hakkında sonradan ileri sürülen seyyidlik iddiası ise TDV tarafından kesin bir belgeyle desteklenmiş kabul edilmez."
      },
      {
        "title": "Medrese ve Nakşibendî geleneği",
        "content": "Şêx Seîd, medrese ve tarikat çevrelerinde yetişmiş, Nakşibendîliğin Hâlidî koluna mensup bir şeyhti. Geç Osmanlı döneminde bu tür dinî ağlar yalnızca ibadet ve öğretimle değil, toplumsal ilişkiler ve yerel arabuluculukla da bağlantılıydı. Şêx Seîd'in dinî kimliği sonraki siyasi faaliyetlerinin anlaşılmasında önemli bir unsurdur.\n\nMedrese, bölgede dinî bilginin kuşaklar arasında aktarılmasını sağlayan başlıca kurumlardandı. Şêx Seîd, yalnızca bu kurumlarda yetişen bir kişi değil, Palu ve Hınıs'taki medrese faaliyetlerinde öğretici konumuna ulaşmış bir din adamıydı. Fıkıh meseleleri, aileler ve aşiretler arasındaki anlaşmazlıklar gibi konularda kendisine başvurulması, yerel toplumdaki otoritesini güçlendirmişti.\n\nNakşibendîliğin Hâlidî geleneği içerisindeki Palevî koluyla ilişkisi TDV'de belirtilir. Tarikat ağları farklı yerleşimlerdeki müridleri ve dinî otoriteleri birbirine bağlıyordu. Şêx Seîd'in hayvancılık ve ticaretle ilişkisi de Martin van Bruinessen'in değerlendirmesinde onun toplumun çeşitli kesimleriyle temasını açıklayan etkenlerden biridir. Bununla birlikte günümüze ulaştığı kesinleşmiş müstakil bir kitabı olmadığı için kendisine atfedilen eser listelerine ihtiyatla yaklaşılmalıdır."
      },
      {
        "title": "Cumhuriyet'in kuruluş yılları",
        "content": "1923'te Cumhuriyet'in ilanı ve 1924'te hilafetin kaldırılması, yeni devletin merkezileşme ve laikleşme siyasetinin önemli adımlarıydı. Bölgedeki farklı toplumsal kesimler bu değişiklikleri farklı biçimlerde karşıladı. Kürt kimliği ve yerel siyasi yetkiler etrafındaki talepler, dinî kurumların geleceğine yönelik kaygılarla aynı dönemde gündeme geldi.\n\nYeni Cumhuriyet'in oluşturduğu idari düzen, Osmanlı dönemindeki dinî ve yerel kurumların siyasi işlevini değiştirmeye başladı. 3 Mart 1924'te hilafetin kaldırılması ve Tevhid-i Tedrisat Kanunu, dinî eğitim ve otorite bakımından köklü sonuçlar doğurdu. Bu reformların etkileri, geleneksel kurumların güçlü olduğu Kürt bölgelerinde farklı toplumsal tepkilerle karşılandı.\n\n1924 Anayasası'yla şekillenen yurttaşlık anlayışı ile Kürt kimliğine ilişkin siyasi talepler de dönemin tartışmaları içindeydi. Bazı Kürt ileri gelenleri yeni devletle ilişki kurmayı sürdürürken bazıları özerklik veya bağımsızlık fikirlerine yönelmişti. Şêx Seîd'in otoritesi altında bulunan çevrelerin bütün üyeleri aynı siyasi fikri benimsemiyordu. Dolayısıyla dönemin reformları ile 1925 hareketi arasındaki ilişki hem dinî hem siyasi açıdan ayrı ayrı incelenmelidir."
      },
      {
        "title": "Azadî ile ilişkiler ve kaynak tartışması",
        "content": "Cibranlı Halid ve Yusuf Ziya gibi isimlerin yer aldığı Azadî çevresi, Kürt siyasi örgütlenmesinin erken Cumhuriyet dönemindeki önemli örneklerindendi. Şêx Seîd'in bu çevrelerle bağlantısı literatürde geniş biçimde tartışılmıştır. Ancak örgütteki kesin konumu ve 1925 olaylarının önceden ayrıntılı biçimde planlanıp planlanmadığı konusunda araştırmacılar aynı görüşte değildir. TDV maddesi, örgütsel ilişkinin kesin biçimde kanıtlanması açısından ihtiyatlıdır.\n\nCibranlı Halid Bey ile Şêx Seîd arasındaki evlilik yoluyla kurulan akrabalık, Kürt siyasi çevreleri ile dinî önderlik arasındaki bağlantılardan biriydi. Azadî'nin kadroları arasında eski Osmanlı subayları ve çeşitli yerel ileri gelenler bulunuyordu. Robert Olson, 1925 hareketini Kürt milliyetçiliğinin gelişim tarihi içinde ele alırken, başka araştırmacılar tarikat ve aşiret yapısının rolüne daha fazla ağırlık verir.\n\n1924'te Azadî çevresinde yaşanan tutuklamalar, örgütün hareket alanını daralttı. Bu durum Şêx Seîd'in konumunu anlamak için önemlidir; ancak onun örgütteki unvanını veya resmî hiyerarşideki yerini kesinleştiren herkesçe kabul edilmiş bir kayıt mevcut değildir. Azadî'ye ilişkin anlatılar, mahkeme belgeleri, dönemin resmi yazışmaları ve sonradan kaleme alınan hatıralar arasında karşılaştırma yapılarak değerlendirilmelidir."
      },
      {
        "title": "1925 hareketinin başlangıcı",
        "content": "13 Şubat 1925'te Piran'da patlak veren olaylar, kısa sürede bölgesel bir silahlı ayaklanmaya dönüştü. Harekete katılan çevrelerin beklentileri homojen değildi. Dinî gerekçeler, Kürt siyasi talepleri ve merkezi idareyle yaşanan çatışmalar farklı kaynaklarda farklı ağırlıklarla değerlendirilir. Olayların genişlemesi bölge halkı üzerinde ciddi sonuçlar doğurdu.\n\nPiran'da meydana gelen olayın önceden hazırlanmış genel bir hareketin parçası mı, yoksa mevcut gerilimin beklenmedik biçimde genişlemesi mi olduğu araştırmacılar arasında tartışılmıştır. Şêx Seîd'in önceden merkezi hükümete muhalif düşünceler taşıdığı konusunda kaynaklar önemli ölçüde birleşse de başlangıcın koşullarına ilişkin anlatılar farklıdır.\n\nŞubat ve mart aylarında yaşanan gelişmeler yerel bir adli ve güvenlik meselesinden çok daha büyük bir siyasi krize dönüştü. Merkezi hükümet olağanüstü tedbirlere başvurdu. Bölgedeki farklı aşiretlerin hareket karşısındaki tavırları ise değişiyordu. Şêx Seîd'i destekleyenlerin yanı sıra hükümetle işbirliği yapan ya da çatışmanın dışında kalmak isteyen topluluklar da bulunuyordu. Bu çeşitlilik, hareketin tüm Kürtlerin ortak iradesi olarak sunulmasını tarihsel açıdan sorunlu hale getirir."
      },
      {
        "title": "Siyasi ve dinî boyutlar",
        "content": "Şêx Seîd'in bildirileri ve mahkeme savunmasında dinî talepler belirgin biçimde yer alır. Kürt milliyetçi tarih yazımında ise hareket, Kürtlerin siyasi statü ve kimlik talepleriyle bağlantılı olarak incelenir. Bu iki okuma birbirini her durumda dışlamak zorunda değildir. Bununla birlikte bütün katılımcılara tek ve aynı amaç yüklemek, dönemin karmaşık toplumsal yapısını basitleştirir. İngilizlerin hareketi tertiplediği iddiası için yeterli kanıt bulunmadığı da akademik kaynaklarda belirtilir.\n\nŞêx Seîd'in siyasi ve dinî konumunu değerlendirirken onun hem Kürt bir toplumsal çevreden gelmesi hem de saygın bir şeyh olması birlikte ele alınmalıdır. Dinî söylemin kullanılması Kürt siyasi taleplerinin bulunmadığını kendiliğinden kanıtlamaz. Kürt siyasi kadrolarının varlığı da her katılımcının modern milliyetçi bir amaç taşıdığını göstermez.\n\nMartin van Bruinessen'in hilafetin kaldırılması ve Kürt milliyetçiliği üzerine çalışması, bu iki motivasyonu kesin çizgilerle ayırmanın güçlüğüne dikkat çeker. Ebru Çoban'ın mahkeme belgeleri üzerinden yaptığı inceleme ise dinî gerekçelere daha fazla ağırlık verir. Bu yaklaşımlar arasında fark bulunması, arşivin birini tek doğru olarak ilan etmesi yerine dayandıkları kanıtların gösterilmesini gerektirir. Musul meselesinin uluslararası boyutu da dönemin siyasi ortamıyla ilgilidir; yabancı devletlerin ayaklanmayı organize ettiği iddiaları bağımsız kanıt gerektirir."
      },
      {
        "title": "Bastırılma, yargılama ve ölüm",
        "content": "Hareket 1925 baharında devlet tarafından bastırıldı. Şêx Seîd Diyarbakır'da Şark İstiklâl Mahkemesi önünde yargılandı. 28 Haziran'da verilen idam kararı 29 Haziran 1925'te infaz edildi. Olağanüstü yetkili mahkemelerin işleyişi ve savunma güvenceleri, erken Cumhuriyet'in hukuk tarihi bakımından tartışma konusu olmaya devam eder.\n\nŞark İstiklâl Mahkemesi, olağan ceza yargısından farklı yetkilere sahip bir dönemin kurumuydu. Şêx Seîd'in yargılandığı dava bu olağanüstü hukuk düzeni içerisinde yürütüldü. Mahkemede verilen ifadeler, hareketin katılımcılarının gerekçelerini anlamak için önemli kaynaklardır; fakat sanıkların kendilerini savunmak amacıyla kullandıkları dil, siyasi bildirilerden farklı olabilir.\n\nMahkemenin kararları yalnızca liderin hayatını değil, birlikte yargılanan kişileri ve ailelerini de etkiledi. Diyarbakır'daki infazla Şêx Seîd'in hayatı sona erdi. Son sözleri konusunda farklı anlatılar dolaşmaktadır; doğrulanmış bir tutanak veya çağdaş belge gösterilmedikçe bunlardan herhangi birini birebir söylediği söz olarak aktarmak tarihsel açıdan güvenli değildir. Mezarına ilişkin kamuya açık, kesinleşmiş bir konum da bu kayıtta verilmemiştir."
      },
      {
        "title": "Türkiye'nin siyasi hayatına etkileri",
        "content": "1925 olayları Takrir-i Sükûn Kanunu'nun yürürlüğe girmesi, muhalif basın üzerindeki baskılar ve Terakkiperver Cumhuriyet Fırkası'nın kapatılması gibi gelişmelerle aynı tarihsel süreç içinde yer aldı. Olayın etkisi yalnızca doğu vilayetleriyle sınırlı kalmadı; ülkenin siyasi kurumları ve ifade alanı da önemli biçimde değişti.\n\nAli Fethi Okyar hükümetinin kriz karşısındaki yaklaşımı, Ankara'daki siyasi tartışmaların önemli bir parçasıydı. Mart 1925'te hükümet değişikliğiyle İsmet İnönü yeniden başbakanlığa geldi. Aynı dönemde kabul edilen Takrir-i Sükûn Kanunu, yürütmenin basın ve örgütlü muhalefet üzerinde olağanüstü yetkiler kullanmasına imkân verdi.\n\nTerakkiperver Cumhuriyet Fırkası'nın kapatılması, erken çok partili siyaset denemesinin sonlanması bakımından önemlidir. 1925 sonrası idari ve güvenlik politikaları ise Kürt bölgelerinde devlet-toplum ilişkilerinin uzun vadeli dönüşümüne katkıda bulundu. Bu gelişmelerin tamamını yalnızca Şêx Seîd'in kişisel kararlarına indirgemek doğru değildir; yeni rejimin kurumlaşma süreci ve hükümetin siyasi tercihleri de belirleyiciydi."
      },
      {
        "title": "Toplumsal hafıza",
        "content": "Şêx Seîd'in adı, Kürt toplumsal hafızasının bir bölümünde kimlik, adalet ve siyasi tanınma arayışlarıyla; başka çevrelerde ise Cumhuriyet'e karşı ayaklanmayla ilişkilendirilir. Son sözlerine dair çeşitli anlatılar bulunmakla birlikte bunların hepsi çağdaş belgelerle doğrulanamaz. Bu kayıt, şahsın tarihsel yerini tartışırken farklı toplumların deneyimlerini ve şiddetin insani sonuçlarını da dikkate alır.\n\nŞêx Seîd'in ölümünden sonra ailesinin ve farklı Kürt siyasi çevrelerinin onun geçmişine ilişkin anlatıları, toplumsal hafızanın oluşmasında etkili oldu. Aynı tarih Türkiye'nin resmî tarih yazımında Cumhuriyet'e yönelik tehditler çerçevesinde ele alınmıştır. Bu farklı okumalar, 1925 tarihinin günümüzde hâlâ tartışılmasının temel nedenlerinden biridir.\n\nBir tarih arşivi için en değerli yaklaşım, şahsın yaşamını medrese öğreticiliğinden başlayarak aile ilişkileri, siyasi düşünce, yargılama ve ölümüne kadar takip etmektir. Hareketin devlet politikaları ve siviller açısından sonuçları da bu tablonun parçasıdır. Şêx Seîd'in tarihsel önemini anlatmak günümüz için silahlı şiddeti teşvik etmek ya da tarihsel olayların bütün taraflarına aynı siyasi niyeti atfetmek anlamına gelmemelidir."
      }
    ],
    "sources": [
      "TDV İslâm Ansiklopedisi, Şeyh Said: https://islamansiklopedisi.org.tr/seyh-said",
      "Atatürk Ansiklopedisi, Şeyh Sait Ayaklanması: https://ataturkansiklopedisi.gov.tr/detay/257/%C5%9Eeyh-Sait-Ayaklanmas%C4%B1",
      "Robert W. Olson, The Emergence of Kurdish Nationalism and the Sheikh Said Rebellion, 1880–1925 (1989); bibliyografya ve tartışma için TDV maddesi.",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Sheikh_Said.jpg",
      "Robert W. Olson, The Emergence of Kurdish Nationalism and the Sheikh Said Rebellion, 1880–1925, University of Texas Press: https://utpress.utexas.edu/9780292720855/",
      "Ebru Çoban, Sheikh Said Case: Rebellion or Revolt?, History Studies: https://dergipark.org.tr/en/pub/historystudies/article/1408098",
      "Martin van Bruinessen, The abolition of the caliphate, secularization and Kurdish nationalism: https://www.academia.edu/123251135/The_abolition_of_the_caliphate_secularization_and_Kurdish_nationalism"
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
        "content": "Dersim, Osmanlı'nın son döneminden Cumhuriyet'e uzanan süreçte kendine özgü yerel otorite, ocak, aşiret ve inanç ilişkileriyle biçimlenmiş bir bölgeydi. Alevi toplulukların önemli bir kesimi burada yaşıyor, Kırmanckî/Zazakî ve Kurmancî gibi diller bölgenin kültürel dünyasında yer alıyordu. Seyîd Riza'nın tarihsel konumu bu toplumsal ilişkilerden bağımsız anlaşılamaz.\n\nDersim'in tarihsel sınırları günümüzdeki Tunceli il sınırlarıyla her dönemde birebir örtüşmez. Bölge, Munzur havzası ve komşu yerleşimlerle bağlantılı geniş bir kültürel coğrafyadır. Alevi ocakları, pir-talip ilişkileri ve aşiretler arası dayanışma, insanların gündelik hayatında ve anlaşmazlıkların çözümünde önemli rol oynuyordu.\n\nBu kurumlar yekpare bir siyasi yönetim değildi. Her aşiretin kendi ilişki ağı, ekonomik koşulları ve komşularıyla anlaşmazlıkları vardı. Seyîd Riza gibi önderler bu farklı topluluklar arasında nüfuz sahibi olabiliyor, fakat her bir topluluğun kararını tek başına belirleyemiyordu. Dersim'in Kürt ve Alevi kültürel mirasını incelemek, bölge insanlarının kendi kimlik tanımlarındaki çeşitliliği de gözetmeyi gerektirir."
      },
      {
        "title": "Doğum ve yerel otorite",
        "content": "Seyîd Riza'nın doğum yılı çeşitli biyografilerde 1862 ve 1863 gibi farklı tarihlerle belirtilmektedir. Güvenilir ve kesin bir doğum kaydına dayanılmadığından doğum tarihi yaklaşık verilmiştir. İnanç temelli saygınlığı ve yerel siyasi otoritesi, Dersim'deki farklı topluluklarla ilişki kurabilmesinde etkiliydi. Bununla birlikte bütün Dersim halkını tek başına temsil ettiğini söylemek tarihsel çeşitliliği göz ardı eder.\n\nSeyîd Riza, Yukarı Abbasan çevresindeki yerel önderlik yapısıyla ilişkilendirilir. Adının başındaki seyîd unvanı, bölgenin inanç temelli toplumsal saygınlık anlayışı içinde değerlendirilmelidir. Yerel liderlik, yalnızca siyasi görüş açıklamaktan ibaret değildi; ailelerin ve toplulukların anlaşmazlıklarında arabuluculuk yapmak da nüfuzun önemli parçalarından biriydi.\n\nDoğum yılı konusunda ortaya çıkan farklılık, yalnızca biyografik bir ayrıntı değildir. Yaş meselesi daha sonra idam yargılamasına ilişkin tartışmalarda da önem kazanmıştır. Buna rağmen doğum tarihini, sonradan yapılan yaş değerlendirmelerinden hareketle kesin biçimde hesaplamak doğru olmaz. Çocukluk yıllarının ayrıntılı kaydına erişilemediğinden hayatının bu bölümü hakkında uydurma eğitim, seyahat veya aile olayları eklenmemiştir."
      },
      {
        "title": "Geç Osmanlı ve erken Cumhuriyet yılları",
        "content": "Seyîd Riza'nın adı, Osmanlı'nın son döneminden itibaren bölgesel ilişkilerle bağlantılı belgelerde görülür. Arşiv araştırmaları 1917 çevresinde yerel otoritesinin tanındığını, sonraki yıllarda aşiretler arasındaki anlaşmazlıklarda ve uzlaşma girişimlerinde adının geçtiğini ortaya koyar. Koçgiri ile Dersim arasındaki ilişkiler ayrıca incelenmelidir; bireysel roller hakkındaki her iddiayı kesin kabul etmek doğru değildir.\n\nBirinci Dünya Savaşı döneminde Dersim ve Erzincan çevresindeki siyasi otorite, savaş ve imparatorluğun çözülmesi nedeniyle değişti. 1917 yılına ilişkin arşiv temelli çalışmalarda Seyîd Riza'nın nüfuzuna dair kayıtlar bulunması, onun 1937'den çok önce yerel bir şahsiyet haline geldiğini gösterir.\n\n1921 Koçgiri olayları ile Dersim'deki topluluklar arasında akrabalık, kültür ve siyasi ilişki bağları vardı. Bununla birlikte Seyîd Riza'nın Koçgiri'de belirli bir görev üstlendiğine ilişkin her anlatı aynı kesinlik derecesinde değildir. 1933 tarihli devlet yazışmaları, farklı aşiretler arasında barış sağlanmasına yönelik temaslarda adının geçtiğini ortaya koyar. Bu belgeler onun siyasi hayatının yalnızca silahlı çatışma dönemlerinden oluşmadığını, yerel anlaşmazlıklar ve uzlaşma ilişkileriyle de bağlantılı olduğunu göstermektedir."
      },
      {
        "title": "1930'larda merkezileşme",
        "content": "1935 tarihli Tunceli Kanunu ve ardından bölgenin özel bir idari rejim altında yönetilmesi, merkezi hükümet ile yerel toplumsal yapı arasındaki gerilimi artırdı. Yeni idari düzen, iskân, ulaşım ve güvenlik politikaları devletin bölgedeki otoritesini dönüştürmeyi amaçlıyordu. Yerel halkın bu değişikliklere tepkileri tek tip değildi; farklı aşiret ve ailelerin tutumları değişebiliyordu.\n\n1934 İskân Kanunu ve 1935 Tunceli Kanunu, devletin nüfus ve bölgesel yönetim anlayışındaki değişimi anlamak için birlikte incelenebilir. Tunceli'deki özel idari düzen olağan vilayet yönetiminden farklı yetkiler taşıyordu. Dördüncü Umumi Müfettişlik ve vali-kumandanlık sistemi, bölgenin merkezi otoriteye bağlanması amacıyla geliştirilen kurumlar arasındaydı.\n\nBu yeni düzen Dersim'de yerel özerkliğin ve geleneksel toplumsal yapının geleceği hakkında kaygılara yol açtı. Yol ve kamu binası inşası gibi faaliyetler devlet bakımından idari bütünleşmenin araçları olarak değerlendirilirken, yerel toplumun bir bölümünde gelecekteki müdahalenin işaretleri olarak görülebiliyordu. Seyîd Riza'nın tutumunu anlamak için bu karşılıklı güvensizlik ortamı ve aşiretler arasındaki farklı siyasi tercihler dikkate alınmalıdır."
      },
      {
        "title": "1937–1938 Dersim olayları",
        "content": "1937 yılında başlayan askeri müdahaleler, 1938 yılında daha geniş çaplı devlet operasyonlarına dönüştü. Seyîd Riza 1937 sürecinin en çok anılan yerel önderlerinden biri oldu. Dönemin resmi belgelerinde olaylar isyan olarak tanımlanırken, çok sayıda araştırmacı özellikle sivil ölümleri ve zorunlu iskân nedeniyle katliam kavramını kullanır. Bu tarihsel şiddetin mağdurları, olayların değerlendirilmesinde merkezi bir yer tutar.\n\n1937'deki çatışmaların ardından devletin 1938'de yürüttüğü operasyonlar çok daha geniş bir toplumsal yıkıma yol açtı. Seyîd Riza, 1938 olayları sırasında hayatta değildi. Bu nedenle iki yıllık dönemi bir bütün olarak incelerken onun şahsi faaliyetlerini 1937 yılıyla sınırlandırmak gerekir.\n\nHans-Lukas Kieser'in Sciences Po çalışması, dönemi özellikle sivillerin maruz kaldığı kitlesel şiddet ve devletin bölgesel politikaları bakımından ele alır. Martin van Bruinessen'in araştırması da olayları daha geniş etnik kimlik ve devlet-toplum ilişkileri bağlamına yerleştirir. Dersim'de yaşananlar üzerine yapılan araştırmalar yalnızca askerî belgelerle sınırlı değildir; zorunlu göç, parçalanan aileler, çocukların yaşadıkları ve yıllar boyunca taşınan tanıklıklar da dönemin tarihinin ayrılmaz parçalarıdır."
      },
      {
        "title": "Uluslararası mektuplar hakkındaki tartışma",
        "content": "Milletler Cemiyeti ve Birleşik Krallık'a gönderilen, Seyîd Riza'ya atfedilen mektupların yazarlığı tartışmalıdır. İbrahim Bozkurt'un 2023 tarihli araştırması, bu metinleri Nuri Dersimi'nin Seyîd Riza'nın bilgisi dışında kaleme aldığı sonucuna varır. Bu, tartışmanın bütün araştırmacılar tarafından aynı biçimde sonuçlandırıldığı anlamına gelmez. Mektuplar burada doğrudan Seyîd Riza'nın kesin ifadeleri olarak sunulmamaktadır.\n\n1937'ye tarihlenen diplomatik metinler, Dersim'deki olayların ülke dışında duyurulması girişimleri açısından önemlidir. Metinlerin altında Seyîd Riza'nın adının bulunması ile onun bizzat yazarı olması aynı şey değildir. Bozkurt'un çalışması, yazarlık sorununu özellikle Nuri Dersimi'nin rolü üzerinden incelemektedir.\n\nBu tartışmada üç farklı mesele vardır: metnin varlığı, yazıldığı veya iletildiği koşullar ve adına gönderildiği kişinin bunu bilip bilmediği. Bir belgenin uluslararası bir arşivde bulunması ilk meseleyi aydınlatabilir, fakat diğer ikisini kendiliğinden çözmez. Bu nedenle söz konusu mektuplar Seyîd Riza'nın kişisel siyasi görüşlerinin kesin ve eksiksiz özeti olarak kullanılamaz. Nuri Dersimi'nin siyasi faaliyetleri ve sürgündeki iletişim ağları ayrıca araştırılmalıdır."
      },
      {
        "title": "Yargılama ve infaz",
        "content": "Seyîd Riza 1937 sonbaharında devletin eline geçti. Elazığ'da görülen yargılamanın ardından 15 Kasım 1937 tarihinde oğlu ve diğer hükümlülerle birlikte idam edildi. Dava süreci, sanıkların yaşlarının belirlenmesi ve savunma hakları konusundaki iddialar nedeniyle hukuk tarihi açısından tartışmalıdır. Bu iddiaların bir kısmı sonradan yayımlanan tanıklıklara dayanmaktadır.\n\nSeyîd Riza'nın Eylül 1937'de Erzincan'da devlet görevlilerinin eline geçmesinin koşulları farklı biçimlerde anlatılmıştır. Bazı kaynaklar teslim olmasını, bazıları görüşme girişimi sırasında yakalanmasını öne çıkarır. Bu ihtilafı çözmek için ilgili yazışmaların ve tanıklıkların karşılaştırılması gerekir.\n\nElazığ'daki dava, olağanüstü bölgesel idari şartlar altında yürütüldü. Seyîd Riza ile oğlu da dahil olmak üzere hükümlüler hakkında verilen kararların infaz edilmesi, Dersim toplumunda uzun süreli bir travmaya dönüştü. Sonraki yıllarda İhsan Sabri Çağlayangil'in hatıraları, infazın hazırlanışıyla ilgili tartışmaların önemli kaynaklarından biri oldu. Bununla birlikte hatıratın yayımlandığı tarih ve yazarın olaylardaki konumu gözetilmeli, sonradan aktarılan her ayrıntı çağdaş mahkeme tutanağıyla eşit kabul edilmemelidir."
      },
      {
        "title": "Mezar yeri ve hatırlama hakkı",
        "content": "Seyîd Riza'nın mezarının yeri kamuya açık ve kesin biçimde doğrulanmış değildir. Ailesinin ve Dersim toplumunun mezar yerinin açıklanması talepleri, toplumsal hafızanın ve geçmişle yüzleşme tartışmalarının önemli parçasıdır. Son sözlerine atfedilen farklı anlatılar da güvenilir bir özgün tutanakla teyit edilmeden doğrudan alıntı olarak verilmemelidir.\n\nMezarın yerinin bilinmemesi, ailelerin ölülerini anma, yas tutma ve defin yerlerini öğrenme talepleri açısından önem taşır. Seyîd Riza'nın ölümünden sonra ailesinin yaşadığı süreç, 1937–1938 döneminin daha geniş insani sonuçlarından ayrı düşünülemez. Aynı mesele idam edilen diğer kişilerin yakınları bakımından da geçerlidir.\n\nSon sözlerine ilişkin anlatılar Kürt ve Dersim kültürel hafızasında güçlü bir yer edinmiştir. Ancak ağızdan ağıza aktarılan bir sözün farklı dillerde veya farklı biçimlerde dolaşması, hangi sürümün tarihsel olarak söylendiğini belirlemeyi güçleştirir. Arşiv, kesin bir belgeyle desteklenmeyen sözleri imzalı tarihsel alıntı gibi sunmak yerine sözlü hafıza olarak tanımlamalıdır."
      },
      {
        "title": "Tarihsel miras",
        "content": "Seyîd Riza'nın kişiliği, Dersim'deki inanç, yerel özerklik, kimlik ve devlet-toplum ilişkilerini incelemek için önemli bir tarihsel giriş noktasıdır. Onun hatırasını araştırmak aynı zamanda 1937–1938 döneminde yaşamını yitiren, yerinden edilen veya ailelerinden koparılan insanların deneyimlerini de hatırlamayı gerektirir.\n\nDersim tarihindeki toplumsal önderlik biçimlerini anlamak için Seyîd Riza'nın hayatı önemli olmakla birlikte bütün bölge tarihini yalnızca onun kişiliğiyle açıklamak mümkün değildir. Yerel toplumun farklı aileleri, inanç temsilcileri ve devlet görevlileri arasındaki ilişkiler karmaşık bir tablo meydana getirmiştir.\n\nSeyîd Riza'nın hatırası günümüzde kimlik, adalet ve geçmişle yüzleşme meseleleriyle birlikte anılmaktadır. 1937–1938 dönemine ilişkin sözlü tarih kayıtlarının korunması, yerlerinden edilen insanların hikâyelerinin belgelenmesi ve resmi kayıtların araştırmaya açılması tarihsel bilgi bakımından değerlidir. Bu biyografi bir yargılama veya siyasi çağrı metni değil, Dersim'in tarihsel deneyimini kişisel yaşamla birlikte ele alan bir arşiv kaydıdır."
      }
    ],
    "sources": [
      "Sciences Po, Dersim Massacre, 1937–1938: https://www.sciencespo.fr/mass-violence-war-massacre-resistance/en/document/dersim-massacre-1937-1938.html",
      "İbrahim Bozkurt, Seyit Rıza Milletler Cemiyeti'yle Birleşik Krallık'tan Yardım İstedi mi?, 2023: https://dergipark.org.tr/tr/pub/tkhcbva/article/1179377",
      "Arşiv Belgelerine Göre 1937–1938 Dersim İsyanı, History Studies: https://www.academia.edu/98455715/According_to_Archival_Documents_Dersim_Rebellion_in_1937_1938",
      "Martin van Bruinessen, The Suppression of the Dersim Rebellion in Turkey (1937–38): https://dspace.library.uu.nl/handle/1874/20698",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Seyid_Riza_with_his_sons.jpg",
      "History Studies, Arşiv Belgelerine Göre 1937–1938 Dersim İsyanı (2012), makale erişimi: https://www.academia.edu/98455715/According_to_Archival_Documents_Dersim_Rebellion_in_1937_1938"
    ],
    "imageUrl": "https://commons.wikimedia.org/wiki/Special:FilePath/Seyid_Riza_with_his_sons.jpg",
    "imageCredit": "Seyîd Riza ve ailesinden iki kişi, 1937. Kaynak: Pertekliler Derneği, Wikimedia Commons aracılığıyla.",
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
        "content": "Sorani Kürtçesinde مامه‌ ڕیشه‌ biçiminde yazılan Mama Rîşa lakabı, sakallı amca anlamına gelir. Kaynaklarda asıl adı Najmadin Shukr Rauf şeklinde geçer; Türkçe ve Kürtçe Latin harfli yazımlarda farklı biçimler kullanılır. Lakabın kökenine dair çeşitli anlatılar vardır. Bunların tümü doğrudan belgelenmiş değildir.\n\nMama Rîşa lakabının Kürtçe konuşulan bölgelerdeki kullanımı yalnızca bir fiziksel özelliğe işaret etmekle kalmaz; kişinin kendi adı yerine toplum içinde tanındığı bir hitap biçimi halini almıştır. Asıl adı Latin harfli kaynaklarda Najmadin Shukr Rauf, Najmadin Shukur Rauf ve benzer biçimlerde yazılır. Bunlar ayrı kişiler değil, Arapça ve Kürtçe isimlerin Latin alfabesine aktarılmasındaki farklılıklardır.\n\nRudaw'ın 2018 tarihli yazısında sakalına ilişkin bir ant anlatısı da aktarılır. Ancak bu anlatının kaynağı doğrudan kendisinin doğrulanmış bir yazısı değildir. Bu nedenle lakabın sözlük anlamı ile sonradan oluşmuş açıklamalar ayrı tutulmuştur. Doğrudan şahsın kendi kaleminden çıktığı belgelenmeyen sözler de biyografik kanıt olarak kullanılmamıştır."
      },
      {
        "title": "Doğumu ve köy hayatı",
        "content": "2018'de ailesiyle yapılan Rudaw söyleşisinde 1957'de Kerkük yakınlarındaki Talaban köyünde yoksul bir ailede doğduğu aktarılır. Esta'nın 2024 tarihli anma haberinde ise 1955 yılı ve Çemçemal çevresi belirtilmektedir. Bu farklılık nedeniyle kesin gün, ay ve yıl verilmemiştir. Çocukluğuna ilişkin anlatılar esas olarak sonradan aktarılan aile hatıralarına dayanır.\n\nGermiyan, Süleymaniye'nin güneyindeki geniş tarihsel bölgeyi ifade eder; Çemçemal ile Kerkük çevresi bu coğrafyanın toplumsal ve ekonomik ilişkileri içinde önemli yer tutar. Ailenin köy hayatına ilişkin bilgiler, bölgenin Irak merkezi yönetiminin kırsal politikalarından ve siyasi çatışmalardan etkilendiği dönemin koşullarıyla bağlantılıdır.\n\nRudaw, doğduğu köyü Talaban olarak aktarırken Esta'nın yazımında Talabani biçimi görülür. İki yayın aynı köy çevresini farklı adlandırmalarla anlatıyor olabilir; bu durum yerleşimin kesin coğrafi kimliğini ayrıca doğrulamayı gerektirir. 1955 ve 1957 arasındaki doğum yılı farklılığı da resmi nüfus kaydıyla karşılaştırılmadan çözülemez. Ailesinin ekonomik durumuna ilişkin bilgi 2018 tarihli haberin aktardığı sözlü anlatıdır."
      },
      {
        "title": "Irak'ta yetiştiği siyasi ortam",
        "content": "Mama Rîşa'nın gençlik yılları, Irak merkezi yönetimiyle Kürt siyasi hareketleri arasındaki uzun süreli çatışmaların yaşandığı döneme denk gelir. 1970 özerklik mutabakatının uygulanmasında çıkan anlaşmazlıklar, 1975 Cezayir Anlaşması ve ardından Kürt hareketinin yeniden örgütlenmesi bu kuşağın siyasi ortamını biçimlendirdi. Baas yönetiminin baskı politikaları çok sayıda Kürt ailesinin hayatını etkiledi.\n\n1968'de Baas Partisi'nin iktidarı ele geçirmesi ve 1970'te Kürt hareketiyle varılan özerklik mutabakatı, onun gençlik yıllarının temel siyasi gelişmelerindendi. 1974'te yeniden başlayan savaş ve 1975'te İran'ın Kürt hareketine desteğini çekmesi, bölgedeki çok sayıda ailenin yaşamını etkiledi. Mama Rîşa'nın mensup olduğu kuşak, önceki Kürt hareketinin dağılmasının ardından yeni siyasi örgütlenmelerin ortaya çıktığı bir dönemde yetişti.\n\n1975'te YNK'nin kurulması ve 1976'dan itibaren Irak içindeki faaliyetleri, bu dönemin siyasi bağlamını oluşturur. 1970'lerin sonlarında kırsal yerleşimler üzerindeki baskı, göç ve ekonomik güçlükler arttı. Bir gencin bu ortamdaki kararlarını anlamak için söz konusu tarihsel koşullara bakmak gerekir; kişisel motivasyonunun bütün ayrıntılarını ise sonradan başkaları tarafından dile getirilen anlatılardan kesin olarak çıkarmak mümkün değildir."
      },
      {
        "title": "Peşmerge yılları",
        "content": "Aile anlatısına göre genç yaşta Yekîtiya Niştimanî ya Kurdistan'a (YNK) bağlı Peşmerge güçlerine katıldı. Germiyan çevresindeki birliklerde görev aldığı ve zamanla komuta sorumluluğu üstlendiği aktarılır. Bu döneme ilişkin kamuya açık bağımsız belgeler sınırlıdır; çatışmalara dair kahramanlık anlatıları ile doğrulanabilir görev bilgileri birbirinden ayrılmalıdır.\n\nEsta'nın 2024 tarihli yazısında 1972'de Suriye'ye gittiği, Filistin hareketiyle ilişkili bir dönem geçirdiği ve 1977'de Irak Kürdistanı'na döndüğü öne sürülür. Bu, 2018 tarihli aile haberinde aynı ayrıntıyla anlatılmayan bir yaşam evresidir. Bağımsız örgüt kayıtları veya döneme ait kişisel belgelerle doğrulanmadığı için burada tek bir haberin iddiası olarak sunulmaktadır. Bu iddianın kesinliği, Mama Rîşa'nın sonraki hayatındaki belgelenebilir ilişkilerden ayrı değerlendirilmelidir.\n\nIrak'taki faaliyetleri sırasında Germiyan bölgesindeki YNK birimleriyle ilişkisi, farklı anlatıların ortak noktasını oluşturur. Dönemin askeri hadiseleri hakkında sonradan yapılan kahramanlık anlatıları arasında abartılı veya doğrulanması güç unsurlar bulunmaktadır. Bu kayıt kişiyi insan ve tarih öznesi olarak ele almakta, çatışma yöntemleri ya da öldürmeye ilişkin iddiaları bir övgü konusu haline getirmemektedir."
      },
      {
        "title": "Ailesi ve gündelik hayatı",
        "content": "Simon Ross Valentine'ın 2018'de Çemçemal'de yaptığı söyleşide eşi Niştiman ve kardeşi Muhammed Şorof onun aile hayatından söz eder. Eşinin anlatımına göre 1983'te evlendiler; yüzmeye ve beden eğitimine ilgi duyuyordu. Bu bilgiler, savaş yıllarının ötesinde kişisel hayatını anlamak açısından kıymetli olmakla beraber aile tanıklığı niteliğindedir.\n\n2018 röportajının en değerli taraflarından biri, Mama Rîşa'yı yalnızca kamuya mal olmuş bir isim olarak değil, yakınlarının gündelik hayatta tanıdığı bir insan olarak anlatmasıdır. Eşi Niştiman, evliliklerinin 1983'te başladığını aktarır. 1985'teki ölüm nedeniyle beraber geçirdikleri süre yaklaşık iki yıl olmuştur.\n\nAile üyelerinin hatıralarında fiziksel etkinliklere olan ilgisi gibi özel hayata ait küçük ayrıntılar bulunur. Bu anlatıların kayıt altına alınması, çatışmanın bir insanın ailesi üzerindeki etkisini de görünür kılar. Kardeşinin ve eşinin ifadeleri birinci elden kişisel tanıklık niteliğindedir; fakat onlarca yıl sonra kayda geçirildiği için tarih ve olay ayrıntıları bakımından başka belgelerle karşılaştırılması gerekir. Çocuklarına veya diğer aile fertlerine dair doğrulanmamış isimler eklenmemiştir."
      },
      {
        "title": "1985'te ölümü",
        "content": "Kaynaklar Mama Rîşa'nın 1985'te öldüğü konusunda birleşir. Bununla birlikte gün ve olayın koşulları konusunda önemli farklılıklar vardır: Rudaw'daki aile tanıklığı ocak ayının sonunu, Esta'nın anma yazısı ise farklı bir tarihi vermektedir. Çelişkili anlatılar kesinleştirilmeden olayın ayrıntılarına yer verilmemiştir.\n\nÖlüm tarihiyle ilgili en dikkat çekici çelişki, Esta'nın 24 Ocak 2024 tarihli anma haberinin metninde 24 Aralık 1985 tarihini yazmasıdır. Haber başlığındaki yıl dönümü ile metindeki tarih kendi içinde uyumlu değildir. Bu, yazım hatası olabileceği gibi başka bir aktarım sorunundan da kaynaklanabilir. Rudaw'daki anlatı ise ocak ayı sonuna işaret eder.\n\nDolayısıyla yalnızca 1985 yılı ortak veri olarak kullanılmıştır. Kesin günün belirlenmesi için ölüm kaydı, dönem basını veya mezar kitabesi gibi ek belgeler gereklidir. Ölümün yakınları açısından taşıdığı anlam ile çevresinde oluşmuş siyasi anma kültürü de birbirinden farklı tarihsel araştırma alanlarıdır. Bu biyografide çatışmanın gerçekleştiği koşulların doğrulanmamış ayrıntıları yer almamaktadır."
      },
      {
        "title": "Kürt toplumsal hafızasındaki yeri",
        "content": "Ölümünden sonra fotoğraflar, aile hatıraları ve anma etkinlikleri aracılığıyla özellikle Germiyan ve Kerkük çevresindeki Kürtlerin hafızasında yer edinmiştir. Bu anma kültürü, Baas döneminin aileler üzerinde bıraktığı izleri ve bölge toplumlarının geçmişle ilişkisini gösterir. Şahsa ilişkin tarihsel inceleme, silahlı çatışmanın yüceltilmesi değil, dönemin toplum ve siyaset tarihinin anlaşılması amacını taşır.\n\nMama Rîşa'nın ölümünden sonraki hatırlanma biçimlerini araştırmak, Irak Kürdistanı'ndaki toplumsal hafızanın nasıl oluştuğunu anlamaya yardımcı olur. Aile evlerinde saklanan fotoğraflar, anma haberleri ve sözlü anlatılar, önceki kuşakların yaşadığı siyasi baskı dönemlerini sonraki kuşaklara aktarmanın araçlarıdır.\n\nÖzellikle 1980'lerin sonundaki Enfal süreci, kırsal toplumların Irak'ta yaşadığı şiddet tarihinin önemli bir parçasıdır. Mama Rîşa 1985'te öldüğü için sonraki Enfal operasyonlarında rol aldığını söylemek doğru değildir. Ancak hatırasının, toplumun daha sonraki travmalarla şekillenen hafıza dünyası içinde yeniden yorumlandığı görülebilir. Onun hayatıyla ölümünden sonra oluşmuş sembolik anlamı birbirinden ayırmak tarihsel incelemenin gereğidir."
      },
      {
        "title": "Kaynakların sınırları",
        "content": "Mama Rîşa hakkında erişilebilen ayrıntılı akademik biyografi sayısı sınırlıdır. Mevcut bilgilerin önemli kısmı basın haberleri ve yakınlarının tanıklıklarından gelir. Bu nedenle kesinlik taşımayan tarihler, sözler ve askerî başarı iddiaları burada doğrulanmış gerçekler olarak aktarılmamıştır.\n\nBu şahsiyet hakkında erişilebilen kaynakların çoğunun anma amacı taşıması, arşiv açısından önemli bir yöntem sorununa işaret eder. Anma yazıları kişisel hatıraları ve toplumsal değerleri kayda geçirir, fakat olayların tarafsız biçimde belgelendiği resmi kayıtlar değildir. İki yayındaki bir bilginin aynı kaynaktan aktarılmış olabileceği de göz önünde bulundurulmalıdır.\n\nGelecekte Kürtçe ve Arapça dönem gazeteleri, aile arşivleri ve YNK'nin tarihsel belgeleri üzerinden daha ayrıntılı araştırma yapılması bu biyografiyi geliştirebilir. Bugün için gerçek adı, doğduğu bölge, yetiştiği tarihsel ortam, ailesi, Peşmerge mensubiyeti ve 1985'teki ölümü başlıca araştırılabilir konulardır. Doğum tarihi, özel hayatının bazı dönemleri ve ölümünün kesin günü açık araştırma soruları olarak bırakılmıştır."
      }
    ],
    "sources": [
      "Simon Ross Valentine, Kurds remember Mama Risha and his Peshmerga legacy, Rudaw, 4 Şubat 2018: https://www.rudaw.net/english/categories/kurdistan/1016572",
      "Esta, The 39th anniversary of Mama Risha's martyrdom is today, 2024; tarih farklılıkları için: https://esta.krd/en/289735/",
      "Rudaw, 4 Şubat 2018, aile görüşmelerinin erişilebilir haber adresi: https://rudaw.net/english/categories/news/1016572"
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
        "content": "Celal Talabanî 12 Kasım 1933'te Irak'ın Kürdistan bölgesindeki Kelkan (Kalkan) köyünde doğdu. Henüz gençlik yıllarında Kürt siyasi faaliyetlerine ilgi gösterdi. Bağdat Üniversitesi'nde hukuk okudu; siyasi baskılarla kesintiye uğrayan eğitimini 1959'da tamamladı. Hukuk eğitimi, sonraki yıllarda müzakere ve devlet yönetimi alanındaki faaliyetleri için önemli bir zemin oluşturdu.\n\nColumbia Üniversitesi'nin 2005 tarihli biyografisinde ilk ve orta eğitimini Koya'da, lise öğrenimini ise Erbil ve Kerkük'te gördüğü belirtilir. Bu şehirlerin her biri farklı dillerin ve toplulukların bir arada bulunduğu eğitim ve siyasi hayat merkezleriydi. Talabanî'nin daha sonra hem Kürt hem de Irak ölçeğinde siyaset yürütmesini anlamak açısından bu erken yıllar önemlidir.\n\nBaşlangıçta tıp okumak istediği, siyasi faaliyetleri sebebiyle bu imkânı elde edemediği ve 1953'te hukuk eğitimine başladığı aynı kaynakta aktarılır. 1956'daki tutuklanma tehdidi nedeniyle öğrenimini bir süre kesmek zorunda kaldı. Monarşinin 1958'de devrilmesiyle geri dönebildi. Böylece Talabanî'nin üniversite yılları yalnızca akademik eğitim değil, gençlik hareketi ve gazetecilikle birlikte şekillenen bir hayat evresi oldu."
      },
      {
        "title": "KDP ile başlayan siyasi hayatı",
        "content": "1947'de, henüz on dört yaşındayken Kürdistan Demokrat Partisi'ne (KDP) katıldı. Öğrenci hareketleri ve parti çalışmalarında erken yaşta sorumluluk üstlendi. Irak monarşisinin 1958'de devrilmesi, Kürt siyasetinin Bağdat'la yeni bir ilişki kurabileceği umudunu doğurdu.\n\n1946'da bir Kürt öğrenci oluşumunda yer aldığı ve ertesi yıl KDP'ye katıldığı biyografilerde belirtilmektedir. Onun siyasi faaliyetleri, 1946 yılında kurulan KDP'nin Irak Kürtleri arasında gelişmekte olduğu ilk döneme denk gelir. 1951'de henüz genç yaşta partinin merkez komitesinde görev alması, erken dönemde örgütsel sorumluluklar üstlendiğini gösterir.\n\n1950'lerde öğrencilik ve siyaset yanında Khabat ve Kurdistan yayınlarıyla bağlantılı gazetecilik çalışmaları yürüttü. Gazetecilik, Talabanî'nin siyasi meseleleri farklı kamuoylarına açıklama yeteneğinin önemli bir parçasıydı. 1959'da hukuk öğrenimini tamamladıktan sonra Irak ordusunda zorunlu askerlik görevini yerine getirdi. Askerlik deneyimi ile daha sonraki siyasi faaliyetleri, farklı kurumların işleyişini tanıdığı bir dönemde birleşmiştir."
      },
      {
        "title": "1960'larda siyasi ve diplomatik faaliyetler",
        "content": "1961'de merkezi yönetimle Kürt hareketi arasındaki silahlı çatışmalar yeniden başladığında Talabanî, KDP bünyesinde siyasi ve askerî görevler üstlendi. 1963'te Bağdat ile görüşmelere katıldı; Mısır ve Cezayir gibi ülkelerde diplomatik temaslarda bulundu. Kürt taleplerini Arap siyasi çevrelerine anlatması sonraki diplomatik yaklaşımının erken örneklerinden biridir.\n\n1961'de başlayan çatışmalar sırasında Talabanî, KDP içinde sorumluluk üstlenen genç siyasetçilerden biriydi. Bunun yanında Kürt siyasi taleplerinin bölge ülkelerine anlatılması için diplomatik faaliyetler yürüttü. Arap dünyasındaki siyasetle temas kurması, Irak'ta Kürt meselesini yalnızca iki ayrı etnik topluluğun çatışması olarak görmeyen yaklaşımının erken örneklerinden biri sayılabilir.\n\n1963'te Abdülkerim Kasım yönetiminin devrilmesi, Irak siyasetinin yeni bir döneme girmesi anlamına geliyordu. Bağdat'taki yönetim değişiklikleri Kürt siyasi hareketinin görüşme imkanlarını ve anlaşmazlıklarını sürekli yeniden şekillendiriyordu. Talabanî'nin siyasi görevleri arasında bu değişiklikleri değerlendirmek ve dış ilişkileri sürdürmek bulunuyordu. Kürt siyasi hareketinin içindeki görüş ayrılıkları da aynı yıllarda daha görünür hale geldi."
      },
      {
        "title": "Barzanî ile görüş ayrılıkları",
        "content": "KDP içindeki siyasi ve örgütsel ayrışmalar, Talabanî ile Mustafa Barzanî'nin farklı liderlik anlayışlarını görünür hale getirdi. İbrahim Ahmed'in de yer aldığı çevre, partinin ideolojik yönelimi ve örgütlenme biçimi konusunda Barzanî liderliğiyle anlaşmazlık yaşadı. Bu rekabet zaman zaman uzlaşmaya, zaman zaman da ağır çatışmalara dönüştü; Kürt siyasi hayatının sonraki kurumsal yapısını etkiledi.\n\n1964'te KDP içindeki siyasi büro çevresi ile Barzanî liderliği arasındaki ayrılık örgütün tarihinde önemli bir kırılma meydana getirdi. İbrahim Ahmed ile Talabanî'nin temsil ettiği çevre, parti örgütlenmesi ve karar alma süreçleri konusunda farklı bir yaklaşım geliştirmişti. Bu anlaşmazlığın yalnızca iki lider arasındaki kişisel rekabet olarak açıklanması yetersizdir.\n\nTalabanî bir süre ayrı bir siyasi çizgide kaldıktan sonra yeniden KDP ile birlikte çalıştı. 1974–1975 döneminde merkezi hükümetle yaşanan çatışmalar sırasında bu geçici yakınlaşma görüldü. Ancak 1975'teki yenilgi, parti yapısının ve izlenen siyasi stratejinin yeniden değerlendirilmesine yol açtı. YNK'nin ortaya çıkışı hem bu uzun iç tartışmalarla hem de Cezayir Anlaşması sonrasındaki yeni koşullarla bağlantılıdır."
      },
      {
        "title": "YNK'nin kuruluşu",
        "content": "1975 Cezayir Anlaşması sonrasında önceki Kürt hareketinin ağır yenilgisi yeni bir örgütlenme sürecine yol açtı. Talabanî, Haziran 1975'te kurulan Kürdistan Yurtseverler Birliği'nin (YNK/PUK) başlıca kurucusu oldu. Yeni örgüt farklı sol ve milliyetçi çevreleri bir araya getirmeyi hedefledi. Kuruluşundan sonra Irak merkezi yönetimine karşı siyasi ve silahlı muhalefette yer aldı.\n\nYNK'nin kuruluşunda tek bir önceki örgütün devamı değil, farklı Kürt siyasi grupları ve aydın çevrelerinin yeni bir çatı altında toplanması söz konusuydu. Talabanî'nin siyasi çizgisi bu dönemde sosyal demokrat düşünceler, Kürtlerin kendi siyasi geleceğini belirleme talepleri ve Irak'ta demokratik bir yönetim arayışı etrafında gelişti.\n\n1976'dan itibaren YNK Irak'ta yeniden örgütlenirken Kürt siyasi alanında KDP'den farklı bir kurumsal merkez oluştu. Bu durum bir yandan siyasi çoğulculuğun artmasına, diğer yandan iki yapı arasındaki rekabetin sertleşmesine zemin hazırladı. YNK'nin ilerleyen yıllardaki söylemi ve uygulamaları aynı kalmadığı için kuruluş bildirilerindeki hedeflerle sonraki yönetim deneyimini birbirinden ayırmak gerekir."
      },
      {
        "title": "Aile hayatı",
        "content": "1970 yılında İbrahim Ahmed'in kızı Hero İbrahim Ahmed ile evlendi. Hero, Kürt siyasi ve kültürel hayatında kendi çalışmalarıyla da tanınır. Talabanî'nin iki oğlu Bafel ve Kubad, sonraki dönemlerde Kürdistan Bölgesi siyasetinde görevler üstlendi. Aile ilişkileri ile siyasi kurumların işleyişi birbirine karıştırılmadan değerlendirilmelidir.\n\nHero İbrahim Ahmed, Talabanî'nin aile hayatının yanı sıra Kürt siyasi ve kültürel çevreleri içinde kendi kimliğiyle de önemli bir şahsiyettir. Ailesinin KDP içindeki önceki siyasi konumu, iki ailenin ilişkilerinin daha geniş bir tarihsel arka plana sahip olduğunu gösterir. 1970'teki evlilik, Talabanî'nin siyasi hayatındaki yoğun çatışma ve müzakere dönemine denk gelmiştir.\n\nAilenin iki oğlu sonraki kuşak Kürt siyasetinde farklı roller üstlendi. Kubad Talabanî'nin bölgesel yönetim ve dış temsil alanındaki faaliyetleri ile Bafel Talabanî'nin YNK liderliği çevresindeki konumu birbirinden ayrılmalıdır. Bu biyografinin ana konusu babalarının yaşamı olduğundan çocuklarının sonraki siyasi faaliyetleri, Talabanî'nin kendi kararları gibi sunulmamıştır."
      },
      {
        "title": "1980'ler, Enfal ve Irak muhalefeti",
        "content": "İran-Irak Savaşı ve Baas yönetiminin Kürt bölgelerine yönelik baskısı Talabanî'nin liderlik döneminin en ağır tarihsel koşullarını oluşturdu. Enfal süreci ve Halepçe'de yaşanan kimyasal saldırı, Kürt sivillerin maruz kaldığı şiddetin uluslararası alanda da tartışılmasına yol açtı. Talabanî bu dönemde Irak muhalefetinin farklı unsurlarıyla ilişkiler kurdu.\n\n1980–1988 İran-Irak Savaşı, Irak'taki Kürt siyasi hareketlerinin bölgesel güçlerle kurduğu ilişkileri de etkiledi. Talabanî'nin yönetimindeki YNK zaman zaman Bağdat'la müzakere yollarını denedi; zaman zaman merkezi yönetime karşı diğer muhalif çevrelerle birlikte hareket etti. İttifakların değişmesi, dönemin siyasi ortamının başlıca özelliklerinden biriydi.\n\nEnfal operasyonları sırasında çok sayıda Kürt yerleşimi tahrip edildi ve siviller ağır devlet şiddetine maruz kaldı. Bu dönem Talabanî'nin siyasi çevresini ve Irak Kürt toplumunun geleceğini derinden etkiledi. İnsan Hakları İzleme Örgütü'nün Enfal üzerine araştırması, olayların insani ve hukuki boyutunun parti anlatılarından bağımsız biçimde incelenebilmesine imkân verir. Talabanî'nin o dönemdeki siyasi faaliyetleri de bu geniş toplumsal felaket içinde değerlendirilmelidir."
      },
      {
        "title": "1991 sonrasında Kürdistan Bölgesi",
        "content": "1991 ayaklanmasının ardından kuzey Irak'ta oluşan yeni siyasi ortam, Kürtlerin bölgesel kurumlar oluşturmasına imkân sağladı. 1992 seçimlerinin ardından KDP ve YNK arasında iktidar paylaşımı denendi. Ancak 1990'ların ortasında iki parti arasında yaşanan silahlı iç çatışma ciddi insani ve siyasi sonuçlar doğurdu. 1998 Washington Anlaşması iki tarafın uzlaşma sürecinde önemli bir aşamaydı.\n\n1991 Körfez Savaşı sonrasında Irak'ın kuzeyinde başlayan ayaklanma ve bunu izleyen mülteci krizi, uluslararası insani müdahalenin gündeme gelmesine yol açtı. Talabanî, Kürtlerin güvenliği ve bölgesel kurumlaşma konusunda uluslararası görüşmelerde yer aldı. 1992'deki parlamento seçimleri, Kürdistan Bölgesi'nin siyasi kurumlarının oluşturulması için yeni bir aşama açtı.\n\n1994 sonrasında KDP ve YNK arasında yaşanan iç çatışma bölgedeki yönetimi iki ayrı siyasi merkeze böldü. Bu süreçte sivillerin ve parti mensuplarının yaşadığı kayıplar, Kürt siyasi birliğine ilişkin tartışmaların ağır bir parçası oldu. 1998 Washington Anlaşması Talabanî ile Mesud Barzanî arasındaki uzlaşmayı geliştiren önemli bir dönüm noktasıydı. Anlaşmanın uygulanması ve bölgesel idarenin yeniden bütünleşmesi uzun süreli bir süreçti."
      },
      {
        "title": "Irak Cumhurbaşkanlığı",
        "content": "Saddam Hüseyin yönetiminin 2003'te devrilmesinden sonra Talabanî Irak'ın yeniden yapılanmasında etkili oldu. 2005'te Irak Cumhurbaşkanı seçilmesi, Kürtlerin merkezi devlet düzeyindeki siyasi temsili açısından dönüm noktasıydı. 2014'e kadar sürdürdüğü görevinde, farklı etnik ve mezhepsel siyasi aktörler arasında uzlaşma arayışlarıyla tanındı.\n\n2003 yılında kurulan Irak Yönetim Konseyi'nde yer alan Talabanî, geçici anayasal düzenin müzakere edilmesine katıldı. 2005'te cumhurbaşkanı seçilmesiyle, önceki yıllarda merkezi yönetime muhalefet etmiş bir Kürt siyasetçi Irak devletinin en üst temsil makamlarından birine ulaştı. 2005 Anayasası'nın federal düzeni, Kürdistan Bölgesi'nin anayasal statüsünü tanıdı.\n\nCumhurbaşkanının yetkileri parlamenter sistemde başbakanın yürütme yetkilerinden farklıydı. Talabanî'nin önemi özellikle hükümet kurma görüşmeleri, farklı toplumsal kesimler arasındaki uzlaşma çabaları ve Irak'ın dış temsili alanlarında ortaya çıktı. Türkiye, İran ve Arap ülkeleriyle ilişkileri sürdürmek, Kürtlerin bölgesel konumu açısından da önemliydi. Cumhurbaşkanlığı döneminde Irak'ın siyasi ve güvenlik krizleri tamamen çözülemedi; anayasal yetki, Kerkük ve merkezi hükümet ile bölgesel yönetim arasındaki gelir anlaşmazlıkları varlığını korudu."
      },
      {
        "title": "Sağlığı, ölümü ve mirası",
        "content": "Aralık 2012'de geçirdiği felç sonrasında aktif siyasi yaşamdan büyük ölçüde uzaklaştı. 3 Ekim 2017'de Berlin'de hayatını kaybetti. Mam Celal olarak anılması, Kürt toplumunda kişiliğine atfedilen yakınlığın ifadesidir. Mirası, diplomasisi ve federal Irak'taki siyasi temsilinin yanında parti içi yönetim, liderlik devri ve Kürtler arası çatışmalar konusundaki eleştirilerle birlikte incelenmelidir.\n\n2012'deki sağlık sorunlarının ardından Talabanî'nin kamusal faaliyetleri belirgin biçimde azaldı. Temmuz 2014'te Fuad Masum'un cumhurbaşkanlığına seçilmesiyle devlet görevindeki dönemi sona erdi. 2017'de Berlin'deki ölümü, Irak'taki 2017 Kürdistan bağımsızlık referandumundan kısa süre sonra gerçekleşti. Referandum hakkındaki şahsi tutumuna ilişkin doğrulanmamış beyanlar, sağlık koşulları nedeniyle ayrıca ihtiyatla ele alınmalıdır.\n\nTalabanî'nin tarihsel mirası, uzun bir siyasi kariyer boyunca muhalefet, parti liderliği, uluslararası diplomasi ve anayasal devlet görevi gibi birbirinden farklı deneyimleri bir araya getirmesinde yatmaktadır. Kürt siyasi hareketine katkıları ile kendi partisinin uygulamalarına, iç çatışma yıllarına ve yönetim biçimine yönelik eleştiriler birlikte değerlendirilmelidir. Böylece Mam Celal, yalnızca cumhurbaşkanlığı makamıyla değil, bütün bir yüzyılın siyasi dönüşümleri içindeki konumuyla anlaşılabilir."
      }
    ],
    "sources": [
      "Jalal Talabani, former Iraqi president and PUK leader, Rudaw: https://www.rudaw.net/english/categories/kurdistan/1011631",
      "President Jalal Talabani Foundation, Journey from a Leader and Opposition Figure to Head of State in Iraq (kurumsal biyografi): https://www.pjtfoundation.org/english/detail/1337",
      "The Guardian, Jalal Talabani obituary, 4 Ekim 2017: https://www.theguardian.com/world/2017/oct/04/jalal-talabani-obituary",
      "The Washington Post, Jalal Talabani, 3 Ekim 2017: https://www.washingtonpost.com/local/obituaries/jalal-talabani-unifying-former-president-of-iraq-dies-at-83/2017/10/03/64dc51c0-a843-11e7-b3aa-c0e2e1d41e38_story.html",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Jalal_Talabani.jpg",
      "Columbia University, World Leaders Forum, 2005 tarihli biyografi: https://worldleaders.columbia.edu/directory/jalal-talabani",
      "CNN, Jalal Talabani Fast Facts, kronoloji: https://kvia.com/news/us-world/cnn-world/2025/03/06/jalal-talabani-fast-facts/"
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
        "content": "Mistefa Barzanî, Osmanlı İmparatorluğu döneminde Barzan'da dünyaya geldi. Doğum yılı çoğu biyografide 1903 olarak verilir; Encyclopaedia Iranica'nın ilgili maddesinde 1904 kaydı da bulunur. Barzan'ın dinî ve toplumsal önderlik geleneği ile ailesinin bölgedeki konumu, onun sonraki siyasi hayatının anlaşılmasında önemlidir.\n\nBarzan, Irak'ın kuzeyindeki dağlık bölgenin yerel toplumsal ve dinî ilişkileri bakımından önemli merkezlerinden biriydi. Barzanî ailesinin nüfuzu, yalnızca aşiret ilişkileriyle değil, Nakşibendî geleneği içinde gelişmiş dinî otoriteyle de bağlantılıydı. Bu ortamda yetişen Mistefa'nın sonraki liderliği, ağabeylerinin ve ailesinin önceki kuşaklarda sahip olduğu toplumsal konumla ilişkilidir.\n\nÇocukluk yılları Osmanlı idaresinin son dönemine ve Birinci Dünya Savaşı'nın getirdiği dönüşümlere denk geldi. Doğum tarihi için farklı yıllar verilmesi, dönemin kırsal bölgelerindeki nüfus kayıtlarının erişilebilirliğine ilişkin genel sorunlarla bağlantılı olabilir. Buna rağmen kesin bir kayıt görülmeden doğum günü veya çocukluk olaylarının ayrıntıları belirlenmemelidir. Barzanî'nin hayatının ilk dönemi daha çok ailesinin ve bölgenin siyasi geçmişi üzerinden belgelenebilmektedir."
      },
      {
        "title": "Aile ve Irak'ın kuruluş dönemi",
        "content": "Birinci Dünya Savaşı'ndan sonra Irak'ın yeni bir devlet olarak biçimlenmesi, Kürtlerin siyasi statüsünü yeniden tartışmaya açtı. Barzan ailesinin merkezi hükümetle yaşadığı gerilimlerde ağabeyi Şeyh Ahmed Barzanî önemli bir rol oynadı. Mistefa Barzanî'nin gençlik ve yetişkinlik yılları yerel özerklik talepleri, merkezi idareyle çatışmalar ve sürgün deneyimleriyle iç içe geçti.\n\nOsmanlı sonrasında Musul vilayetinin geleceği, yeni Irak devleti ile çevresindeki devletlerin ilişkilerinde önemli bir mesele haline geldi. 1920'ler ve 1930'larda Irak'ın İngiliz mandası ve ardından bağımsız monarşi olarak biçimlenmesi, Kürtlerin siyasi konumuna ilişkin tartışmaları da etkiledi. Barzan çevresindeki yerel otorite ile merkezi hükümet arasındaki ilişkiler bu yeni şartlarda giderek gerildi.\n\nŞeyh Ahmed Barzanî'nin liderliği döneminde yaşanan çatışmalar ve ailenin başka bölgelere gönderilmesi, Mistefa'nın yetişkinlik dönemindeki başlıca deneyimlerindendi. Yerel nüfuzun sınırlandırılması ve sürgün uygulamaları, Barzanî ailesinin siyasi hayatında tekrar tekrar karşılaşılan olaylardı. Mistefa'nın sonraki yıllarda Irak ölçeğinde bir Kürt lideri haline gelmesini, yalnızca 1946 sonrasından başlatarak açıklamak bu geçmişi gözden kaçırır."
      },
      {
        "title": "1940'lar ve İran'a geçiş",
        "content": "İkinci Dünya Savaşı yıllarında bölgesel güç dengelerindeki değişim Kürt siyasi hareketlerine yeni bir hareket alanı açtı. Barzanî'nin Irak'taki merkezi yönetimle anlaşmazlıklarının ardından İran'a geçmesi, onun Mahabad çevresinde oluşan Kürt siyasi hareketiyle yakınlaşmasına yol açtı.\n\n1940'lı yıllarda Irak'taki monarşi yönetimi, savaş döneminin uluslararası koşulları ve Kürt siyasi çevrelerindeki yeni örgütlenmelerle karşı karşıyaydı. Mistefa Barzanî'nin yerel talepleri, giderek daha geniş bir Kürt siyasi hareketinin meseleleriyle birleşmeye başladı. Irak'ın çeşitli şehirlerinde yetişmiş aydınlar ve farklı bölgesel önderler, Kürtlerin siyasi temsilini yeniden tartışıyordu.\n\nİran'ın kuzeybatısında Sovyet varlığının ortaya çıkardığı siyasi ortam da Kürt hareketi için önemliydi. Mahabad çevresindeki örgütlenme, Irak'taki Kürt çevreleriyle bağlantılar kurdu. Barzanî'nin İran'a geçişi bu sınır ötesi ilişkileri daha belirgin hale getirdi. Bununla birlikte Irak ve İran'daki Kürt örgütlerinin kurumsal geçmişleri birbirinden farklıydı; aynı isimleri taşıyan siyasi partilerin de ayrı yapılar olduğu unutulmamalıdır."
      },
      {
        "title": "Mahabad Kürt Cumhuriyeti",
        "content": "1946'da İran'ın Mahabad kentinde Qazî Mihemed öncülüğünde kurulan kısa ömürlü Kürt Cumhuriyeti'nde Barzanî askerî yönetim içinde general olarak görev aldı. Cumhuriyet, bölgedeki Sovyet varlığı ve İran merkezi yönetiminin otoritesini yeniden tesis etme çabası bağlamında gelişti. Aynı yıl sona ermesi, Kürt siyasi tarihindeki en önemli devletleşme deneyimlerinden birinin çöküşü anlamına geldi.\n\n22 Ocak 1946'da ilan edilen Mahabad Cumhuriyeti, Qazî Mihemed'in siyasi liderliği altında gelişen kısa ömürlü bir yönetim deneyimiydi. Cumhuriyetin siyasi kadroları ve askerî kadroları farklı sorumluluklar üstlendi. Mistefa Barzanî'nin bu yapı içerisindeki konumu, Irak'tan gelen Kürtlerle İran Kürtlerinin siyasi ilişkilerinin önemli bir örneğidir.\n\nCumhuriyetin yaşam alanını belirleyen uluslararası şartlar kısa süre içerisinde değişti. Sovyet güçlerinin İran'dan çekilmesiyle merkezi hükümet yeniden bölge üzerinde otorite kurdu. Mahabad deneyiminin sona ermesi, Qazî Mihemed ve diğer yerel siyasi kadrolar için ağır sonuçlara yol açarken Barzanî'nin hayatı uzun bir sürgün dönemine yöneldi. Cumhuriyetin kültürel ve siyasi mirası sonraki Kürt hareketlerinde etkisini sürdürdü; ancak dönemin sınırlı coğrafi ve kurumsal yapısı modern devletlerle özdeşleştirilmemelidir."
      },
      {
        "title": "KDP ve Sovyetler Birliği yılları",
        "content": "Irak Kürdistan Demokrat Partisi 1946'da kurulduğunda Barzanî başkanlığa seçildi. Mahabad'ın sona ermesinin ardından Sovyetler Birliği'nde uzun yıllar sürgün hayatı yaşadı. 1947 ile 1958 arasındaki bu dönem, Irak'taki siyasi hayatından fiilen uzak kaldığı ancak Kürt hareketinin liderliğiyle bağının devam ettiği bir süreçti.\n\nIrak KDP'sinin 1946'daki kuruluşu, Barzanî'nin bölgesel bir lider olarak kazandığı siyasi konumu ülke çapında bir parti liderliğine dönüştüren önemli bir adımdı. Mahabad sonrasındaki sürgün ise bu partinin başkanı olduğu halde Irak'ta fiilen bulunmadığı bir dönemi beraberinde getirdi.\n\nNodar Mossaki ve Lana Ravandi-Fadai'nin 2024 tarihli Rus arşiv araştırması, Sovyet yıllarının eski anlatılardan daha ayrıntılı incelenmesine olanak sağlar. Barzanî'nin ilk yılları Azerbaycan ve Özbekistan'da, 1953 sonrasındaki dönemi ise Moskova'da geçti. Sovyetler Birliği Komünist Partisi'nin Yüksek Parti Okulu ile bağlantılı öğrenim kaydı, onun bu dönemdeki siyasi eğitimine dair doğrudan belge niteliğindedir. Aynı araştırma, Sovyet ordusunda subay rütbesi aldığı yolundaki yaygın iddiaları yeniden değerlendirmektedir. Bu nedenle söz konusu rütbe bu biyografide kesin bilgi olarak verilmemiştir.\n\nSovyet makamlarının onunla ilişkisi ortak bir ideolojiye dayanan sınırsız bir destekten ibaret değildi. Kürt liderinin memleketine dönme hedefi ile Sovyetlerin Orta Doğu siyaseti her zaman örtüşmüyordu. Kişisel yazışmaları ve Sovyet görevlileriyle görüşmeleri, bu ilişkinin sınırlarını araştırmak için değerlidir."
      },
      {
        "title": "1958'de dönüş",
        "content": "Irak monarşisinin Temmuz 1958'de devrilmesi ve Abdülkerim Kasım'ın iktidara gelmesi, Barzanî'nin Irak'a dönmesini mümkün kıldı. Başlangıçta yeni rejimle ilişkiler görece umut vericiydi. Ancak Kürtlerin siyasi ve idari taleplerinin karşılanması konusunda ortaya çıkan anlaşmazlıklar bu yakınlaşmayı kalıcı kılmadı.\n\n14 Temmuz 1958'de Irak monarşisinin sona ermesi, sürgündeki Kürt liderlerin ülkeye dönüşüne imkân veren yeni bir siyasi ortam meydana getirdi. Abdülkerim Kasım yönetimi başlangıçta Irak'taki Arap ve Kürt topluluklarının ortak bir devlet düzeni içinde yer almasına yönelik yeni bir söylem geliştirmişti. Barzanî'nin dönüşü bu beklentiyle bağlantılıydı.\n\n1958–1961 arasındaki dönem, Kürt siyasi hareketi ile merkezi yönetim arasındaki ilişkinin her zaman silahlı çatışmadan ibaret olmadığını gösterir. Kürt siyasi örgütlerinin kamusal faaliyetleri, yeni yönetimle görüşmeler ve bölgesel taleplerin tartışılması için bir alan açılmıştı. Bununla birlikte özerklik ve yerel idari yetkiler konusunda kalıcı bir anlaşma sağlanamadı. Siyasi güvenin zayıflaması, daha sonraki çatışmaların arka planını oluşturdu."
      },
      {
        "title": "1961–1970 ve özerklik müzakereleri",
        "content": "1961'den itibaren Irak merkezi hükümeti ile Kürt hareketi arasında uzun süreli silahlı çatışma yaşandı. Barzanî'nin liderliği bu dönemde siyasi talepler ve müzakere süreçleri üzerinde belirleyiciydi. 11 Mart 1970'te varılan mutabakat Kürtlerin ulusal kimliğinin tanınması ve bölgesel özerklik düzenlenmesi bakımından önemli bir gelişmeydi. Ancak uygulamaya ilişkin anlaşmazlıklar sürdü.\n\n1960'lar boyunca Irak'taki iktidar değişiklikleri, Barzanî'nin temsil ettiği hareketin muhataplarını sürekli değiştirdi. Kasım yönetiminden 1963 sonrasındaki hükümetlere, ardından 1968'de Baas Partisi'nin yeniden iktidara gelmesine uzanan süreçte Kürt taleplerinin nasıl ele alınacağı önemli bir siyasi mesele olarak kaldı.\n\n11 Mart 1970 mutabakatı, Kürt kimliğinin tanınması ve özerklik düzeninin oluşturulması yönünde önemli taahhütler içeriyordu. Kürtçenin kamu hayatındaki yeri, Kürtlerin devlet kurumlarında temsili ve özerk bölgenin belirlenmesi gibi konular yeni düzenin başarısı açısından belirleyiciydi. Anlaşmanın öngördüğü geçiş döneminin sonunda uygulama konusunda ciddi uyuşmazlıklar ortaya çıktı. Barzanî'nin merkezi hükümetle ilişkisi bu nedenle yalnızca askeri karşılaşmalar üzerinden değil, müzakere ve anayasal statü arayışı üzerinden de incelenmelidir."
      },
      {
        "title": "Kürt hareketi içindeki görüş ayrılıkları",
        "content": "Barzanî'nin KDP liderliği sırasında İbrahim Ahmed ve Celal Talabanî'nin içinde bulunduğu çevreyle yaşanan ayrışmalar Kürt siyasetindeki farklı ideolojik ve örgütsel yaklaşımları görünür kıldı. Bir yandan Barzanî geniş bir toplumsal desteğe sahipti; diğer yandan parti içindeki otorite ve karar alma süreçleri eleştiriliyordu. Bu ayrımlar daha sonraki Kürt partilerinin oluşumunu da etkiledi.\n\nBarzanî liderliğindeki KDP, farklı aşiret ve şehir çevrelerinden insanların yanı sıra eğitimli genç kadroları da bünyesinde barındırıyordu. İbrahim Ahmed ve Talabanî çevresindeki siyasi büro, parti içi karar alma süreçlerinin ve ideolojik yönelimin farklı biçimde düzenlenmesini savunuyordu. 1964'teki kopuş bu tartışmaların açık bir kurumsal ayrılığa dönüşmesiydi.\n\nBarzanî'nin geleneksel toplumsal nüfuzu ile modern parti yönetimi arasındaki ilişki, Kürt siyasi tarihindeki önemli araştırma konularından biridir. Güçlü kişisel otorite, hareketin geniş kitlelerle ilişki kurmasını kolaylaştırabilirken parti içi çoğulculuk üzerinde de gerilimler yaratabilir. Sonraki yıllarda KDP ve YNK arasındaki rekabetin tarihsel köklerini anlamak için bu dönemin tartışmalarına dikkat etmek gerekir."
      },
      {
        "title": "1974–1975 ve Cezayir Anlaşması",
        "content": "1970 mutabakatının uygulanması, özellikle özerk bölgenin sınırları ve Kerkük gibi tartışmalı bölgelerin statüsü konusunda sonuç vermedi. 1974'te çatışmalar yeniden yoğunlaştı. Mart 1975'te Irak ile İran arasında imzalanan Cezayir Anlaşması, İran'ın Kürt hareketine verdiği desteği sona erdirdi. Bu gelişme Barzanî liderliğindeki hareketin çöküşüne ve geniş çaplı göçe yol açtı. Uluslararası desteğin değişkenliği, dönemin Kürt siyasetinin kırılganlığını ortaya koydu.\n\n1974'te Irak hükümetinin ilan ettiği özerklik düzeni ile Kürt hareketinin kabul etmek istediği şartlar arasındaki fark, yeniden siyasi ve silahlı çatışmaya yol açtı. Kerkük'ün statüsü ve tartışmalı bölgelerin sınırları müzakerelerde önemli yer tutuyordu. Bu sorunların petrol gelirleri ve idari yetkiyle de doğrudan bağlantısı vardı.\n\n1975 Cezayir Anlaşması, Irak ile İran arasındaki sınır ve egemenlik ihtilaflarının çözümüne yönelikti. Bunun bir sonucu olarak İran, Barzanî liderliğindeki hareketi destekleme politikasını değiştirdi. ABD'nin ve diğer dış aktörlerin önceki yıllardaki politikaları da bu yeni durumla birlikte değişti. Dış desteğe bağımlılığın siyasi sonuçları, Kürt toplumunun 1975 sonrasındaki büyük göç ve belirsizlik deneyimiyle birlikte incelenmelidir. Anlaşma Kürt hareketinin taraf olduğu bir müzakere değildi; buna rağmen sonuçlarından en ağır etkilenen topluluklardan biri Kürtlerdi."
      },
      {
        "title": "Son yılları ve ölüm",
        "content": "Barzanî, 1975'ten sonra Irak dışında yaşadı ve sağlık sorunları nedeniyle Amerika Birleşik Devletleri'nde tedavi gördü. 1 Mart 1979'da Washington'da hayatını kaybetti. İlk olarak İran'da defnedildi; daha sonra naaşı Barzan'a nakledildi. Mezarının Barzan'da bulunması, ailesinin ve siyasi mirasının doğduğu coğrafyayla bağını simgeler.\n\n1975 sonrasında Barzanî'nin siyasi hareketi yeniden örgütlenme ihtiyacıyla karşı karşıya kaldı. Kendisi ilerleyen sağlık sorunları nedeniyle tedavi gördü ve ABD'ye gitti. Hayatının bu son döneminde Irak Kürt siyasetinde yeni kuşaklar ve yeni parti yapıları ortaya çıkmaya başlamıştı.\n\nWashington'daki ölümü 1 Mart 1979 tarihinde gerçekleşti. İran'daki ilk defin ile daha sonra Barzan'a yapılan nakil birbirinden farklı olaylardır. Barzanî'nin mezarının ailesinin doğduğu coğrafyada bulunması, onun toplumsal hafızadaki yeri açısından önemlidir. Mezarın nakline ilişkin tören ayrıntıları veya kesin tarihler için ayrıca güvenilir çağdaş kayıtların incelenmesi gerekir."
      },
      {
        "title": "Kürt tarihindeki yeri",
        "content": "Mistefa Barzanî'nin hayatı, Kürtlerin modern Irak'taki siyasi statü arayışlarının ve sınır ötesi ilişkilerinin önemli bir bölümünü kapsar. Onun mirasını değerlendirirken özerklik müzakereleri, Mahabad deneyimi ve sürgün yılları kadar savaşların sivil halka etkisi, parti içi muhalefet ve bölgesel devletlerin değişen politikaları da dikkate alınmalıdır.\n\nMistefa Barzanî'nin yaşamı Osmanlı döneminde doğan bir yerel önderin Irak ve İran Kürt siyasetinde önemli bir figüre dönüşmesini, uzun sürgün yıllarını ve merkezi devletle kurulan müzakere ilişkilerini bir araya getirir. Mahabad, Sovyetler Birliği, 1958 dönüşü ve 1970 anlaşması bu yaşamın birbirinden ayrı tarihsel evreleridir.\n\nBarzanî'nin siyasi hedeflerinin ne ölçüde özerklik, ne ölçüde bağımsızlık yönünde şekillendiği, ilgili dönemin belgeleri ve siyasi koşulları üzerinden araştırılmalıdır. Bir liderin hayatı boyunca aynı siyasi hedefleri değişmez biçimde takip ettiğini varsaymak doğru değildir. Irak Kürtlerinin toplumsal hafızasında taşıdığı önemin yanı sıra, parti yönetimi, bölgesel ittifaklar ve savaşların insani sonuçları da bu mirasın incelenmesi gereken boyutlarıdır."
      }
    ],
    "sources": [
      "Encyclopaedia Iranica, Bārzānī: https://www.iranicaonline.org/articles/barzani-the-name-of-a-kurdish-tribe-from-barzan-a-town-in-the-former-hakkari-bahdinan-territory-of-northeastern-iraq/",
      "Washington Kurdish Institute, Mustafa Barzani: https://dckurd.org/2018/07/23/mustafa-barzani/",
      "J. Y. Smith, Gen. Mustafa Barzani, Exiled Kurdish Chieftain, Dies, The Washington Post, 3 Mart 1979: https://www.washingtonpost.com/archive/local/1979/03/03/gen-mustafa-barzani-exiled-kurdish-chieftain-dies/d3982e1e-bb5f-4d13-8105-f9ada7bac486/",
      "Görsel arşivi: https://commons.wikimedia.org/wiki/File:Mustafa_Barzani.jpg",
      "Nodar Mossaki ve Lana M. Ravandi-Fadai, Mustafa Barzani’s Soviet exile: popular myths vs. evidence in Russian archives (Part I), Vostok (Oriens), 2024, s. 96–108: https://vostokoriens.ru/articles/mustafa-barzani-s-soviet-exile-popular-myths-vs-evidence-in-russian/",
      "Rus arşivleri çalışmasının DOI kaydı: https://doi.org/10.31857/S086919080029951-3"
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

const dildarDateSources = [
  "Joyce Blau, Encyclopaedia Iranica, Dildar: https://www.iranicaonline.org/articles/deldar-yunes/",
  "Koya Üniversitesi, Dildar’ın 100. doğum yılı konferansı: https://koyauniversity.org/node/158",
  "Kurdisch Akademie, Dildar: https://kurdisch-akademie.de/kurden-lit-dildar",
  "Kurdistan24, Dildar’ın Koyê’deki mezarı: https://www.kurdistan24.net/kmr/story/857663",
];
const dildarDateFields = { birth: "20 Şubat 1918", death: "1948" };
const dildarDateNote = "Dildar 1948’de, otuz yaşında Hewlêr’de (Erbil) hayatını kaybetti. Koya Üniversitesi’nin anma konuşması Kasım 1948’i belirtir. Encyclopaedia Iranica 12 Ekim, Kurdisch Akademie 20 Ekim, Kurdistan24 ise 12 Kasım 1948 tarihini verir. Bu kaynaklar ölüm günü ve ayında uyuşmadığı için arşiv kaydında yalnızca yıl esas alınmıştır.";
type DirectCitation = { match?: RegExp; label: string; url: string };
function addDirectCitations(sources: string[] = [], citations: DirectCitation[]): string[] {
  const next = [...sources];
  for (const { match, label, url } of citations) {
    if (next.some((entry) => entry.includes(url))) continue;
    const index = match ? next.findIndex((entry) => match.test(entry) && !/https?:\/\//.test(entry)) : -1;
    if (index >= 0) next[index] = `${next[index].trim()} | ${url}`;
    else next.push(`${label} | ${url}`);
  }
  return next;
}

function documentNafiSentence<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  const sentence = " Britanya’nın Bağdat büyükelçiliğinin Mart 1945 tarihli raporuna göre Irak askerî mahkemesi, 31 Ocak 1945’te Nafî’yi 20 yıl ağır hapis cezasına mahkûm etti.";
  const biography = person.biography?.map((section) => {
    if (section.title !== "Tutukluluk ve son yıllar" || section.content?.includes(sentence.trim())) return section;
    const content = section.content?.replace("Girişimin başarısızlığının ardından Nafî yargılandı ve hapsedildi.", "Girişimin başarısızlığının ardından Nafî yargılandı ve hapsedildi." + sentence);
    return content === section.content ? section : { ...section, content };
  });
  return {
    ...person,
    biography,
    sources: addDirectCitations(person.sources, [{
      label: "British Library, Bağdat büyükelçiliği raporu, Mart 1945, IOR/L/PS/12/2863, vr. 33r, §18",
      url: "https://qdl.qa/en/archive/81055/vdc_100041979749.0x000044",
    }]),
  };
}

function correctDersimiBibliography<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  const history = "https://bnk.institutkurde.org/catalogue/detail.php?pirtuk=931";
  const memoir = "https://bnk.institutkurde.org/catalogue/detail.php?pirtuk=2234";
  const historyLabel = "Nuri Dersimi, Kürdistan Tarihinde Dersim (Halep, Ani Matbaası, 1952; Gençliğe hitab, s. 336)";
  const memoirLabel = "Nuri Dersimi, Dersim ve Kürt Millî Mücadelesine Dair Hatıratım (Ankara, Öz-Ge, 1992)";
  const biography = person.biography?.map((section) => {
    if (section.title !== "7. Eserleri") return section;
    const content = section.content
      ?.replace("Nuri Dersimi’nin en önemli eserleri 1952 yılında Halep’te yayımlanmıştır. Bunlar şunlardır: • Kürdistan Tarihinde Dersim (Halep: Ani Matbaası, 1952): Dersim’in tarihi, coğrafyası, aşiret yapısı, inanç dünyası ve 1937-1938 olaylarını anlatan temel eserdir. Daha sonraki yıllarda Türkiye’de de çeşitli yayınevleri tarafından basılmıştır. • Hatıratım (Anılarım): Kişisel anılarını ve yaşadığı olayları anlattığı eserdir. İlk baskısı 1987’de İsveç’te Roja Nû Yayınları tarafından yapılmış, 1992’de Öz-Ge Yayınları tarafından Ankara’da yayımlanmıştır. • Dersim ve Kürt Millî Mücadelesine Dair: Dersim ve Kürt ulusal mücadelesi üzerine notlarını içeren eserdir.", "Dersimî’nin Kürdistan Tarihinde Dersim adlı kitabı 1952’de Halep’te Ani Matbaası’nda basıldı. Eser, Dersim’in tarihini, coğrafyasını, aşiret yapısını, inanç dünyasını ve 1937–1938 olaylarını ele alır. Dersim ve Kürt Millî Mücadelesine Dair Hatıratım ise kişisel anılarını ve tanıklıklarını bir araya getiren ayrı bir kitaptır. Roja Nû’nun İsveç baskısının ardından Öz-Ge, hatıratın sadeleştirilmiş ve notlandırılmış bir baskısını 1992’de Ankara’da yayımladı.")
      .replace("Nuri Dersimi ayrıca Kürt gençliğine hitaben bir metin kaleme almıştır. Bu metin, “Kürt Gençliğine Hitabe” adıyla bilinir ve aşağıda yer almaktadır.", "Kürt Gençliğine Hitabe olarak bilinen metin, 1952 Halep baskısında “Gençliğe hitab” başlığıyla 336. sayfada başlar.");
    return content === section.content ? section : { ...section, content };
  });
  const sources = person.sources?.map((entry) => {
    if (entry === "1. Dersimi, Mehmet Nuri. Kürdistan Tarihinde Dersim. Halep: Ani Matbaası, 1952. (Sonraki baskılar: Doz Yayınları, 2004).") return `${historyLabel} | ${history}`;
    if (entry === "2. Dersimi, Mehmet Nuri. Hatıratım. İlk baskı: Roja Nû Yayınları, İsveç, 1987; Öz-Ge Yayınları, Ankara, 1992; Dam Yayınları.") return `${memoirLabel} | ${memoir}`;
    return entry;
  });
  return {
    ...person,
    biography,
    sources: addDirectCitations(sources, [
      { label: historyLabel, url: history },
      { label: memoirLabel, url: memoir },
      { label: "Gençliğe hitab, 1952 Halep baskısının taraması, basılı s. 336", url: "https://bnk.institutkurde.org/images/pdf/NJAZPM82R7.pdf#page=346" },
    ]),
  };
}

function documentTirejAndCegerxwin<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  const oldAttribution = "Cegerxwîn, şairin edebî gelişiminde önemli bir yere sahipti. Tîrêj mahlasının kendisine Cegerxwîn tarafından verildiği aktarılır.";
  const oldPoem = "Cegerxwîn, Kî Me Ez divanında Nayîfê Heso'ya yönelik bir şiir kaleme aldı.";
  const biography = person.biography?.map((section) => {
    const content = section.content
      ?.replace(oldAttribution, "Tîrêj, Konê Reş’e verdiği 1996 tarihli Nûdem söyleşisinde Kürtçe şiir yazmaya başladığında Cegerxwîn’in kendisine yardım ettiğini ve Qedrî Can’ın ikisine de öğretmenlik yaptığını anlatır. Mahlasını kimin verdiği kesin değildir. Örneğin Seîd Yûsif, bu adı Hesen Hişyar’a bağlar.")
      .replace(oldPoem, "Cegerxwîn, Kî Me Ez divanında Nayîfê Heso’ya “Bersiva Nayîfê Heso” başlıklı şiirle seslenir.");
    return content === section.content ? section : { ...section, content };
  });
  const interviewUrl = "https://bnk.institutkurde.org/images/pdf/7FUHM8VWZS.pdf#page=79";
  const sources = person.sources?.map((source) => source === "Nûdem, sayı 18, Tîrêj ile söyleşi: https://portal.arsivakurd.org/wp-content/uploads/2021/08/nudem_18.pdf"
    ? `Konê Reş, Seydayê Tîrêj ile söyleşi, Nûdem 18 (1996), s. 79 | ${interviewUrl}`
    : source);
  return {
    ...person,
    biography,
    sources: addDirectCitations(sources, [
      { label: "Konê Reş, Seydayê Tîrêj ile söyleşi, Nûdem 18 (1996), s. 79", url: interviewUrl },
      { label: "Cegerxwîn, Bersiva Nayîfê Heso (kitap taraması)", url: "https://www.kurdipedia.org/files/books/2014/77271.PDF?ver=130543350050000000#page=101" },
      { label: "Seîd Yûsif, Seydayê Tîrêj, Welatê Me (mahlas hakkında farklı anlatım)", url: "https://kurdi.welateme.net/article-5508/" },
    ]),
  };
}

function correctDildarAnthemSection(section: BiographySection): BiographySection {
  const content = section.content?.replace(
    /1991 yılında Kürdistan Bölgesi['’]nin resmî ulusal marşı olarak kabul edildi\./,
    "Ey Reqîb bugün Irak Kürdistan Bölgesi’nin resmî marşı olarak kullanılıyor. Kürdistan Bölgesel Yönetimi, eserin bando ve senfoni orkestrası için hazırlanmış kayıtlarını ve notalarını yayımlıyor."
  );
  return content === section.content ? section : { ...section, content };
}

function addDildarArchiveSources(sources: string[] = []): string[] {
  const withDates = [...sources, ...dildarDateSources.filter((source) => !sources.some((item) => item.includes(source.slice(source.indexOf("https://")))))];
  return addDirectCitations(withDates, [
    { match: /Diary Between Biographies and Novelism/i, label: "Abdulah ve Ghareeb, Dildar’ın günlükleri üzerine çalışma (Koya Üniversitesi, 2019)", url: "https://jhss.koyauniversity.org/index.php/jhss/article/view/149" },
    { match: /Dîwanî Dildar/i, label: "Dîwanî Dildar (VejinBooks, dijital metin)", url: "https://books.vejin.net/ck/book/36" },
    { label: "Ey Reqîb (Soranî metin, VejinBooks)", url: "https://books.vejin.net/ck/text/4278" },
    { label: "Kürdistan Bölgesel Yönetimi Avusturya Temsilciliği: Ey Reqîb’in Mahabad’da ve Irak Kürdistan Bölgesi’nde kullanımı", url: "https://austria.gov.krd/en/flagge-und-hymne/" },
    { label: "Kürdistan Bölgesel Yönetimi: Ey Reqîb’in bando ve senfoni orkestrası kayıtları ve notaları", url: "https://gov.krd/logos/" },
    { label: "Dildar’ın Koyêli kitapçı Dılzar’a manzum mektubu (Soranî metin, VejinBooks)", url: "https://books.vejin.net/ck/text/4276" },
  ]);
}

const cegerxwinBirthOpening = "Cegerxwîn, bugün Batman’ın Gercüş ilçesine bağlı Hesar (Hisar) köyünde,";
const cegerxwinBirthNote = "Doğum yılı kaynaklarda farklıdır: Cegerxwîn, Ocak 1979’da Özgürlük Yolu’nda yayımlanan söyleşide doğum yılını 1900, doğum yerini Mardin’in Hesar köyü olarak belirtir. Ibrahim Ibrahim’in aktardığı bir şiirinde ise Cegerxwîn 1903 yılını verir; Keith Hitchins de Encyclopaedia Iranica’da 1903’ü kaydeder. Mardin ve Batman ifadeleri aynı köyün farklı dönemlerdeki idari bağlılığını yansıtır.";
function correctCegerxwinBirth<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  return {
    ...person,
    biography: person.biography?.map((section) => {
      const content = section.content?.replace(/Cegerxwîn, 1903 yılında Batman['’]ın Gercüş köyünde,/, cegerxwinBirthOpening);
      if (content === undefined || content === section.content) return section;
      return { ...section, content: content.replace(/(Gerçek adı Şêxmûs Hesen['’]di\.)/, `$1\n\n${cegerxwinBirthNote}`) };
    }),
    sources: addDirectCitations(person.sources, [
      { match: /Hitchins.*Jagar/i, label: "Keith Hitchins, Jagarḵwin (Encyclopaedia Iranica)", url: "https://www.iranicaonline.org/articles/jagarkwin/" },
      { match: /Özgürlük Yolu.*1979/i, label: "Cegerxwîn ile söyleşi (Özgürlük Yolu, sayı 44, Ocak 1979)", url: "https://tustav.org/yayinlar/sureli_yayinlar/ozgurluk_yolu/oy_44.pdf#page=55" },
      { label: "Ibrahim Ibrahim, Rengvedana Dîroka Kurdî di Helbestên Cegerxwîn de (Mardin Artuklu Üniversitesi, 2016), s. 1", url: "https://gcris.artuklu.edu.tr/server/api/core/bitstreams/3045fc5f-fa8e-4520-bf89-0739fc9b3e69/content#page=22" },
    ]),
  };
}
const qaziFlagOriginal = "Kürt bayrağı (kırmızı-beyaz-yeşil, ortasında sarı güneş) ve “Ey Req” marşı, bugün hâlâ Kürdistan’ın sembolleri olarak yaşıyor.";
const qaziFlagCorrected = "Kürt bayrağı ve Yûnis Dildar’ın yazdığı “Ey Reqîb” marşı, bugün de Kürdistan’ın sembolleri arasında yer alır. Mahabad Cumhuriyeti dönemindeki bayrak tasvirini bugünkü tasarımla birebir aynı saymamak gerekir. Hawar Khalil Taher Nerwiy’nin aktardığı tarihî tasvirde, kırmızı, beyaz ve yeşil zemin üzerinde güneşin yanı sıra bir kalem ve bitkisel motifler de bulunur.";
function correctQaziFlagCitation<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  return {
    ...person,
    biography: person.biography?.map((section) => section.content?.includes(qaziFlagOriginal)
      ? { ...section, content: section.content.replace(qaziFlagOriginal, qaziFlagCorrected) }
      : section),
    sources: addDirectCitations(person.sources, [
      { label: "Hawar Khalil Taher Nerwiy, Mahabad döneminde bayrak tasviri, s. 134–135, dn. 452–454", url: "https://www.kurdipedia.org/files/books/2013/89383.PDF#page=136" },
      { label: "Yûnis Dildar, Ey Reqîb (Soranî metin, VejinBooks)", url: "https://books.vejin.net/ck/text/4278" },
    ]),
  };
}

const arjenEarlyOriginal = "Arjen Arî’nin ilk dergi şiiri 1979 yılında Tîrêj’de yayımlandı. Fidan Berfe Mirhanoğlu’nun aktardığı bir söyleşide ise Arî, daha önce yazdığı bazı dizelerin bir bildiride basıldığını anlatır. Bu nedenle ilk şiirinin yayımlanması ile yazmaya başlaması aynı olay olarak görülmemelidir.";
const arjenEarlyDocumented = "Arjen Arî’nin Tîrêj’de belgelenebilen erken şiirleri, 25 Mart 1980’de İzmir’de basılan ikinci sayının 56. sayfasında yer alır. Îro dîsa, Ev leşkerê rom ve Wer başlıklı üç şiir O. Dara imzasıyla yayımlanmıştır. Bêrîvan Saruhan bu şiirleri Arî’nin eserleri arasında kaydeder. Fidan Berfe Mirhanoğlu ilk dergi yayını için 1979 tarihinin anıldığını ve Arî’nin daha önce bir bildiride basılıp dağıtılan dizelerinden söz ettiğini aktarır. 1979 tarihli ilk sayının içindekiler listesinde Arjen Arî veya O. Dara adı görünmez. Bu yüzden 1980’deki sayıyı belgelenmiş bir erken yayın olarak göstermek, onu kesin biçimde ilk dergi yayını ilan etmekten daha isabetlidir.\n\nArî, 2010’da Kovara W’de yayımlanan yaşam anlatısında, 12 Eylül 1980’den önce Nusaybin Lisesinde edebiyat dersi verdiğini ve öğrencilerine Cegerxwîn’in şiirlerini okuduğunu anlatır. Aynı dergi dosyasında Elîxan Loran’ın söyleşisi ve Arî’nin el yazısıyla Efendino! şiiri de yer alır.";
function correctArjenEarlyPoems<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  return {
    ...person,
    biography: person.biography?.map((section) => section.content?.includes(arjenEarlyOriginal)
      ? { ...section, content: section.content.replace(arjenEarlyOriginal, arjenEarlyDocumented) }
      : section),
    sources: addDirectCitations(person.sources, [
      { label: "Tîrêj, sayı 2 (25 Mart 1980), s. 56: O. Dara imzalı üç şiir, Paris Kürt Enstitüsü taraması", url: "https://bnk.institutkurde.org/images/pdf/7XU813S2R6.pdf#page=58" },
      { label: "Tîrêj, sayı 1 (1979): Paris Kürt Enstitüsü, içindekiler ve künye", url: "https://bnk.institutkurde.org/catalogue/detail.php?pirtuk=1364" },
      { label: "Kovara W, sayı 32 (Mayıs–Haziran 2010), s. 56–59: Arjen Arî’nin kendi yaşam anlatısı, el yazısı şiiri ve söyleşinin başlangıcı", url: "https://www.ensiklopediyakurdi.com/wp-content/uploads/2025/07/32.-Kovara-W.-ensiklopediyakurdi.com_.pdf#page=56" },
    ]),
  };
}

const sivanEducationOriginal = "Balıkesir'deki yatılı lise eğitiminden sonra İstanbul Üniversitesi Tıp Fakültesinde öğrenim gördü.";
const sivanEducationDocumented = "Yatılı okuduğu Balıkesir Lisesinden 1955’te mezun oldu. Ardından İstanbul Üniversitesi Tıp Fakültesinde öğrenim gördü. Çira dergisinde yayımlanan 1964 tarihli çalışma belgesinde, Dr. İsmet Soydan onu fakültenin 1961 mezunlarından biri olarak kaydeder.";
function documentSivanEducation<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  return {
    ...person,
    biography: person.biography?.map((section) => section.title === "Eğitim hayatı" && section.content?.includes(sivanEducationOriginal)
      ? { ...section, content: section.content.replace(sivanEducationOriginal, sivanEducationDocumented) }
      : section.title === "Basın ve düşünce hayatı" && section.content?.includes("1960'larda Yön ve Dicle-Fırat gibi yayınlarda yazıları yayımlandı.") && !section.content.includes("Bir Tartışma Üzerine")
        ? { ...section, content: section.content.replace("1960'larda Yön ve Dicle-Fırat gibi yayınlarda yazıları yayımlandı.", "1960'larda Yön ve Dicle-Fırat gibi yayınlarda yazıları yayımlandı. Yön’ün 22 Ağustos 1962 tarihli 36. sayısında “Bir Tartışma Üzerine”, 19 Eylül 1962 tarihli 40. sayısında ise “Kimler İçin Çan Çalıyorlar?..” yayımlandı. İki kupürde de imzası Dr. S. Kırmızıtoprak olarak yer alır.") }
        : section.title === "Eserleri" && section.content?.includes("Kürt Millet Hareketleri ve Irak'ta Kürdistan İhtilali, Ezen ve Ezilen Milletler Sorunu ve Cahş û Cahşîtî kendisine atfedilen başlıca çalışmalardır.") && !section.content.includes("Zmanê Kurd")
          ? { ...section, content: section.content.replace("Kürt Millet Hareketleri ve Irak'ta Kürdistan İhtilali, Ezen ve Ezilen Milletler Sorunu ve Cahş û Cahşîtî kendisine atfedilen başlıca çalışmalardır.", "Kürt Millet Hareketleri ve Irak'ta Kürdistan İhtilali, Ezen ve Ezilen Milletler Sorunu ve Cahş û Cahşîtî kendisine atfedilen başlıca çalışmalardır. Kamûran Alî Bedirxan ile hazırladığı Kürtçe dilbilgisi kitabı Zmanê Kurd – Kürt Dili, 1976’da İstanbul’da Kava Yayınları tarafından yayımlandı. Dönemin yayıncı duyurusuna göre kitap, Kürtçe öğrenmek isteyenlerin yanı sıra dili konuşup okuma yazma bilmeyenler için hazırlanmıştı.") }
          : section),
    sources: addDirectCitations(person.sources, [
      { label: "Sait Kırmızıtoprak’ın Balıkesir Lisesi diploması (1955), Çira, sayı 8, s. 65", url: "https://bnk.institutkurde.org/images/pdf/8XFNDHAE2G.pdf#page=67" },
      { label: "Dr. İsmet Soydan’ın 1964 tarihli çalışma belgesi ve tıp mezuniyeti kaydı, Çira, sayı 8, s. 66", url: "https://bnk.institutkurde.org/images/pdf/8XFNDHAE2G.pdf#page=68" },
      { label: "Mahmûd Lewendî, Dr. Şivan, Çira, sayı 8 (1996), s. 59 vd.", url: "https://bnk.institutkurde.org/images/pdf/8XFNDHAE2G.pdf#page=61" },
      { label: "Bir Tartışma Üzerine, Yön, sayı 36, 22 Ağustos 1962, s. 13 (Ömer Turan’ın tezinde kupür)", url: "https://nek.istanbul.edu.tr/ekos/TEZ/ET002589.pdf#page=226" },
      { label: "Kimler İçin Çan Çalıyorlar?.., Yön, sayı 40, 19 Eylül 1962 (Ömer Turan’ın tezinde kupür)", url: "https://nek.istanbul.edu.tr/ekos/TEZ/ET002589.pdf#page=228" },
      { label: "Zmanê Kurd – Kürt Dili: 1976 Kava duyurusunun İngilizce aktarımı", url: "https://bnk.institutkurde.org/images/pdf/VD1E5YMBKT.pdf#page=17" },
      { label: "Nûdem: Kamûran Alî Bedirxan bibliyografyasında ortak kitap ve 1976 baskısı", url: "https://bnk.institutkurde.org/images/pdf/MJCUX9527S.pdf#page=18" },
    ]),
  };
}

const serifDeclarationOriginal = "1919 yılının sonlarına doğru ortaya çıkan bu diplomatik yakınlaşma, Kürt ve Ermeni temsilcilerinin ortak çıkarlar temelinde hareket edebileceğini gösteriyordu.";
const serifDeclarationDocumented = "20 Kasım 1919 tarihli üst yazıda Şerîf Paşa ve Bogos Nubar Paşa’nın adları yer alır. Ekli ortak bildiride ise Kürt heyeti adına Şerîf Paşa, Ermeni Ulusal Heyeti adına Bogos Nubar Paşa ve Ermenistan Cumhuriyeti heyeti adına Hamo Ohanjanyan olmak üzere üç imzacı belirtilir. Bildiri, bağımsız bir Kürdistan ile birleşik ve bağımsız bir Ermenistan talep ediyordu. Tartışmalı toprakların hangi devlete bağlanacağı ve nihai sınırların çizilmesi Paris Barış Konferansı’nın kararına bırakılıyor, iki devlette de azınlıkların haklarına saygı gösterileceği bildiriliyordu.";
function correctSerifDeclaration<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  return {
    ...person,
    biography: person.biography?.map((section) => section.content?.includes(serifDeclarationOriginal)
      ? { ...section, content: section.content.replace(serifDeclarationOriginal, serifDeclarationDocumented) }
      : section),
    sources: addDirectCitations(person.sources, [
      { label: "20 Kasım 1919 ortak bildirisi: Najat Abdulla-Ali’nin tezinde Fransızca belge metni, s. 429", url: "https://bnk.institutkurde.org/images/pdf/DNSAH3451Y.pdf#page=431" },
      { label: "Aynı bildiriye eşlik eden iki isimli üst yazı, s. 428", url: "https://bnk.institutkurde.org/images/pdf/DNSAH3451Y.pdf#page=430" },
      { label: "Sedat Ulugana, üç imzacıyı belirten Ermeni Devrimci Federasyonu arşiv kaydı, s. 54", url: "https://dergipark.org.tr/tr/download/article-file/5686271#page=24" },
    ]),
  };
}

const memduhJinOriginal = "TÜSTAV'ın süreli yayınlar arşivine göre 1918'de yayımlanmaya başlayan Jîn dergisinin son beş sayısının yönetimini Memduh Selim üstlenmiştir. 2025 tarihli akademik araştırma, dergideki yazılarının Kürt düşünce tarihi açısından ayrıca incelenmesine olanak sağlamaktadır.";
const memduhJinDocumented = "Memdûh Selîm, 1918’de yayımlanmaya başlayan Jîn’in dergi biçimindeki 21–25. sayılarında sorumlu müdür olarak görev yaptı. Jîn, 26. sayıdan itibaren haftalık gazete biçimine geçti. Şehmus Kurt, Mesut Arslan ve Ayhan Yıldız’ın incelediği 33. ve 36. sayıların künyelerinde de Memdûh Selîm sorumlu müdür olarak yer alır. Seîd Veroj, 36. sayıyı 21 Haziran 1920’ye tarihler. Yayının toplam kaç sayı çıktığı bilinmiyor.\n\nMemdûh Selîm, 2 Ekim 1919 tarihli 25. sayıda yayımlanan “İstanbul’da Kürd Amelesi” yazısında, İstanbul’daki Kürt hamalların çalışma koşullarını ve taşıma ücretlerini ele aldı. Yazı, M. Emin Bozarslan’ın yayına hazırladığı Jîn derlemesinin beşinci cildinde günümüz Türkçesiyle de okunabilir.";
function correctMemduhJin<T extends { biography?: BiographySection[]; sources?: string[] }>(person: T): T {
  return {
    ...person,
    biography: person.biography?.map((section) => section.content?.includes(memduhJinOriginal)
      ? { ...section, content: section.content.replace(memduhJinOriginal, memduhJinDocumented) }
      : section.content?.includes("1930 tarihli Vakit gazetesi de Memduh Selim’i Xoybûn’un genel sekreteri olarak tanımlar [13].")
        ? { ...section, content: section.content.replace("1930 tarihli Vakit gazetesi de Memduh Selim’i Xoybûn’un genel sekreteri olarak tanımlar [13].", "Vakit gazetesi, 8 Eylül 1930 tarihli sayısında Memduh Selim’i Xoybûn’un genel sekreteri olarak tanıttı. Bu haber, gazetenin o tarihte ona atfettiği görevi gösterir; göreve ne zaman başladığını tek başına belgelemiyor.") }
        : section),
    sources: addDirectCitations(person.sources, [
      { label: "Şehmus Kurt, Mesut Arslan ve Ayhan Yıldız, Jîn’in 33. ve 36. sayılarının künyeleri (PDF s. 5)", url: "https://dergipark.org.tr/tr/download/article-file/4777412#page=5" },
      { label: "Seîd Veroj, Jîn’in dergiden gazeteye geçişi ve 36. sayının tarihi", url: "https://kovarabir.com/708/seid-veroj-jin-mecmuasinin-yayinlanmasi-uzerinden-104-yil-gecti/tr/" },
      { label: "Memdûh Selîm, İstanbul’da Kürd Amelesi (Jîn, sayı 25), M. Emin Bozarslan’ın Türkçe aktarımı, cilt V, s. 1055", url: "https://kurdshop.net/content/upload/1/root/jin-cild-5-2.pdf#page=171" },
      { label: "Vakit, 8 Eylül 1930, s. 2: Memduh Selim’in görevi hakkında gazetenin aktarımı (İstanbul Üniversitesi arşivi)", url: "https://nek.istanbul.edu.tr/ekos/GAZETE/vakit/vakit_1930/vakit_1930_eylul_/vakit_1930_eylul_8_.pdf#page=2" },
      { match: /^\[9\].*Yitik Bir Aşkın Gölgesinde/, label: "Mehmed Uzun, Yitik Bir Aşkın Gölgesinde (Siya Evînê), Sel Yayıncılık ve okuma parçası", url: "https://www.selyayincilik.com/kitap/yitik-bir-askin-golgesinde-1684" },
    ]),
  };
}

function correctDildarArchive(record: ImportedPerson): ImportedPerson {
  if (record.slug !== "dildar") return record;
  return {
    ...record,
    ...dildarDateFields,
    biography: record.biography?.map((section) => section.title === "Ölümü ve ardından bıraktığı miras"
      ? { ...section, content: section.content?.replace(/^Dildar, 1948 yılında.*?20 Ekim 1948 tarihini belirtmektedir\./, dildarDateNote) }
      : correctDildarAnthemSection(section)),
    sources: addDildarArchiveSources(record.sources),
  };
}

export const importedPeople: ImportedPerson[] = [...newArchivePeople, ...([...records, ...thirdBatchRecords, mehmedUzun, celadetBedirxan, eliserKocgiri, leylaBedirxan, faikBucak] as ImportedPerson[]).map((record) => {
  if (record.slug === "remzi-nafi") return documentNafiSentence(record);
  if (record.slug === "nuri-dersimi") return correctDersimiBibliography(record);
  if (record.slug === "seydaye-tirej") return documentTirejAndCegerxwin(record);
  if (record.slug === "dr-sivan") return documentSivanEducation(record);
  if (record.slug === "serif-pasa") return correctSerifDeclaration(record);
  if (record.slug === "memduh-selim-bey") return correctMemduhJin(record);
  if (record.slug === "arjen-ari") return correctArjenEarlyPoems(record);
  if (record.slug === "qazi-muhammed") return correctQaziFlagCitation(record);
  return correctDildarArchive(record);
}).filter(old => !newArchivePeople.some(person => matches(old, person)))];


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
  const person = importedPeople.find((person) =>
    [person.slug, person.name, ...person.aliases].some((value) => normalizeName(value) === key)
  );
  return person ? applyBiographyRevision(person) : null;
}

export function mergeImportedPeople<T extends { id: string; slug: string; name: string }>(remote: T[]): T[] {
  // Keep the editor's Firebase record, but publish the canonical spelling of Arjen Arî.
  const hasCanonicalArjen = remote.some((entry) => entry.slug === "arjen-ari");
  const result = remote
    .filter((entry) => entry.slug !== "arjen-ar" || !hasCanonicalArjen)
    .map((entry) => entry.slug === "arjen-ar" ? { ...entry, slug: "arjen-ari" } : entry);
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
    const index = result.findIndex((entry) => matches(entry, person));
    if (index >= 0 && person.slug === "hesen-zirek") result[index] = { ...result[index], ...person, id: result[index].id, slug: result[index].slug } as T;
    const entry = result[index] as (T & { death?: string }) | undefined;
    if (entry?.death === "1867–1869 (kaynaklar farklı)" && person.slug === "mir-bedirxan") result[index] = { ...entry, death: person.death };
    if (index >= 0 && person.slug === "dildar") result[index] = { ...result[index], ...dildarDateFields };
    if (index < 0) {
      result.push(person as unknown as T);
    }
  }
  return result.map((person) => applyBiographyRevision(person));
}

export function mergeImportedPerson<T extends {
  id: string;
  slug: string;
  name: string;
  biography?: BiographySection[];
  shortBio?: string;
  sources?: string[];
}>(remote: T | null, requestedSlug: string): T | null {
  const person = mergeImportedPersonBase(remote, requestedSlug);
  return person ? applyBiographyRevision(person) : null;
}

function mergeImportedPersonBase<T extends {
  id: string;
  slug: string;
  name: string;
  biography?: BiographySection[];
  shortBio?: string;
  sources?: string[];
}>(remote: T | null, requestedSlug: string): T | null {
  if (remote?.slug === "cigerxw-n") return correctCegerxwinBirth(remote);
  const imported = importedPeople.find((person) =>
    [person.slug, person.name, ...person.aliases].some((value) => normalizeName(value) === normalizeName(requestedSlug)) ||
    (remote !== null && matches(remote, person))
  );
  if (!imported) return remote;
  if (!remote) return imported as unknown as T;
  if (imported.slug === "hesen-zirek") {
    return { ...remote, ...imported, id: remote.id, slug: remote.slug, media: (remote as T & { media?: ImportedPerson["media"] }).media } as T;
  }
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
  let biography = preferRevised || !existingBiography ? imported.biography : remote.biography;
  let sources = Array.isArray(remote.sources) && remote.sources.length ? remote.sources : imported.sources;
  if (imported.slug === "eliser-kocgiri") {
    // Preserve editor sources while keeping the primary notation and field-card references visible.
    const ids = new Set(["2918283#page=39", "2918283#page=6", "912821#page=13"]);
    const archivalCitations = (imported.sources ?? []).flatMap((entry) => {
      const [label, url] = entry.split(" | ");
      return url && ids.has(url.split("/").at(-1) ?? "") ? [{ label, url }] : [];
    });
    sources = addDirectCitations(sources, archivalCitations);
  }
  if (imported.slug === "mir-bedirxan") {
    biography = biography?.map((section) => {
      if (!section.content?.includes("Son yıllarını Şam'da geçirdiği aktarılır. Ölüm yılı konusunda Encyclopaedia Iranica'nın kendi maddesinde dahi 1867 ve 1868 farklı biçimlerde yer alırken, Cabir Doğan'ın doktora tezinde 1869 belirtilir. Bu nedenle arşiv kaydında tartışmalı tarih aralığı açıkça gösterilmiştir.")) return section;
      return { ...section, content: section.content.replace("Son yıllarını Şam'da geçirdiği aktarılır. Ölüm yılı konusunda Encyclopaedia Iranica'nın kendi maddesinde dahi 1867 ve 1868 farklı biçimlerde yer alırken, Cabir Doğan'ın doktora tezinde 1869 belirtilir. Bu nedenle arşiv kaydında tartışmalı tarih aralığı açıkça gösterilmiştir.", "Arşivlere dayanan çalışmalarda ölüm yılı için en güçlü destek 1869’dur. Cabir Doğan, Bedirxan’ın 1868’de yazdığı bir dilekçeyi ve ölümünün ardından ailesinin verdiği, 1 Mayıs 1869’a tarihlediği maaş dilekçesini aktarır. Temmuz 1869’daki resmî yazışmalar da maaşın aileye paylaştırılmasıyla ilgilidir. Doğan bu belgelerden hareketle Nisan 1869’u, Ahmet Kardam Haziran 1869’u, Barbara Henning ise 1869 yazını verir. Encyclopaedia Iranica’nın girişinde 1867, madde metninde 1868 yazılıdır. Bu nedenle burada Şam’da 1869’da öldüğü görüşüne öncelik verilir; ay ve gün kesinleştirilmez.").replace("Ölüm tarihinin 1867, 1868 veya 1869 olarak aktarılması, biyografi başlığında tek bir yılı zorla seçmemeyi gerektirir. Mezarı ve nakil süreçleri konusunda yerinde kayıt veya güvenilir arşiv belgesiyle desteklenmeyen ayrıntılar burada kesinleştirilmemiştir.", "Mezarı Şam’ın Rukneddin semtindedir. Ahmet Kardam’a göre Celal Talabanî, Abdülhamid Derwîş ve Kemal Burkay’ın bağışlarıyla mezar daha sonra bir anıt mezara dönüştürülmüştür.") };
    });
    sources = addDirectCitations(sources, [
      { label: "Cabir Doğan, doktora tezinin Şam ve ölüm tarihi bölümü, s. 216–217", url: "https://acikerisim.aku.edu.tr/server/api/core/bitstreams/50223763-0852-4610-8939-d1c3685a42c7/content#page=237" },
      { label: "Ahmet Kardam, Emir Bedir Khan: Exile Years, Studia Kurdica", url: "https://www.etudeskurdes.org/article/emir-bedir-khan-exile-years/" },
    ]);
    if ((remote as T & { death?: string }).death === "1867–1869 (kaynaklar farklı)") {
      return { ...imported, ...remote, death: imported.death, biography, sources };
    }
  }
  if (imported.slug === "remzi-nafi") {
    const documented = documentNafiSentence({ biography, sources });
    biography = documented.biography;
    sources = documented.sources;
  }
  if (imported.slug === "nuri-dersimi") {
    const corrected = correctDersimiBibliography({ biography, sources });
    biography = corrected.biography;
    sources = corrected.sources;
  }
  if (imported.slug === "seydaye-tirej") {
    const documented = documentTirejAndCegerxwin({ biography, sources });
    biography = documented.biography;
    sources = documented.sources;
  }
  if (imported.slug === "qazi-muhammed") {
    const corrected = correctQaziFlagCitation({ biography, sources });
    biography = corrected.biography;
    sources = corrected.sources;
  }
  if (imported.slug === "dr-sivan") {
    const documented = documentSivanEducation({ biography, sources });
    biography = documented.biography;
    sources = documented.sources;
  }
  if (imported.slug === "serif-pasa") {
    const corrected = correctSerifDeclaration({ biography, sources });
    biography = corrected.biography;
    sources = corrected.sources;
  }
  if (imported.slug === "memduh-selim-bey") {
    const corrected = correctMemduhJin({ biography, sources });
    biography = corrected.biography;
    sources = corrected.sources;
  }
  if (imported.slug === "arjen-ari") {
    const corrected = correctArjenEarlyPoems({ biography, sources });
    biography = corrected.biography;
    sources = corrected.sources;
  }
  if (imported.slug === "seyh-ubeydullah-nehri") {
    // Correct the known archival attribution without replacing independently edited sections.
    const oldAttribution = "Dönemin Amerikan misyoneri Joseph Cochrane’e yazdığı mektupta (Eylül 1880) şu satırlar yer alır:";
    const correctedAttribution = "Şêx Ubeydullah’ın Urmiye’deki Amerikalı misyoner hekim Joseph Plumb Cochran’a yazdığı 5 Ekim 1880 tarihli mektubun, dönemin diplomatik yazışmalarına eklenen İngilizce çevirisinden Türkçeye aktarılan bölüm şöyledir:";
    biography = biography?.map((section) => section.content?.includes(oldAttribution)
      ? { ...section, content: section.content.replace(oldAttribution, correctedAttribution) }
      : section);
    const staleCitation = "• İngiliz ve Amerikan misyoner/konsolos raporları (Joseph Cochrane vb.)";
    const archivalSources = (imported.sources ?? []).filter((source) =>
      source.includes("Mss Eur F112/611") || source.includes("SERIALSET-02030_00_00-031-0151-0000")
    );
    const next = (sources ?? []).filter((source) => source.trim() !== staleCitation);
    for (const source of archivalSources) {
      const url = source.split(" | ").at(-1);
      if (url && !next.some((entry) => entry.includes(url))) next.push(source);
    }
    sources = next;
  }
  // Refine the three reviewed bibliography links without losing other editor entries.
  if (imported.slug === "celadet-ali-bedirxan" || imported.slug === "leyla-bedirxan") {
    const reviewed = (imported.sources ?? []).filter((entry) =>
      /\| https:\/\/(?:www\.avestakitap\.com\/(?:banyas-1985|leyla)|pirtukenme\.com\/en\/products\/du-birayen[^ ]+)$/.test(entry)
    );
    const next = [...(sources ?? [])];
    for (const entry of reviewed) {
      const label = entry.split(" | ")[0].replace(/, ISBN 9786056794346$/, "");
      const index = next.findIndex((value) => value.trim() === label || value.startsWith(label + " | ") || value.startsWith(label + ", ISBN "));
      if (index < 0) next.push(entry);
      else if (!/https?:\/\//.test(next[index])) next[index] = entry;
    }
    sources = next;
  }
  if (imported.slug === "dildar") {
    const archiveDeath = imported.biography?.find((section) => section.title === "Ölümü ve ardından bıraktığı miras");
    const deathSection = biography?.findIndex((section) => /ölüm|vefat/i.test(section.title ?? "")) ?? -1;
    return {
      ...imported,
      ...remote,
      ...dildarDateFields,
      biography: (biography === imported.biography || !archiveDeath ? biography : deathSection >= 0
        ? biography?.map((section, index) => index === deathSection ? archiveDeath : section)
        : [...(biography ?? []), archiveDeath])?.map(correctDildarAnthemSection),
      shortBio: remote.shortBio?.trim() ? remote.shortBio : imported.shortBio,
      sources: addDildarArchiveSources(sources),
    } as T;
  }
  return {
    ...imported,
    ...remote,
    biography,
    shortBio: remote.shortBio?.trim() ? remote.shortBio : imported.shortBio,
    sources,
  } as T;
}
