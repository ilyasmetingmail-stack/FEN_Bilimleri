// 7. Sınıf Fen Bilimleri Müfredatına Uygun Karma Soru Havuzu
// Tüm sorular MEB 7. Sınıf 1-7 Üniteleri kapsamındadır.
// Son üniteler (Ünite 6: Canlılarda Üreme ve Gelişme, Ünite 7: Elektrik Devreleri) her seviyede %50 yoğunlukla temsil edilmektedir.
// 11-13 Seviye: Müfredat içi derin kavramsal ve düşündürücü sorular (Süresiz).
// 14-15 Seviye: Müfredat içi zorlayıcı ve çelişkili/tricky kavram soruları (Süresiz, Aşırı Zor).

const QUESTION_DATABASE = {
  // SEVİYE 1: Başlangıç (Çok Kolay)
  1: [
    {
      q: "Gök cisimlerini gözlemlemek için kullanılan optik araç hangisidir?",
      options: ["Teleskop", "Mikroskop", "Dinamometre", "Voltmetre"],
      answer: 0
    },
    {
      q: "Hücrenin enerji üretim merkezi olan ve kendi DNA'sına sahip organel hangisidir?",
      options: ["Golgi cisimciği", "Mitokondri", "Ribozom", "Lizozom"],
      answer: 1
    },
    {
      q: "Dünya'daki kütlesi 60 kg olan bir astronotun yerçekimi çok daha az olan Ay yüzeyindeki kütlesi kaç kg'dır?",
      options: ["10 kg", "60 kg", "360 kg", "0 kg"],
      answer: 1
    },
    {
      q: "Sembolü 'Fe' olan element aşağıdakilerden hangisidir?",
      options: ["Flor", "Demir", "Fosfor", "Çinko"],
      answer: 1
    },
    {
      q: "Işığı soğuran koyu renkli yüzeyler hakkında aşağıdakilerden hangisi doğrudur?",
      options: ["Işığı tamamen yansıtırlar", "Isınırlar ve sıcaklıkları artar", "Rengi beyaza döner", "Işığı kırarlar"],
      answer: 1
    },
    {
      q: "Bira mayası ve hidra gibi canlılarda görülen, ana canlıda oluşan çıkıntıdan yeni canlı oluşması şeklindeki üreme türü hangisidir?",
      options: ["Tomurcuklanma ile üreme", "Bölünerek üreme", "Rejenerasyonla üreme", "Vejetatif üreme"],
      answer: 0
    },
    {
      q: "Bir elektrik devresinden geçen elektrik akım şiddetini ölçen ve devreye seri bağlanan araç hangisidir?",
      options: ["Voltmetre", "Ampermetre", "Reosta", "Anahtar"],
      answer: 1
    },
    {
      q: "Kurbağaların yumurtadan çıktıktan sonra ergin hale gelene kadar geçirdiği yapısal değişim sürecine ne ad verilir?",
      options: ["Çimlenme", "Başkalaşım", "Döllenme", "Mutasyon"],
      answer: 1
    },
    {
      q: "Ampullerin yan yana tek bir hat üzerine, biri diğerinin ardına gelecek şekilde bağlanmasına ne ad verilir?",
      options: ["Paralel bağlama", "Karışık bağlama", "Seri bağlama", "Düz bağlama"],
      answer: 2
    },
    {
      q: "Sperm ve yumurta hücrelerinin çekirdeklerinin birleşerek zigot adı verilen ilk hücreyi oluşturması olayına ne ad verilir?",
      options: ["Tozlaşma", "Başkalaşım", "Döllenme", "Çimlenme"],
      answer: 2
    }
  ],

  // SEVİYE 2: Kolay
  2: [
    {
      q: "Ömrünü tamamlamış yapay uyduların, roket parçalarının ve uzay çöplerinin yörüngede oluşturduğu kirliliğe ne ad verilir?",
      options: ["Hava kirliliği", "Uzay kirliliği", "Ses kirliliği", "Toprak kirliliği"],
      answer: 1
    },
    {
      q: "Hücrenin hayatsal faaliyetlerini yöneten ve içinde kalıtsal bilgileri (DNA) barındıran yapı hangisidir?",
      options: ["Sitoplazma", "Kloroplast", "Koful", "Çekirdek"],
      answer: 3
    },
    {
      q: "Cisimlerin ağırlığını ölçmek için kullanılan ve içinde esnek yay bulunduran ölçüm aracı hangisidir?",
      options: ["Eşit kollu terazi", "Termometre", "Barometre", "Dinamometre"],
      answer: 3
    },
    {
      q: "Formülü 'H2O' olan günlük hayatta sıkça tükettiğimiz saf madde aşağıdakilerden hangisidir?",
      options: ["Amonyak", "Karbondioksit", "Tuz", "Su"],
      answer: 3
    },
    {
      q: "Dikiz aynalarında veya kavşaklarda arkadan gelen araçları daha geniş görüş açısıyla görebilmek için hangi ayna kullanılır?",
      options: ["Çukur ayna", "Tümsek ayna", "Düz ayna", "Yakınsak mercek"],
      answer: 1
    },
    {
      q: "Dişi üreme sisteminde yumurta hücresinin üretildiği yer aşağıdakilerden hangisidir?",
      options: ["Yumurta kanalı", "Yumurtalık", "Döl yatağı", "Vajina"],
      answer: 1
    },
    {
      q: "Bir elektrik devresinde iki nokta arasındaki gerilimi (potansiyel farkı) ölçen ve devreye paralel bağlanan cihaz hangisidir?",
      options: ["Ampermetre", "Voltmetre", "Direnç", "Üreteç"],
      answer: 1
    },
    {
      q: "Tohumun çimlenebilmesi için ortamda aşağıdakilerden hangisinin bulunması zorunlu değildir?",
      options: ["Su (Nem)", "Oksijen (Hava)", "Işık", "Uygun sıcaklık"],
      answer: 2
    },
    {
      q: "Seri bağlı iki özdeş ampulün bulunduğu bir devrede ampullerden biri patlarsa diğer ampulün durumu ne olur?",
      options: ["Aynı parlaklıkta yanar", "Daha sönük yanar", "Daha parlak yanar", "Söner"],
      answer: 3
    },
    {
      q: "Çiçekli bitkilerde polenlerin (erkek üreme hücrelerinin) üretildiği çiçek kısmı hangisidir?",
      options: ["Taç yaprak", "Sapçık", "Tepecik", "Başçık"],
      answer: 3
    }
  ],

  // SEVİYE 3: Kolay - Orta
  3: [
    {
      q: "Günübirlik Sistemimizin de içinde yer aldığı sarmal biçimli devasa galaksi (gök ada) hangisidir?",
      options: ["Samanyolu Galaksisi", "Andromeda Galaksisi", "Magellan Bulutu", "Sombrero Galaksisi"],
      answer: 0
    },
    {
      q: "Bitki hücrelerinde bulunup hayvan hücrelerinde bulunmayan, fotosentez ile besin ve oksijen üreten organel hangisidir?",
      options: ["Sentrozom", "Lizozom", "Kloroplast", "Ribozom"],
      answer: 2
    },
    {
      q: "Fiziksel anlamda iş yapılabilmesi için uygulanan kuvvet ile hareket yönü arasındaki ilişki nasıl olmalıdır?",
      options: ["Kuvvet ve hareket doğrultusu dik olmalıdır", "Cismin sadece hareket etmesi yeterlidir", "Kuvvet uygulanmalı ve cisim uygulanan kuvvet doğrultusunda yol almalıdır", "Sadece yerçekimi kuvveti iş yapar"],
      answer: 2
    },
    {
      q: "Çözünen taneciklerinin çözücü içinde gözle görülemeyecek şekilde dağılmasıyla oluşan homojen karışımlara ne denir?",
      options: ["Çözelti", "Element", "Bileşik", "Heterojen karışım"],
      answer: 0
    },
    {
      q: "Makyaj aynası olarak kullanılan ve cisimlerin görüntüsünü düz ve daha büyük gösterebilen küresel ayna türü hangisidir?",
      options: ["Düz ayna", "Çukur ayna", "Tümsek ayna", "Iraksak mercek"],
      answer: 1
    },
    {
      q: "Denizyıldızının kopan bir kolunun kendini yenileyerek yeni bir canlı oluşturması hangi üreme şeklidir?",
      options: ["Bölünerek üreme", "Rejenerasyonla üreme", "Vejetatif üreme", "Tomurcuklanarak üreme"],
      answer: 1
    },
    {
      q: "Bir elektrik devresinde pillerin seri ve düz bağlanması ampulün parlaklığını nasıl etkiler?",
      options: ["Parlaklığı azaltır", "Parlaklığı artırır", "Parlaklığı etkilemez", "Ampulü hemen patlatır"],
      answer: 1
    },
    {
      q: "Aşağıda verilen canlı gruplarının hangisinde yavruların yumurtadan çıkmasından sonra yavru bakımı görülür?",
      options: ["Kuşlar", "Balıklar", "Sürüngenler", "Kurbağalar"],
      answer: 0
    },
    {
      q: "Paralel bağlı özdeş ampullerden oluşan bir devrede ampullerden birinin duyundan sökülmesi diğerlerinin parlaklığını nasıl etkiler?",
      options: ["Diğerleri söner", "Diğerlerinin parlaklığı azalır", "Diğerlerinin parlaklığı değişmez", "Diğerlerinin parlaklığı artar"],
      answer: 2
    },
    {
      q: "Erkek organın başçığında üretilen polenlerin rüzgar veya böceklerle dişi organın tepeciğine taşınmasına ne denir?",
      options: ["Döllenme", "Tozlaşma", "Çimlenme", "Başkalaşım"],
      answer: 1
    }
  ],

  // SEVİYE 4: Orta
  4: [
    {
      q: "Türkiye'nin aktif haberleşme uyduları arasında yer alan en güncel uydulardan biri hangisidir?",
      options: ["Rasat", "Göktürk-2", "Türksat 5A", "Bilsat"],
      answer: 2
    },
    {
      q: "Mitoz bölünme sırasında eşlenen DNA'nın yoğunlaşarak oluşturduğu belirgin kalıtsal yapılara ne ad verilir?",
      options: ["Çekirdekçik", "Koful", "Kromozom", "Sentriyol"],
      answer: 2
    },
    {
      q: "Kütle ve ağırlık kavramları hakkında verilen bilgilerden hangisi doğrudur?",
      options: ["Kütle konuma göre değişir", "Ağırlık dinamometre ile ölçülür ve konuma göre değişebilir; kütle eşit kollu teraziyle ölçülür ve sabittir", "Her ikisinin de birimi Newton'dur", "Kütle yerçekimine bağlıdır"],
      answer: 1
    },
    {
      q: "Demir tozu ve kükürt tozu karışımını fiziksel yöntemle ayırmak için en uygun yöntem hangisidir?",
      options: ["Süzme", "Yoğunluk farkı", "Mıknatıslama", "Damıtma"],
      answer: 2
    },
    {
      q: "Beyaz ışığın prizmadan geçerken renklerine ayrılması olayının temel nedeni nedir?",
      options: ["Farklı renklerin soğurulması", "Farklı renkteki ışınların prizmada farklı açılarla kırılması", "Işığın prizmada yansıması", "Mor ışığın hiç kırılmaması"],
      answer: 1
    },
    {
      q: "İnsanda döllenmiş yumurta hücresinin (zigot) yerleşip doğuma kadar büyümesini ve gelişimini sürdürdüğü organ hangisidir?",
      options: ["Yumurta kanalı", "Döl yatağı (Rahim)", "Yumurtalık", "Vajina"],
      answer: 1
    },
    {
      q: "Elektrik devresinde elektrik akımının geçişine karşı gösterilen zorluğa ne ad verilir ve birimi nedir?",
      options: ["Direnç - Ohm", "Akım - Amper", "Gerilim - Volt", "İş - Joule"],
      answer: 0
    },
    {
      q: "Hayvan hücresinde bulunan kofulların özellikleri bitki hücresindekilere göre nasıldır?",
      options: ["Büyük ve az sayıdadır", "Küçük ve çok sayıdadır", "Hücre çeperi ile birleşiktir", "Hayvan hücresinde koful bulunmaz"],
      answer: 1
    },
    {
      q: "Ampermetrenin iç direnci ve devreye bağlanma şekli hakkında hangisi doğrudur?",
      options: ["Çok büyüktür ve paralel bağlanır", "Çok küçüktür ve paralel bağlanır", "Çok büyüktür ve seri bağlanır", "Çok küçüktür ve seri bağlanır"],
      answer: 3
    },
    {
      q: "Menekşe veya çilek gibi bitkilerden koparılan bir dalın suda köklendirilerek ekilmesiyle yeni bitki elde edilmesi hangi üreme türüdür?",
      options: ["Bölünme", "Tomurcuklanma", "Vejetatif üreme", "Rejenerasyonla üreme"],
      answer: 2
    }
  ],

  // SEVİYE 5: Orta
  5: [
    {
      q: "Güneş'ten çok daha büyük kütleli yıldızların ömürlerinin sonunda geçirdiği patlama sonrası oluşan ve ışığı bile yutan kozmik yapı hangisidir?",
      options: ["Kuyruklu Yıldız", "Kızıl Dev", "Karadelik", "Beyaz Cüce"],
      answer: 2
    },
    {
      q: "Mayoz bölünme sonucunda oluşan sperm veya yumurta hücresinin kromozom sayısı ata hücreye göre nasıl değişir?",
      options: ["Yarıya iner (2n'den n'e)", "İki katına çıkar", "Sabit kalır (2n olarak)", "Rastgele değişir"],
      answer: 0
    },
    {
      q: "Sırt çantası taşıyan bir öğrenci yatay yolda sabit hızla yürümektedir. Öğrencinin yerçekimine karşı yaptığı iş hakkında hangisi söylenebilir?",
      options: ["Çok iş yapmıştır", "Yerçekimi kuvvetine dik doğrultuda gittiği için yerçekimine karşı iş yapmamıştır", "Yol aldığı için iş yapmıştır", "Çanta ağır olduğu için iş yapmıştır"],
      answer: 1
    },
    {
      q: "Azot ve hidrojen atomlarının birleşmesiyle oluşan 'NH3' formülündeki bileşiğin yaygın adı hangisidir?",
      options: ["Karbondioksit", "Amonyak", "Metan", "Tuz asidi"],
      answer: 1
    },
    {
      q: "Çukur ayna önündeki bir cismin aynada oluşan görüntüsü hakkında aşağıdakilerden hangisi kesinlikle yanlıştır?",
      options: ["Düz ve cisimden büyük olabilir", "Ters ve cisimden küçük olabilir", "Düz ve cisimden küçük olabilir", "Ters ve cisimden büyük olabilir"],
      answer: 2
    },
    {
      q: "Erkek üreme sisteminde erkek üreme hücresi olan spermlerin üretildiği temel yapı hangisidir?",
      options: ["Testis", "Sperm kanalı", "Salgı bezleri", "Penis"],
      answer: 0
    },
    {
      q: "Seri bağlı ampullerden oluşan bir devreye özdeş bir ampul daha seri eklenirse pilin devreyi çalıştırma ömrü nasıl değişir?",
      options: ["Kısalır", "Uzar (Direnç arttığı ve akım azaldığı için pil daha az akım verir)", "Değişmez", "Önce kısalır sonra uzar"],
      answer: 1
    },
    {
      q: "Mitoz bölünmeye dayanan eşeysiz üreme şekillerinde yavruların kalıtsal yapısı hakkında hangisi söylenebilir?",
      options: ["Ata canlı ile birebir aynı kalıtsal yapıdadır", "Ata canlıdan tamamen farklıdır", "Mayoz bölünmedeki gibi çeşitlilik gösterir", "Çevre koşullarına göre mutasyona uğrar"],
      answer: 0
    },
    {
      q: "Voltmetrenin iç direnci ve elektrik devresine bağlanma biçimi hakkında verilenlerden hangisi doğrudur?",
      options: ["İç direnci çok küçük olduğundan seri bağlanır", "İç direnci çok büyük olduğundan paralel bağlanır", "İç direnci çok küçük olduğundan paralel bağlanır", "İç direnci çok büyük olduğundan seri bağlanır"],
      answer: 1
    },
    {
      q: "Tohumun çimlenebilmesi için gerekli olan sıcaklık, oksijen ve su üçlüsünün akılda kalıcı kısaltması hangisidir?",
      options: ["Sıcaklık, Oksijen, Su (SOS)", "Su, Işık, Toprak (SIT)", "Oksijen, Karbondioksit, Sıcaklık", "Işık, Su, Karbondioksit"],
      answer: 0
    }
  ],

  // SEVİYE 6: Orta - Zor
  6: [
    {
      q: "Evrende yıldızların ve diğer gök cisimlerinin içinde doğup büyüdüğü, gaz ve toz bulutlarından oluşan devasa yapılara ne denir?",
      options: ["Karadelik", "Galaksi", "Bulutsu (Nebula)", "Kuyruklu Yıldız"],
      answer: 2
    },
    {
      q: "Mayoz bölünmede kalıtsal çeşitliliğin (biyoçeşitliliğin) oluşmasını sağlayan, homolog kromozomlar arası gen alışverişi olayı hangisidir?",
      options: ["Çekirdek bölünmesi", "DNA eşlenmesi", "Parça değişimi (Crossing-over)", "Sitoplazma bölünmesi"],
      answer: 2
    },
    {
      q: "Hareket halindeki bir kamyonun sürati sabit tutulup kasasına yük yüklenerek kütlesi 2 katına çıkarılırsa kinetik enerjisi nasıl değişir?",
      options: ["4 katına çıkar", "Yarıya iner", "Değişmez", "2 katına çıkar"],
      answer: 3
    },
    {
      q: "Bir katının sıvı içerisindeki çözünme hızını artırmak amacıyla yapılan işlemlerden hangisi çözünen katının temas yüzeyini artırır?",
      options: ["Sıcaklığı artırmak", "Katıyı toz haline getirmek", "Karışımı karıştırmak", "Çözücü miktarını artırmak"],
      answer: 1
    },
    {
      q: "Işık ışını havadan (az yoğun) suya (çok yoğun) geçerken hızı ve doğrultusu nasıl değişir?",
      options: ["Normale yaklaşarak kırılır, hızı azalır", "Normalden uzaklaşarak kırılır, hızı artar", "Kırılmadan geçer, hızı değişmez", "Yüzeye çarparak tam yansımaya uğrar"],
      answer: 0
    },
    {
      q: "Kuşlar ve memeliler sınıfındaki canlıların üreme özellikleri karşılaştırıldığında hangisinin ortak olduğu gözlenir?",
      options: ["Doğurarak çoğalma", "Yavrularını sütle besleme", "İç döllenme yapmaları", "Yumurtayla çoğalma"],
      answer: 2
    },
    {
      q: "Ohm Kanununa göre, devredeki gerilim (V) sabit tutulurken devrenin direnci yarıya indirilirse devreden geçen akım şiddeti nasıl değişir?",
      options: ["Yarıya iner", "2 katına çıkar", "4 katına çıkar", "Değişmez"],
      answer: 1
    },
    {
      q: "Aşağıdaki omurgalı canlılardan hangisi yumurta ile çoğalmasına rağmen kuluçkaya yatar ve yavru bakımı davranışları gösterir?",
      options: ["Kurbağa", "Güvercin", "Yılan", "Alabalık"],
      answer: 1
    },
    {
      q: "Bir elektrik devresinde ampermetre yanlışlıkla ampule paralel bağlanırsa devrede ne gibi bir durum yaşanır?",
      options: ["Ampul daha parlak yanar", "Ampermetrenin iç direnci çok küçük olduğundan akım ampermetreden geçer, ampul kısa devre olur ve söner", "Pil hemen patlar", "Ampermetre bozulur ve devreden hiç akım geçmez"],
      answer: 1
    },
    {
      q: "Aşağıda verilen bitki türlerinden hangisi tohumsuz (çiçeksiz) bir bitki olup üremesini tohumla gerçekleştiremez?",
      options: ["Gül", "Papatya", "Eğrelti otu", "Çam ağacı"],
      answer: 2
    }
  ],

  // SEVİYE 7: Orta - Zor
  7: [
    {
      q: "Teleskopların yer yüzünde kurulacağı rasathaneler (gözlemevleri) için en uygun coğrafi bölge özellikleri hangisinde doğru verilmiştir?",
      options: ["Yağışlı ve nemli ormanlık alanlar", "Bulutsuz gece sayısı fazla, ışık kirliliği az ve nem oranı düşük yüksek yerler", "Şehir merkezine yakın düz ovalar", "Deniz kıyısındaki nemli liman bölgeleri"],
      answer: 1
    },
    {
      q: "Sağlıklı bir insanda vücut hücresi olan karaciğer hücresi ile üreme ana hücresi olan yumurta ana hücresinin kromozom sayıları sırasıyla kaçtır?",
      options: ["46 ve 46", "46 ve 23", "23 ve 23", "46 ve 92"],
      answer: 0
    },
    {
      q: "Dinamometrelerin içinde bulunan yayın uzama miktarı ile yaya uygulanan yerçekimi kuvveti (ağırlık) arasındaki ilişki nasıldır?",
      options: ["Ters orantılıdır", "Aralarında bir ilişki yoktur", "Kuvvet arttıkça uzama miktarı azalır", "Doğru orantılıdır"],
      answer: 3
    },
    {
      q: "Talaş, tuz ve su içeren bir karışımı bileşenlerine ayırmak için hangi fiziksel işlemler sırasıyla uygulanmalıdır?",
      options: ["Süzme ve Yoğunluk farkı", "Süzme (talaş için) ve Buharlaştırma (tuz için)", "Eleme ve Damıtma", "Mıknatıslama ve Damıtma"],
      answer: 1
    },
    {
      q: "Mavi renkli bir kitaba karanlık bir odada sadece kırmızı ışık yansıtılarak bakılırsa kitap hangi renkte görünür?",
      options: ["Mavi", "Kırmızı", "Siyah", "Sarı"],
      answer: 2
    },
    {
      q: "Çimlenmekte olan tohumların ilk yeşil yaprakları çıkana kadar fotosentez yapamamalarının nedeni nedir?",
      options: ["Tohum kabuğunun ışığı geçirmemesi", "Yapraklarının henüz gelişmemiş olması ve kloroplast içermemesi", "Solunum yapamamaları", "Topraktan su alamamaları"],
      answer: 1
    },
    {
      q: "Seri bağlı özdeş üç ampulün bulunduğu bir devrede pilden çıkan akım 6 Amper ise en sondaki ampulün üzerinden geçen akım kaç Amperdir?",
      options: ["2 Amper", "6 Amper", "18 Amper", "0 Amper"],
      answer: 1
    },
    {
      q: "Dişi üreme sisteminde yumurta hücresi ile sperm hücresinin çekirdeklerinin birleştiği (döllenmenin gerçekleştiği) yer neresidir?",
      options: ["Yumurtalık", "Döl yatağı (Rahim)", "Yumurta kanalı", "Vajina"],
      answer: 2
    },
    {
      q: "Paralel bağlı iki özdeş ampulün bulunduğu bir devreye paralel özdeş bir ampul daha eklenirse pilin devreyi çalıştırma ömrü nasıl değişir?",
      options: ["Uzar", "Değişmez", "Kısalır (Ana kol akımı artacağı için pil daha hızlı tükenir)", "Pil hemen patlar"],
      answer: 2
    },
    {
      q: "Aşağıdakilerden hangisi rejenerasyonla (yenilenmeyle) üremeye bir örnektir?",
      options: ["Kertenkelenin kopan kuyruğunun yerine yeni kuyruk çıkması", "Planaryanın kopan parçalarından yeni planaryalar oluşması (canlı sayısı artışı)", "Kırılan kemiğin zamanla iyileşmesi", "Bira mayasının tomurcuklanması"],
      answer: 1
    }
  ],

  // SEVİYE 8: Zor
  8: [
    {
      q: "Yıldızların yüzey sıcaklıklarına göre yaydıkları ışık renkleri (mavi, sarı, kırmızı) arasındaki ilişki hangisinde doğru verilmiştir?",
      options: ["En sıcaklar mavi, orta sıcaklar sarı, soğuklar kırmızı", "En sıcaklar kırmızı, orta sıcaklar sarı, soğuklar mavi", "Hepsinin sıcaklığı aynıdır, rengi büyüklüğüne bağlıdır", "Sıcaklıkla rengin bir ilişkisi yoktur"],
      answer: 0
    },
    {
      q: "Sağlıklı bir insanda mayoz bölünme geçiren sperm ana hücresinde Mayoz I aşaması tamamlandığında oluşan hücrelerin kromozom sayısı kaçtır?",
      options: ["46", "23", "92", "12"],
      answer: 1
    },
    {
      q: "Belli bir yükseklikte duran bir cismin sahip olduğu çekim potansiyel enerjisi aşağıdakilerden hangisine bağlı değildir?",
      options: ["Cismin yerden yüksekliğine", "Cismin ağırlığına", "Cismin kütlesine", "Cismin süratine"],
      answer: 3
    },
    {
      q: "Tuz ve su karıştırılarak hazırlanan homojen bir tuzlu su çözeltisi hakkında hangisi yanlıştır?",
      options: ["Tuz suyun içinde kimyasal olarak değişerek yeni bir saf madde oluşturmuştur", "Tuz ve su kendi fiziksel özelliklerini kaybetmemiştir", "Tuzlu su fiziksel bir yöntem olan buharlaştırma ile bileşenlerine ayrılabilir", "Karışımın belli bir formülü yoktur"],
      answer: 0
    },
    {
      q: "Tümsek aynanın önüne yerleştirilen bir cismin aynada oluşan görüntüsünün özellikleri ve boyu nasıldır?",
      options: ["Ters ve büyüktür", "Düz ve cisimden küçüktür", "Düz ve cisimden büyüktür", "Ters ve cisimden küçüktür"],
      answer: 1
    },
    {
      q: "Kurbağa larvalarının yumurtadan çıktıktan sonra balıklar gibi solungaç solunumu yaparken büyüdükçe akciğer solunumu yapmaya başlaması hangi sürecin sonucudur?",
      options: ["Başkalaşım (Metamorfoz)", "Mutasyon", "Rejenerasyonla üreme", "Vejetatif gelişme"],
      answer: 0
    },
    {
      q: "Bir ampulün uçları arasındaki gerilim 12 Volt, üzerinden geçen akım ise 3 Amper olarak ölçülmüştür. Bu ampulün direnci kaç Ohm'dur?",
      options: ["36 Ohm", "4 Ohm", "3 Ohm", "0.25 Ohm"],
      answer: 1
    },
    {
      q: "Memeli canlıların çoğalma, büyüme ve gelişme özellikleri hakkında verilen bilgilerden hangisi yanlıştır?",
      options: ["İç döllenme yaparlar", "Yavrularını doğururlar ve sütle beslerler (yavru bakımı vardır)", "Yumurtayla çoğalırlar ve kuluçkaya yatarlar", "Vücutlarında yavrunun geliştiği döl yatağı bulunur"],
      answer: 2
    },
    {
      q: "Elektrik devresinde voltmetre, ampule paralel bağlanması gerekirken hatalı olarak seri bağlanırsa ne olur?",
      options: ["Ampul patlar", "Ampul normal parlaklıkta yanar", "Voltmetrenin iç direnci çok büyük olduğundan akım geçmesini engeller ve ampul yanmaz", "Pilin gerilimi sıfıra iner"],
      answer: 2
    },
    {
      q: "Çiçekli bitkilerde tozlaşmanın ardından erkek üreme hücresi ile dişi üreme hücresinin birleştiği (döllenmenin bittiği) yer neresidir?",
      options: ["Tepecik", "Başçık", "Yumurtalık", "Taç yaprak"],
      answer: 2
    }
  ],

  // SEVİYE 9: Zor
  9: [
    {
      q: "Uzay araştırmalarında kullanılan aynalı teleskopların mercekli teleskoplara göre daha büyük yapılabilmesi ve uzayın derinliklerini daha net göstermesinin nedeni hangisidir?",
      options: ["Aynaların ışığı kırması", "Aynaların arkadan desteklenerek çok daha büyük boyutlarda kusursuz üretilebilmesi", "Merceklerin daha pahalı hammaddelerden yapılması", "Aynalı teleskopların merceklilerden daha hafif olması"],
      answer: 1
    },
    {
      q: "Mitoz bölünme ile mayoz bölünme arasındaki farklarla ilgili verilen bilgilerden hangisi yanlıştır?",
      options: ["Mitoz vücut hücrelerinde, mayoz üreme ana hücrelerinde görülür", "Mitozda parça değişimi olmaz, mayozda çeşitliliği sağlayan parça değişimi gerçekleşir", "Mitozda kromozom sayısı yarıya iner, mayozda kromozom sayısı sabit kalır", "Mitoz sonucunda 2, mayoz sonucunda ise 4 hücre oluşur"],
      answer: 2
    },
    {
      q: "Sürtünmeli bir masada kaymakta olan bir kutunun kinetik enerjisi zamanla azalmaktadır. Bu olaydaki enerji dönüşümü nasıldır?",
      options: ["Kinetik enerji artarak çekim potansiyel enerjisine dönüşür", "Kinetik enerji azalarak sürtünme nedeniyle ısı enerjisine dönüşür", "Toplam mekanik enerji artar", "Potansiyel enerji kinetik enerjiye dönüşür"],
      answer: 1
    },
    {
      q: "Zeytinyağı ve su heterojen karışımını bileşenlerin yoğunluk farkından yararlanarak ayırmaya yarayan laboratuvar aracı hangisidir?",
      options: ["Süzgeç kağıdı", "Damıtma balonu", "Ayırma hunisi", "Eleme kabı"],
      answer: 2
    },
    {
      q: "Bir ışık ışınının çok yoğun ortamdan az yoğun ortama geçerken karşı ortama geçemeyip tam yansımaya uğraması için gelme açısına ne denir?",
      options: ["Yansıma açısı", "Kırılma açısı", "Sınır açısı", "Dik açı"],
      answer: 2
    },
    {
      q: "Tohumun çimlenme sürecinde toplam yaş ağırlığı ve kuru ağırlığı (besin miktarı) nasıl değişir?",
      options: ["Su emdiği için toplam ağırlığı artar, fotosentez yapamadığı için besin deposunu harcadığından kuru ağırlığı azalır", "Kuru ağırlığı artar, toplam ağırlığı azalır", "İki ağırlık da sürekli azalır", "İki ağırlık da sürekli artar"],
      answer: 0
    },
    {
      q: "Paralel bağlı özdeş kollardan oluşan bir devrede, kollardan birinin ampul direnci iki katına çıkarılırsa o koldan geçen akım şiddeti nasıl değişir?",
      options: ["Artar", "Azalır (yarıya iner)", "Değişmez", "Sıfır olur"],
      answer: 1
    },
    {
      q: "Çiçekli bitkilerde tozlaşmadan başlayarak tohuma kadar geçen süreçte olayların doğru sırası hangisinde verilmiştir?",
      options: ["Tozlaşma -> Döllenme -> Zigot -> Embriyo -> Tohum", "Döllenme -> Tozlaşma -> Zigot -> Tohum", "Tohum -> Döllenme -> Tozlaşma -> Embriyo", "Tozlaşma -> Embriyo -> Döllenme -> Zigot"],
      answer: 0
    },
    {
      q: "Seri bağlı özdeş iki ampulün bulunduğu bir elektrik devresinde bu ampuller sökülüp pile paralel bağlanırsalar ampul parlaklıkları nasıl değişir?",
      options: ["Azalır", "Değişmez", "Sönerler", "Artar (ampul başına düşen gerilim ve geçen akım artacağı için)"],
      answer: 3
    },
    {
      q: "Erkek üreme sisteminde spermlerin hareketini kolaylaştıran ve penise ulaşmasını sağlayan kaygan sıvıyı üreten yapı hangisidir?",
      options: ["Testis", "Sperm kanalı", "Salgı bezleri", "Penis"],
      answer: 2
    }
  ],

  // SEVİYE 10: Zor
  10: [
    {
      q: "Gökbilimci Edwin Hubble'ın galaksilerden gelen ışığın kırmızıya kaymasını gözlemleyerek ulaştığı ve evrenin başlangıcı teorilerine temel oluşturan bulgu nedir?",
      options: ["Galaksilerin çarpışarak yok olduğu", "Evrenin sürekli genişlemekte olduğu", "Yıldızların sıcaklığının giderek arttığı", "Samanyolu'nun tek galaksi olduğu"],
      answer: 1
    },
    {
      q: "Mayoz bölünme sırasında homolog kromozomların şansa bağlı olarak rastgele zıt kutuplara çekilmesi hangi evrede gerçekleşir ve canlıya ne sağlar?",
      options: ["Mitoz bölünmede çeşitlilik sağlar", "Mayoz I evresinde gerçekleşir ve yavru hücrelerde kalıtsal çeşitlilik (biyoçeşitlilik) sağlar", "Mayoz II'de gerçekleşir ve kromozom sayısını sabit tutar", "Sitoplazma bölünmesini hızlandırır"],
      answer: 1
    },
    {
      q: "Bir hidroelektrik santralinin (baraj) arkasındaki durgun göl suyunun sahip olduğu temel enerji türü hangisidir?",
      options: ["Kinetik enerji", "Çekim potansiyel enerjisi", "Esneklik potansiyel enerjisi", "Isı enerjisi"],
      answer: 1
    },
    {
      q: "Alkol ve su gibi sıvı-sıvı homojen karışımları bileşenlerin kaynama noktası farkından yararlanarak ayırmaya yarayan en uygun laboratuvar yöntemi hangisidir?",
      options: ["Basit süzme", "Yoğunluk farkı ile ayırma", "Mıknatıslama", "Ayrımsal damıtma"],
      answer: 3
    },
    {
      q: "Paralel gönderilen ışık ışınlarını kırarak tek bir odak noktasında (F) toplayabilen ve büyüteç görevi gören mercek türü hangisidir?",
      options: ["Iraksak (Kalın kenarlı) mercek", "Tümsek ayna", "Düzlem ayna", "Yakınsak (İnce kenarlı) mercek"],
      answer: 3
    },
    {
      q: "Çimlenmekte olan tohumların bulunduğu kapalı kaba karbondioksit (CO2) gazını tutan (emici) bir madde konulursa çimlenme süreci nasıl etkilenir?",
      options: ["Fotosentez yapamayacağı için çimlenme hemen durur", "Etkilenmez, çünkü çimlenme için karbondioksit gerekmez, oksijenli solunum yapılır", "Çimlenme hızı iki katına çıkar", "Tohum hemen çürür"],
      answer: 1
    },
    {
      q: "Üç özdeş ampulün paralel bağlı olduğu bir devrede pilden çıkan ana kol akımı 12 Amperdir. Bu paralel koldaki ampullerden biri patlarsa pilden çıkan yeni ana kol akımı kaç Amper olur?",
      options: ["12 Amper kalır", "4 Amper olur", "8 Amper olur", "0 Amper olur"],
      answer: 2
    },
    {
      q: "Aşağıdaki omurgalı canlı gruplarından hangisinde yumurtayla çoğalma görülmesine rağmen yavruları koruma ve yavru bakımı davranışı kesinlikle bulunmaz?",
      options: ["Kuşlar", "Sürüngenler", "Memeliler", "Hiçbirinde"],
      answer: 1
    },
    {
      q: "Ohm Kanununa göre gerilimi 2 katına çıkarılan bir iletkenin direnci nasıl değişir?",
      options: ["2 katına çıkar", "Yarıya iner", "Değişmez (direnç iletkenin fiziksel özelliklerine bağlıdır, gerilim arttıkça akım da artar, oran sabittir)", "4 katına çıkar"],
      answer: 2
    },
    {
      q: "İnsanda üreme, büyüme ve gelişme sürecinde gerçekleşen hücre bölünmeleri hakkında hangisi doğrudur?",
      options: ["Eşey hücrelerinin oluşumu mitozla, zigottan bebeğe gelişim mayozla gerçekleşir", "Üreme hücrelerinin oluşumu mayozla, zigottan bebeğe gelişim mitozla gerçekleşir", "Bebeğin büyümesi mayozla gerçekleşir", "Kromozom sayısı bölünmeler boyunca sürekli artar"],
      answer: 1
    }
  ],

  // SEVİYE 11: İleri Düzey (Zor - Süresiz)
  11: [
    {
      q: "Türkiye'nin uzayda görev yapan aktif yer gözlem (görüntüleme) uyduları hangi seçenekte tam olarak verilmiştir?",
      options: ["Türksat 4A, 4B ve 5A", "Bilsat ve Rasat", "Göktürk-1, Göktürk-2 ve İMECE", "Rasat ve Göktürk-1"],
      answer: 2
    },
    {
      q: "Sağlıklı bir insan vücut hücresi (2n=46) art arda 4 kez mitoz bölünme geçirdiğinde oluşan hücre sayısı ve oluşan hücrelerin kromozom yapısı nasıldır?",
      options: ["8 hücre oluşur, kromozom sayısı yarıya iner", "16 hücre oluşur, kromozom yapısı ve sayısı ata hücre ile tamamen aynı kalır", "16 hücre oluşur, kromozom sayısı iki katına çıkar", "4 hücre oluşur, kalıtsal çeşitlilik oluşur"],
      answer: 1
    },
    {
      q: "Bir cismin kütlesi eşit kollu terazi ile Dünya'nın North Kutup noktasında ve Ekvator çizgisi üzerinde ölçülüyor. Ölçüm sonuçları hakkında hangisi söylenebilir?",
      options: ["Kutuplarda yerçekimi fazla olduğundan kütle daha büyüktür", "Ekvatorda yerçekimi az olduğundan kütle daha küçüktür", "Kütle madde miktarıdır ve konuma göre değişmez, her iki yerde de ölçüm aynı kalır", "Deniz seviyesine göre kütle değişir"],
      answer: 2
    },
    {
      q: "Sıcak çay dolu bardağa atılan toz şekerin, soğuk çay dolu bardağa göre daha hızlı çözünmesinin nedenini tanecik düzeyinde açıklayan ifade hangisidir?",
      options: ["Sıcaklık şeker taneciklerinin kinetik enerjisini artırarak su tanecikleriyle temasını ve yayılmasını hızlandırır", "Sıcaklık şekeri kimyasal olarak eritir", "Sıcaklık suyun miktarını artırır", "Sıcaklık şeker taneciklerini büyüterek suda dağıtır"],
      answer: 0
    },
    {
      q: "Bir ışık ışınının çok yoğun ortamdan az yoğun ortama geçerken karşı ortama geçemeyip tam yansımaya uğraması için gelme açısı ile sınır açısı arasındaki ilişki nasıl olmalıdır?",
      options: ["Gelme açısı sınır açısından küçük olmalıdır", "Gelme açısı sınır açısına eşit olmalıdır", "Gelme açısı sınır açısından büyük olmalıdır", "Işık ışını dik (90 derece) gelmelidir"],
      answer: 2
    },
    {
      q: "Kertenkelenin kopan kuyruğunun yerine yeni kuyruk yapması ile denizyıldızının kopan kolundan yeni bir denizyıldızı oluşması süreçleri hakkında hangisi doğrudur?",
      options: ["Kertenkeledeki olay üremedir, denizyıldızındaki sadece onarımdır", "Her ikisi de sadece organ düzeyinde yenilenmedir (hücre onarımıdır)", "Kertenkeledeki olay organ düzeyinde yenilenmedir (üreme değildir), denizyıldızındaki ise rejenerasyonla üremedir", "Her iki olay da eşeyli çoğalmadır"],
      answer: 2
    },
    {
      q: "Özdeş ampullerden oluşan seri bağlı devrede pil gerilimi sabitken ampul sayısı artırılırsa devrenin akımı ve ampullerin parlaklığı nasıl değişir?",
      options: ["Toplam direnç arttığı için akım azalır ve ampullerin parlaklığı azalır", "Akım artar ve parlaklık artar", "Akım azalır ama parlaklıklar değişmez", "Akım değişmez, parlaklık azalır"],
      answer: 0
    },
    {
      q: "Çiçekli bitkilerde döllenmeden sonra zigotun bölünmesiyle oluşan embriyonun etrafını saran sert koruyucu kabuk ve besin deposundan oluşan yapı hangisidir?",
      options: ["Meyve", "Polen tüpü", "Embriyo", "Tohum"],
      answer: 3
    },
    {
      q: "Bir elektrik devresinde ampermetrenin ampule paralel bağlanması durumunda ampulün sönmesinin (kısa devre olmasının) temel nedeni nedir?",
      options: ["Ampermetrenin iç direnci çok büyük olduğundan akım geçemez", "Ampermetrenin iç direnci sıfıra yakın (çok küçük) olduğundan akım dirençsiz yolu (ampermetreyi) tercih eder ve ampul üzerinden akım geçmez", "Pildeki gerilimin sıfırlanması", "Voltmetrenin kısa devre yapması"],
      answer: 1
    },
    {
      q: "Aşağıda verilen eşeysiz üreme olaylarının hangisinde, ata canlının vücudunda belirgin bir çıkıntı veya tomurcuk oluşumu gözlenmez?",
      options: ["Hidranın tomurcuklanmasında", "Bira mayasının çoğalmasında", "Mercanın üremesinde", "Planaryanın bölünerek çoğalmasında"],
      answer: 3
    }
  ],

  // SEVİYE 12: İleri Düzey (Zor - Süresiz)
  12: [
    {
      q: "Güneş'ten çok daha büyük kütleli yıldızların ömürlerinin sonunda geçirdiği devasa patlamaya ne ad verilir ve bu patlamadan geriye hangi kozmik yapı kalabilir?",
      options: ["Bulutsu patlaması - Beyaz cüce", "Süpernova patlaması - Nötron yıldızı veya Karadelik", "Meteor düşmesi - Krater", "Karadelik çökmesi - Galaksi"],
      answer: 1
    },
    {
      q: "Mayoz bölünme sırasında gerçekleşen parça değişimi (crossing-over) ile homolog kromozomların rastgele kutuplara çekilmesi olaylarının canlılar için en önemli ortak sonucu nedir?",
      options: ["Kromozom sayısının yavru hücrelerde yarıya inmesini sağlamak", "Bölünme hızını artırarak hücre sayısını çoğaltmak", "Aynı tür içinde kalıtsal çeşitliliği (biyoçeşitliliği) sağlamak", "Kardeş kromatitleri bir arada tutmak"],
      answer: 2
    },
    {
      q: "Sürtünmesiz bir ortamda yukarı fırlatılan bir taşın yukarı çıkarken sahip olduğu potansiyel enerji, kinetik enerji ve toplam mekanik enerji değişimleri hangisinde doğru verilmiştir?",
      options: ["Potansiyel enerji artar, kinetik enerji azalır, toplam mekanik enerji değişmez", "Kinetik enerji artar, potansiyel enerji azalır, toplam mekanik enerji değişmez", "Her iki enerji türü de artar, toplam mekanik enerji artar", "Potansiyel enerji artar, kinetik enerji azalır, toplam mekanik enerji azalır"],
      answer: 0
    },
    {
      q: "Bir öğrenci çözünme hızını etkileyen faktörleri incelemek için eşit miktarda ve sıcaklıkta su bulunan iki bardağa sırasıyla aynı kütlede pudra şekeri ve küp şeker atıp karıştırıyor. Bu deneydeki bağımsız değişken hangisidir?",
      options: ["Suyun sıcaklığı", "Şekerin kütlesi", "Temas yüzeyi / Tanecik boyutu", "Çözünme hızı"],
      answer: 2
    },
    {
      q: "Havadan (az yoğun) suya (çok yoğun) bakan bir insan suyun içindeki balığı olduğundan daha yakın görür. Sudaki balık havaya baktığında havada uçan kuşu nasıl görür?",
      options: ["Olduğundan daha yakın görür", "Olduğundan daha uzak ve daha yüksekte görür", "Olduğu yerde görür", "Göz yanılması nedeniyle hiç göremez"],
      answer: 1
    },
    {
      q: "Kurbağalar ve kelebekler gibi bazı canlıların gelişim süreçlerinde görülen başkalaşım (metamorfoz) olayının temel nedeni nedir?",
      options: ["Yavruların çevreye uyum sağlayamaması", "Yumurtadaki besin miktarının az olması nedeniyle yavrunun gelişimini tamamlamadan dışarı çıkması", "Eşeysiz üreme gerçekleştirmeleri", "Canlıların sadece suda yaşaması"],
      answer: 1
    },
    {
      q: "Elektrik devresinde voltmetre paralel bağlanması gerekirken hatalı olarak ampule seri bağlanırsa ampulün yanmamasının temel nedeni nedir?",
      options: ["Voltmetre ampulü kısa devre yaptığı için", "Voltmetrenin iç direnci çok büyük olduğundan devreden akım geçmesini neredeyse tamamen engeller", "Pildeki gerilimin sıfıra inmesi", "Devrede kısa devre oluşması"],
      answer: 1
    },
    {
      q: "Dişi üreme sisteminde yumurta hücresinin üretilmesinden başlayarak zigotun rahme tutunmasına kadar geçen süreçte izlediği yol sırasıyla hangisidir?",
      options: ["Yumurtalık -> Yumurta Kanalı -> Döl Yatağı (Rahim)", "Döl Yatağı -> Yumurta Kanalı -> Vajina", "Yumurtalık -> Döl Yatağı -> Vajina", "Yumurta Kanalı -> Yumurtalık -> Döl Yatağı"],
      answer: 0
    },
    {
      q: "Paralel bağlı özdeş iki ampulün bulunduğu bir devreye paralel bir özdeş ampul daha eklenirse pilden çekilen toplam akım ve pilin ömrü nasıl değişir?",
      options: ["Toplam akım artar, pilin ömrü kısalır", "Toplam akım azalır, pilin ömrü uzar", "Akım değişmez, pilin ömrü kısalır", "Akım artar, pilin ömrü uzar"],
      answer: 0
    },
    {
      q: "Tohumun çimlenmesi esnasında ilk yeşil yapraklar çıkana kadar geçen sürede tohumun toplam yaş ağırlığı ve kuru ağırlığı (besin deposu ağırlığı) nasıl değişir?",
      options: ["İki ağırlık da sürekli azalır", "Kuru ağırlığı solunum nedeniyle azalır; su emdiği için toplam yaş ağırlığı artar", "Kuru ağırlığı fotosentez nedeniyle artar, toplam yaş ağırlığı azalır", "İki ağırlık da sürekli artar"],
      answer: 1
    }
  ],

  // SEVİYE 13: İleri Düzey (Zor - Süresiz)
  13: [
    {
      q: "Yıldızlar ve gezegenler arasındaki farklar düşünüldüğünde, aşağıda verilen ifadelerden hangisi yanlıştır?",
      options: ["Yıldızlar kendi ısı ve ışığını üretir, gezegenler ise yıldızlardan aldıkları ışığı yansıtır", "Yıldızların konumları birbirine göre değişmezken gezegenlerin konumları gökyüzünde zamanla değişir", "Yıldızların ışığı kesintisiz görünürken gezegenlerin ışığı kırpışarak görünür", "Gezegenler yıldızlara göre çok daha soğuk gök cisimleridir"],
      answer: 2
    },
    {
      q: "Hücre bölünmelerinde homolog kromozomların birbirinden ayrılması ve kardeş kromatitlerin birbirinden ayrılması olayları sırasıyla hangi bölünmelerde gerçekleşir?",
      options: ["Homolog kromozomlar Mayoz I'de, kardeş kromatitler Mitozda ve Mayoz II'de ayrılır", "Homolog kromozomlar Mitozda, kardeş kromatitler Mayoz I'de ayrılır", "İkisi de sadece Mayoz II bölünmesinde ayrılır", "Homolog kromozomlar ayrılmaz, sadece kromatitler ayrılır"],
      answer: 0
    },
    {
      q: "Bir esnek yayı sıkıştırarak önüne bir bilye yerleştirip yayı serbest bıraktığımızda bilyenin fırlayarak yol alması olayındaki temel enerji dönüşüm sırası hangisidir?",
      options: ["Esneklik potansiyel enerjisi -> Kinetik enerji", "Kinetik enerji -> Çekim potansiyel enerjisi", "Çekim potansiyel enerjisi -> Kinetik enerji", "Kinetik enerji -> Esneklik potansiyel enerjisi"],
      answer: 0
    },
    {
      q: "Bir öğrenci hazırladığı doymuş tuzlu su çözeltisini daha seyreltik (tuz oranı daha az) hale getirmek için aşağıdakilerden hangisini yapmalıdır?",
      options: ["Çözeltiyi hızlıca karıştırmalıdır", "Çözeltiye biraz daha tuz eklemelidir", "Çözeltiye saf su eklemelidir", "Çözeltiyi ısıtarak sıcaklığını artırmalıdır"],
      answer: 2
    },
    {
      q: "Düz ayna önünde duran bir cismin aynaya olan uzaklığı 3 metredir. Cisim aynaya 1 metre yaklaştırılırsa, cisim ile aynadaki görüntüsü arasındaki yeni mesafe kaç metre olur?",
      options: ["3 metre", "4 metre", "2 metre", "6 metre"],
      answer: 1
    },
    {
      q: "Tohumun çimlenmesinde toprağın ve ışığın gerekli olmamasının temel bilimsel gerekçesi hangisidir?",
      options: ["Tohumun ışıkta çürümesi", "Çimlenen tohumun fotosentez yapamaması ve ihtiyaç duyduğu besini tohumun yapısındaki çanakta (endospermde) depolamış olması", "Tohumun oksijensiz solunum yapması", "Işığın tohum kabuğunu sertleştirerek çatlamasını engellemesi"],
      answer: 1
    },
    {
      q: "Özdeş L1 ve L2 ampullerinin paralel bağlı olduğu bir elektrik devresinde L1 ampulünün teli koparsa (patlarsa) L2 ampulünün parlaklığı ve pil ömrü nasıl etkilenir?",
      options: ["L2'nin parlaklığı azalır, pilin ömrü kısalır", "L2'nin parlaklığı değişmez, devrenin toplam direnci artıp akım azalacağı için pilin ömrü uzar", "L2 ampulü söner, pilin ömrü değişmez", "L2'nin parlaklığı artar, pilin ömrü kısalır"],
      answer: 1
    },
    {
      q: "Balinalar ve yarasalar gibi memeli canlıların üreme ve yavru bakımı özellikleri hakkında verilenlerden hangisi doğrudur?",
      options: ["Dış döllenme - dış gelişme yaparlar ve yumurtlarlar", "İç döllenme yaparlar, yumurta bırakırlar ve yavru bakımı yoktur", "İç döllenme yaparlar, doğurarak çoğalırlar ve yavrularını sütle beslerler (yavru bakımı vardır)", "Eşeysiz olarak rejenerasyonla çoğalırlar"],
      answer: 2
    },
    {
      q: "Bir elektrik devresindeki ampulün uçları arasındaki gerilim 6V iken üzerinden geçen akım 2A, gerilim 12V iken geçen akım 4A çıkıyor. Buna göre ampulün direnci kaç Ohm'dur?",
      options: ["6 Ohm", "3 Ohm", "12 Ohm", "2 Ohm"],
      answer: 1
    },
    {
      q: "Çiçekli bitkilerde tozlaşma olayı çiçeğin hangi kısmında başlar ve döllenme olayı hangi kısmında son bulur?",
      options: ["Tozlaşma başçıkta başlar, döllenme tepecikte biter", "Tozlaşma dişi organın tepeciğinde başlar, döllenme yumurtalıkta gerçekleşip biter", "Tozlaşma yumurtalıkta başlar, döllenme başçıkta biter", "Tozlaşma dişi organda biter, döllenme erkek organda başlar"],
      answer: 1
    }
  ],

  // SEVİYE 14: Aşırı Zor (Süresiz)
  14: [
    {
      q: "Teleskopların çeşitleri göz önüne alındığında radyoteleskoplar ile optik teleskoplar (aynalı/mercekli) arasındaki en belirgin çalışma farkı hangisidir?",
      options: ["Radyoteleskoplar sadece gündüzleri çalışabilir", "Radyoteleskoplar gök cisimlerinden gelen görünmeyen radyo dalgalarını toplarken, optik teleskoplar görünür ışığı aynalar veya merceklerle toplar", "Radyoteleskoplar uzaya gönderilir, optikler gönderilemez", "Optik teleskoplar radyo yayını yapar"],
      answer: 1
    },
    {
      q: "Sağlıklı bir 2n = 32 kromozomlu üreme ana hücresinin mayoz bölünmesi sırasında, Mayoz I sonundaki hücrelerin kromozom sayısı ve Mayoz II sonundaki hücrelerin kromozom sayısı sırasıyla kaçtır?",
      options: ["16 ve 8", "32 ve 16", "16 ve 16", "32 ve 32"],
      answer: 2
    },
    {
      q: "Sürtünmeli yatay bir yolda giden bir araba motoru kapatılıp durana kadar geçen sürede toplam mekanik enerjisinde meydana gelen değişim ve bunun nedeni hangisidir?",
      options: ["Mekanik enerji artar, çünkü motor çalışmaktadır", "Mekanik enerji azalır, çünkü sürtünme kuvveti kinetik enerjiyi ısı enerjisine dönüştürür", "Mekanik enerji değişmez, sadece yönü değişir", "Potansiyel enerji artar"],
      answer: 1
    },
    {
      q: "Demir tozu, kum ve tuz katı karışımını tamamen ayırmak isteyen bir öğrenci sırasıyla hangi fiziksel ayırma işlemlerini uygulamalıdır?",
      options: ["Suda çözme -> Süzme -> Mıknatıslama -> Buharlaştırma", "Mıknatıslama -> Suda çözme -> Süzme -> Buharlaştırma", "Buharlaştırma -> Süzme -> Mıknatıslama -> Suda çözme", "Süzme -> Mıknatıslama -> Buharlaştırma -> Suda çözme"],
      answer: 1
    },
    {
      q: "Işık ışını X ortamından Y ortamına geçerken normale yaklaşarak kırılıyor. Y ortamından Z ortamına geçerken ise ara yüzeye paralel gidiyor (sınır açısıyla geliyor). Buna göre X, Y, Z ortamlarının yoğunlukları hakkında hangisi doğrudur?",
      options: ["X en yoğundur, Y ve Z daha az yoğundur", "Y en yoğun ortamdır, Z ise Y'den daha az yoğundur", "Z en yoğun ortamdır, X en az yoğundur", "Hepsinin yoğunluğu eşittir"],
      answer: 1
    },
    {
      q: "Çiçekli bir bitkide döllenmeden sonra oluşan meyvenin geliştiği çiçek yapısı ve meyvenin temel biyolojik görevi hangisinde doğru verilmiştir?",
      options: ["Döllenmeden sonra erkek organın gelişmesiyle oluşur, fotosentez yapar", "Döllenmeden sonra yumurtalığın gelişmesiyle oluşur, tohumu dış etkilerden korur ve yayılmasını kolaylaştırır", "Tozlaşmadan önce taç yaprakların birleşmesiyle oluşur", "Kökten gelen besinleri tohumda depolar"],
      answer: 1
    },
    {
      q: "Bir elektrik devresinde L1 ampulü, birbirine paralel bağlı L2 ve L3 ampullerine seri bağlanmıştır. L2 ampulü duyundan sökülürse L1 ve L3 ampullerinin parlaklıkları nasıl değişir?",
      options: ["L1'in parlaklığı azalır, L3'ün parlaklığı artar", "L1'in parlaklığı artar, L3'ün parlaklığı azalır", "İkisi de değişmez", "İkisi de söner"],
      answer: 0
    },
    {
      q: "Kurbağaların ve kelebeklerin başkalaşım süreçleri karşılaştırıldığında hangisi yanlıştır?",
      options: ["Her ikisi de gelişimlerinde başkalaşım geçirir", "Kurbağa larvası solungaç solunumu yapar", "Kelebek başkalaşımını suda tamamlar, kurbağa karada tamamlar", "Kurbağa ve kelebek yumurtayla çoğalır"],
      answer: 2
    },
    {
      q: "Bir elektrik devresinde pil gerilimi sabitken ampullerin paralel bağlanması devredeki akımı artırırken ampullerin seri bağlanması devredeki akımı azaltır. Bu durumun temel sebebi nedir?",
      options: ["Paralel bağlamada devrenin toplam (eşdeğer) direncinin azalması, seri bağlamada ise toplam direncin artması", "Paralel bağlamada pilin geriliminin artması", "Seri bağlamada ampul sayısının azalması", "Paralelde akımın pilden bağımsız üretilmesi"],
      answer: 0
    },
    {
      q: "Tohumun çimlenmesi için nemli bir ortam, oksijen ve uygun sıcaklık gerekir. Tohum çimlenirken neden karbondioksit alıp dışarı oksijen vermez?",
      options: ["Tohum kabuğunun karbondioksit geçirmemesi", "Tohumun oksijensiz solunum yapması", "Kloroplastı aktif olmadığı ve henüz yeşil yaprakları çıkmadığı için fotosentez yapamaz, sadece oksijenli solunum yapar", "Karbondioksitin tohumu zehirlemesi"],
      answer: 2
    }
  ],

  // SEVİYE 15: Aşırı Zor (Süresiz)
  15: [
    {
      q: "Uzay teknolojilerinde uzay mekikleri ile uzay roketleri arasındaki temel tasarım ve kullanım farkı nedir?",
      options: ["Uzay mekikleri sadece Ay'a gider, roketler uydulara", "Uzay mekikleri tekrar tekrar kullanılabilen insanlı araçlarken, uzay roketleri uyduları taşımak için kullanılan tek kullanımlık araçlardır", "Roketler daha yavaş gider", "Mekikler yakıt kullanmaz"],
      answer: 1
    },
    {
      q: "Hücre organellerinden lizozom ve sentrozom hakkında verilen bilgilerden hangisi doğrudur?",
      options: ["Lizozom sadece bitkilerde bulunur, sentrozom sadece hayvanlarda", "Lizozom hücre içi sindirim yapar ve gelişmiş bitkilerde bulunmaz; sentrozom hücre bölünmesinde görev alır ve gelişmiş bitki hücrelerinde bulunmaz", "İkisi de gelişmiş bitki hücrelerinde bolca bulunur", "Sentrozom protein sentezler, lizozom salgı yapar"],
      answer: 1
    },
    {
      q: "İki çocuk özdeş kutuları sırasıyla merdivenlerden yürüyerek ve asansörle aynı yüksekliğe çıkarıyor. Kutularda depolanan çekim potansiyel enerjileri ve kutular üzerinde yapılan işler nasıldır?",
      options: ["Yürüyerek çıkaran çocuk daha çok iş yapmıştır, kutunun enerjisi daha fazladır", "Hem depolanan potansiyel enerjiler hem de kutular üzerinde yerçekimine karşı yapılan işler eşittir", "Asansörle çıkaran çocuk daha çok iş yapmıştır", "Yürüyerek çıkaran daha az enerji harcamıştır"],
      answer: 1
    },
    {
      q: "Suya tuz atıldığında gerçekleşen çözünme olayı fiziksel bir süreçtir. Bu süreci kimyasal değişimlerden ayıran en kesin kanıt hangisidir?",
      options: ["Şeker atılınca suyun renginin değişmesi", "Tuzlu suyun buharlaştırılmasıyla tuzun kimyasal yapısı değişmeden tekrar katı halde elde edilebilmesi", "Çözünme esnasında gaz çıkışı gözlenmesi", "Çözeltinin elektrik akımını iletmesi"],
      answer: 1
    },
    {
      q: "Çok yoğun ortamdan az yoğun ortama gelen bir ışık ışını için sınır açısı 42 derecedir. Işın sırasıyla 40 derece ve 45 derecelik açılarla gelirse izleyeceği yollar hakkında hangisi doğrudur?",
      options: ["40 dereceyle gelen ışın tam yansır, 45 dereceyle gelen havaya geçer", "40 dereceyle gelen ışın az yoğun ortama normalden uzaklaşarak geçer, 45 dereceyle gelen ışın tam yansımaya uğrayarak çok yoğun ortama geri döner", "İkisi de tam yansır", "İkisi de kırılmadan geçer"],
      answer: 1
    },
    {
      q: "Bitki ve hayvanlarda üreme türleri düşünüldüğünde, hangisinde oluşan yavrular ata canlıyla aynı kalıtsal özelliklere sahiptir ve kalıtsal çeşitlilik gözlenmez?",
      options: ["Gül dalından kesilen çelikle yeni gül bitkisinin yetiştirilmesi (vejetatif üreme)", "Gül tohumunun ekilmesiyle yeni gül yetiştirilmesi", "Arıların polen taşımasıyla oluşan tohumdan üreme", "Gül bitkisinin mayoz bölünme ile çoğalması"],
      answer: 0
    },
    {
      q: "Özdeş ampullerden oluşan elektrik devrelerinde, seri bağlı ampul sayısı arttıkça pilin ömrünün uzamasının, paralel bağlı ampul sayısı arttıkça pilin ömrünün kısalmasının temel nedeni hangisinde doğru açıklanmıştır?",
      options: ["Seri bağlamada ampullerin daha çok gerilim tüketmesi", "Seri bağlamada eşdeğer direnç arttığı için pilden çekilen akım azalır ve pil yavaş tükenir; paralel bağlamada ise direnç azaldığı için akım artar ve pil hızlı tükenir", "Paralel bağlı ampullerin pilden bağımsız enerji üretmesi", "Seri bağlı ampullerin devreyi kısa devre yapması"],
      answer: 1
    },
    {
      q: "İnsanda üreme sisteminin sağlıklı kalması ve embriyonun gelişimi sürecinde plasentanın görevi hakkında hangisi doğrudur?",
      options: ["Bebeği dış darbelerden korumak", "Embriyo ile anne arasında besin, oksijen ve atık madde alışverişini sağlamak", "Yumurta üretimini kontrol etmek", "Spermlerin rahme ulaşmasını engellemek"],
      answer: 1
    },
    {
      q: "Voltmetrenin iç direnci çok büyük (neredeyse sonsuz), ampermetrenin iç direnci ise çok küçüktür (neredeyse sıfır). Bu durum devre elemanlarının ölçüm sırasındaki davranışını nasıl belirler?",
      options: ["Voltmetre devreye seri bağlanarak akımı artırır", "Voltmetre üzerinden neredeyse hiç akım geçirmez (paralel bağlanır), ampermetre ise üzerinden geçen akıma hiçbir zorluk göstermez (seri bağlanır)", "Ampermetre gerilimi sıfırlar, voltmetre akımı artırır", "Voltmetre seri bağlanırsa ampuller daha parlak yanar"],
      answer: 1
    },
    {
      q: "Tohumun çimlenmesi esnasında fotosentez yapılamamasının ve tohum kabuğunun çatlamasıyla dışarı çıkan ilk yaprakların fotosenteze başlamasının temel nedeni hangisidir?",
      options: ["Tohum kabuğunun sert olması", "Çimlenme esnasında kloroplast/klorofil sentezlenmemiş olup besinin tohumdaki çanaktan karşılanması, yaprakların çıkmasıyla klorofilin aktifleşip ışıkla besin üretmeye başlaması", "Çimlenme esnasında güneş ışığının tohumu ısıtması", "Köklerin toprağa tutunamaması"],
      answer: 1
    }
  ]
};

// --- ENERJİ SINIFLANDIRMA VERİTABANI (100 Olay) ---
const ENERGY_DATABASE = [
  // Kinetik Enerji (Movement)
  { text: "Otobanda hızla giden araba", type: "kinetic" },
  { text: "Havada uçan bir sinek", type: "kinetic" },
  { text: "Yokuş aşağı yuvarlanan top", type: "kinetic" },
  { text: "Rüzgarda dönen yel değirmeni pervanesi", type: "kinetic" },
  { text: "Koşan atlet", type: "kinetic" },
  { text: "Gökyüzünde uçan uçak", type: "kinetic" },
  { text: "Yüksek hızla giden hızlı tren", type: "kinetic" },
  { text: "Dalgalı denizde ilerleyen gemi", type: "kinetic" },
  { text: "Havada süzülen paraşütçü", type: "kinetic" },
  { text: "Fırlatılan beyzbol topu", type: "kinetic" },
  { text: "Evde koşturan kedi", type: "kinetic" },
  { text: "Yerden fırlatılan havai fişek", type: "kinetic" },
  { text: "Dönen bisiklet tekerleği", type: "kinetic" },
  { text: "Kaydıraktan kayan çocuk", type: "kinetic" },
  { text: "Hızla akan akarsu suyu", type: "kinetic" },
  { text: "Düşen kar taneleri", type: "kinetic" },
  { text: "Esen şiddetli rüzgar", type: "kinetic" },
  { text: "Çalısan vantilatör pervanesi", type: "kinetic" },
  { text: "Yaydan fırlayan ok", type: "kinetic" },
  { text: "Yuvarlanan misket", type: "kinetic" },
  { text: "Uçan futbol topu", type: "kinetic" },
  { text: "Kayan yıldız (göktaşı)", type: "kinetic" },
  { text: "Hızla dönen topaç", type: "kinetic" },
  { text: "Kaçan hırsız", type: "kinetic" },
  { text: "Kovalanan fare", type: "kinetic" },
  { text: "Zıplayan kanguru", type: "kinetic" },
  { text: "Denizde sörf yapan sporcu", type: "kinetic" },
  { text: "Salıncakta sallanan çocuk (en alt noktada)", type: "kinetic" },
  { text: "Çatıdan düşen kiremit", type: "kinetic" },
  { text: "Patlayan volkandan fırlayan taşlar", type: "kinetic" },
  { text: "Kırılan cam parçalarının uçuşması", type: "kinetic" },
  { text: "Pistten kalkan uçak", type: "kinetic" },
  { text: "Yüzen balık", type: "kinetic" },

  // Esneklik Potansiyel Enerjisi (Elastic/Spring)
  { text: "Gerilmiş paket lastiği", type: "elastic" },
  { text: "Sıkıştırılmış amortisör yayı", type: "elastic" },
  { text: "Gerilmiş ok yayı", type: "elastic" },
  { text: "Üzerine basılan trambolin filesi", type: "elastic" },
  { text: "Sıkıştırılmış oyun hamuru (esnek durum)", type: "elastic" },
  { text: "Gerilmiş sapan lastiği", type: "elastic" },
  { text: "Bükülmüş plastik cetvel", type: "elastic" },
  { text: "Kurulmuş çalar saat yayı", type: "elastic" },
  { text: "Gerilmiş yaylı yatak", type: "elastic" },
  { text: "Sıkıştırılmış sünger", type: "elastic" },
  { text: "Basılmış tükenmez kalem yayı", type: "elastic" },
  { text: "Bungee jumping yapan sporcunun gerilen halatı", type: "elastic" },
  { text: "Sıkıştırılmış gazlı amortisör yayı", type: "elastic" },
  { text: "Gerilmiş balon ağzı", type: "elastic" },
  { text: "Bükülmüş bambu çubuğu", type: "elastic" },
  { text: "Bükülmüş yay çeliği", type: "elastic" },
  { text: "Gerilmiş saç tokası lastiği", type: "elastic" },
  { text: "Sıkıştırılmış yaylı dart tabancası", type: "elastic" },
  { text: "Gerilmiş yaylı spor aleti (göğüs yayı)", type: "elastic" },
  { text: "Üzerine basılmış yaylı zıpzıp oyuncağı", type: "elastic" },
  { text: "Gerilmiş gitar teli", type: "elastic" },
  { text: "Bükülmüş olta kamışı", type: "elastic" },
  { text: "Bükülmüş yaylı mandal", type: "elastic" },
  { text: "Gerilmiş esnek tayt kumaşı", type: "elastic" },
  { text: "Sıkıştırılmış araba hava yastığı yayı", type: "elastic" },
  { text: "Sıkıştırılmış valf yayı", type: "elastic" },
  { text: "Sıkıştırılmış oyuncak araba motor yayı", type: "elastic" },
  { text: "Gerilmiş trambolin yayları", type: "elastic" },
  { text: "Bükülmüş esnek direk (sırıkla atlama direği)", type: "elastic" },
  { text: "Gerilmiş sutyen askısı", type: "elastic" },
  { text: "Sıkıştırılmış tenis topu yüzeyi (darbe anında)", type: "elastic" },
  { text: "Gerilmiş esnek bungee ipi", type: "elastic" },
  { text: "Bükülmüş esnek plastik levha", type: "elastic" },

  // Çekim Potansiyel Enerjisi (Height/Gravity)
  { text: "Dalda asılı duran elma", type: "gravitational" },
  { text: "Çatıda biriken kar kütlesi", type: "gravitational" },
  { text: "Bulutta biriken su damlaları", type: "gravitational" },
  { text: "Masada duran bardak", type: "gravitational" },
  { text: "Uçurumun kenarında duran kaya parçası", type: "gravitational" },
  { text: "Balkonda asılı saksı", type: "gravitational" },
  { text: "Havada duran helikopter", type: "gravitational" },
  { text: "Kitaplığın üst rafındaki ansiklopedi", type: "gravitational" },
  { text: "Barajda birikmiş durgun göl suyu", type: "gravitational" },
  { text: "Dağın tepesindeki kar kütlesi", type: "gravitational" },
  { text: "Direğin tepesindeki elektrik trafosu", type: "gravitational" },
  { text: "Vinçte asılı duran beton blok", type: "gravitational" },
  { text: "Gökyüzünde süzülen sıcak hava balonu", type: "gravitational" },
  { text: "Ağacın dalındaki kuş yuvası", type: "gravitational" },
  { text: "Tavana asılı avize", type: "gravitational" },
  { text: "Apartmanın 5. katındaki televizyon", type: "gravitational" },
  { text: "Köprü üstünde duran kamyon", type: "gravitational" },
  { text: "Dönme dolabın en üst kabinindeki yolcular", type: "gravitational" },
  { text: "Yamaçta bekleyen çığ kütlesi", type: "gravitational" },
  { text: "Duvarda asılı saat", type: "gravitational" },
  { text: "Yüksekte uçan yolcu uçağı (en yüksek irtifada)", type: "gravitational" },
  { text: "Asansör kabininde duran insanlar", type: "gravitational" },
  { text: "Dalgıç tahtasında bekleyen yüzücü", type: "gravitational" },
  { text: "Şelalenin dökülmeden önceki tepe noktası", type: "gravitational" },
  { text: "Rafta duran kavanoz", type: "gravitational" },
  { text: "Dalda uyuyan maymun", type: "gravitational" },
  { text: "Ay'ın Dünya etrafındaki yörünge yüksekliği", type: "gravitational" },
  { text: "Yatakta duran yastık", type: "gravitational" },
  { text: "Güneş panelinin çatıdaki konumu", type: "gravitational" },
  { text: "Bulut seviyesindeki uçak", type: "gravitational" },
  { text: "Dolabın üstündeki bavul", type: "gravitational" },
  { text: "Merdivenin tepesinde duran boyacı", type: "gravitational" },
  { text: "Minarenin şerefesindeki müezzin", type: "gravitational" }
];
