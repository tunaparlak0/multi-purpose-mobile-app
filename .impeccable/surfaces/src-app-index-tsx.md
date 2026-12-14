---
version: 1
slug: "src-app-index-tsx"
primary_target: "src/app/index.tsx"
related_targets: ["src/app/[bolum].tsx","src/components/app-header.tsx","src/components/app-footer.tsx"]
---

# Surface brief: Ana sayfa (src/app/index.tsx)

- Scope: Ana sayfa + ortak header/footer + "Yakında" bölüm ekranları.
- Mode: Operate (kullanıcı bir bölümü açmak için gelir).
- Audience/job: iPhone kullanıcısı, günlük araçlardan birini tek dokunuşla açar.
- Constraints: Her ekranda geri + ana sayfa butonu; footer'da "Tuna Parlak"; bölümler şimdilik "Yakında"; uydurma veri yok (yalnızca gerçek tarih).
- Open decisions: Uygulama adı geçici ("Cepte").

## Direction contract

THESIS: Ana sayfa bir kibrit kutusu etiketleri koleksiyonu: her bölüm kendi mürekkep renginde, çift çerçeveli basılı bir etiket. Kategorinin beyaz zemin + renkli yuvarlak ikon ızgarası varsayılanını reddeder.

OWN-WORLD: Kırmızı #C8332B header şeridi; kâğıt beyazı #FAF7F0 zemin (karanlıkta mürekkep siyahı #1C1A17); düz baskı mürekkepleri: petrol #1E6F6A, hardal #E5A11C, mürekkep siyahı, çivit #2F5FA8. Etiketler: dış renk alanı, içte 2px çizgi + 1px ikinci çerçeve; Anton büyük harf başlıklar, gövde SF.

STORY: Kullanıcı açar, kırmızı şeritte selamlamayı ve uygulama adını görür; etiketlerden birine dokunur, bölüm ekranında "Yakında" mührünü görür; geri ya da ana sayfa butonuyla döner.

FIRST VIEWPORT: Üstte güvenli alan içinde kırmızı şerit: solda geri (ana sayfada pasif), ortada CEPTE, sağda ana sayfa; altında 44pt "İyi günler." ve alt satır. Altında 2 sütunlu ızgara: Takvim tam genişlik büyük etiket (gerçek bugünün tarihi sağ altta), Oyunlar + Notlar yan yana, Hava durumu tam genişlik kısa; kesik çizgili "Yeni bölümler yolda" yuvası; altta footer çizgisi: Cepte / Tuna Parlak. Signature: çift çerçeveli kibrit etiketi + "YAKINDA" baskı mührü; dokununca etiket hafifçe bastırılır.

FORM: assigned direction 5 of 7 grounded list (kibrit kutusu etiketleri); seed:057d936adfcbbec0

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
