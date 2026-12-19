# FlexiKnee satın alma kontrolü

Bu yardımcı, GA4 mülkü 516313064 için yalnızca rapor okur. Olay göndermez, mağaza veya tabloya yazmaz. Çalışması için yetkili, özel Apps Script ortamında AnalyticsData gelişmiş hizmeti ve GA4 okuma erişimi gerekir. Bu klasörü yayımlamak kontrolü çalıştırmaz. Bir web uygulaması olarak dağıtmayın.

Özel bir sunucu tarafı çağrısında `flexiKneePurchaseAudit_(start, end, paidIds)` kullanın. Başlangıç ve bitiş dahil ISO tarihlerdir. Shopify mağazasının İstanbul saatinde ilk gün 00.00 dahil, son günden sonraki gün 00.00 hariç oluşturulan, ödemesi alınmış siparişlerini sayfalayarak okuyun. Test ve iptal kayıtlarını ayırın. Sonradan iade edilen gerçek alışverişlerin ilk satın alma olaylarını da kontrol edin. Ödeme tarihinin oluşturma tarihinden belirgin biçimde farklı olduğu siparişleri ayrıca inceleyin.

`paidIds` yalnızca Shopify Order.legacyResourceId dizgilerinden oluşur. Bu girdiyi çağıran güvenilir işlem bellekte sağlamalıdır. Kimlik, müşteri bilgisi ve API anahtarlarını koda, tabloya, Git deposuna veya günlüğe yazmayın. Bu dosya Shopify verisi çekmez. Google'a sipariş kimliği göndermez.

Bir bilinen satın almada GA4 transactionId biçimini önce doğrulayın. Yalnızca tam eşleşme sayılır. Sipariş numarası, başka önek veya farklı biçim kullanılıyorsa eşleşmeyen kayıtlar ölçüm kaybının kanıtı olamaz. Kayıtları tutar veya tarihle eşleştirmeyin.

GA4 tarih aralığı saat dilimi farkları için iki uçta birer gün genişletilir. Son günün kesinleşmesini bekleyin. otherIdEvents bu ek günlerden gelebilir. unknownIdEvents kimliği bulunmayan olayları, repeatEvents eşleşen kimliklerin raporda görülen fazladan olaylarını sayar. GA4 tarafından önceden tekilleştirilmiş gönderimler bu yöntemle görülemez. Bu rapor satış tutarını veya kârı karşılaştırmaz.

Yerel sınama için depo kökünde `node --test scripts/ga4-reconciliation/reconcile.test.mjs` çalıştırın. Sınamalar sahte raporla çalışır. Canlı erişim ve işlem kimliği biçimi ayrıca doğrulanmalıdır.
