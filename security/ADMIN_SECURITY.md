# Admin güvenlik geçiş planı

## Önce canlı ortamı doğrula
- Firebase Console → Realtime Database → Rules: yürürlükteki kuralları ve tüm kök koleksiyonları kaydet; veriyi JSON olarak yedekle. Bu depodaki örnek, canlı kuralların kopyası değildir.
- `security/database.rules.candidate.json` yalnızca bilinen üç herkese açık arşiv koleksiyonunu kapsar. Kök okuma/yazma kapalı, kayıt bazında yazma yalnızca mevcut yönetici UID'sine açık. Başka koleksiyonlar ve eski kayıtların name/slug alanları doğrulanmadan yayımlama.
- Rules Playground veya Emulator üzerinde anonim, yönetici olmayan oturum ve yönetici oturumu ile create/update/delete, nested media, root/multi-location write ve malformed payload testlerini yap. Silme sırasında .validate çalışmadığını, .write kuralının koruduğunu unutma.
- Public GET /people, /parties, /organizations ve arama/sitemap kontrolü; özel veri bu koleksiyonlara eklenmemeli (okuma kuralları alt yollara yayılır).
- Ek alan, URL, boyut ve tip doğrulamalarını gerçek veri şemasıyla uyumlu biçimde geliştir.

## Cloudinary
- Tarayıcıdaki NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET gizli değildir. İstemci kontrolü tek başına yüklemeyi korumaz.
- Vercel'de sunucu tarafı Cloudinary API secret ve Firebase Admin kimlik bilgileri güvenli biçimde tanımlandıktan sonra, ID token doğrulayan ve yönetici UID'sini denetleyen imzalı yükleme uç noktasına geç. Dosya boyutu ve türünü sunucu/preset tarafında sınırla; eski imzasız preset'i ancak yeni yükleme akışı test edilince devre dışı bırak.
- Mevcut yükleme akışı bu değişiklikte kaldırılmadı. Başarısız PDF kayıtlarından kalan görselleri tespit et; doğrulamadan toplu silme yapma.

## Eski admin API
- app/api/admin/route.ts, Firebase oturumundan ayrı ADMIN_PASSWORD başlığına dayanır. Kullanımını ve Vercel ortam değişkenini incele; kullanılmıyorsa kaldır, kullanılıyorsa Firebase ID token doğrulamasına geçir. Kimlik bilgilerini loglama.
- Yönetici hesabında güçlü parola, mümkünse MFA, oturum iptali ve ayrı test hesabı; Vercel canlı dağıtım ve geri alma planı.

## Bu değişiklik
- Ortak requireAdminSession ile yazma/silme ve bazı fotoğraf yükleme işlemlerinden önce güncel Firebase oturumu tekrar kontrol edilir. Bu, Firebase kurallarının yerine geçmez.
- Aşağıdaki kurallar örnektir; hiçbir dağıtım komutu veya otomatik Firebase yayımlaması bu PR'a dahil değildir.
