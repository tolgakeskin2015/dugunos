-- Yasal metinlerdeki şirket bilgisi yer tutucularını doldurur (yalnızca yer tutucu hâlâ duruyorsa).
UPDATE "content_pages" SET "body" = replace(replace(replace("body",
  'veri sorumlusu sıfatıyla [Şirket unvanı] ("DüğünOS") tarafından aşağıda açıklanan kapsamda işlenmektedir. Adres: [Adres] · MERSİS: [Numara] · E-posta: [kvkk@dugunos.com]',
  E'veri sorumlusu sıfatıyla TATİLPOİNT TURİZM TİCARET LİMİTED ŞİRKETİ ("DüğünOS") tarafından aşağıda açıklanan kapsamda işlenmektedir.\n\n- **Unvan:** TATİLPOİNT TURİZM TİCARET LİMİTED ŞİRKETİ\n- **Adres:** Taşyaka Mah. Ölüdeniz (TSY) Cad. Fethiye Otogar No: 12 BF, Fethiye / Muğla\n- **Vergi dairesi / no:** Fethiye V.D. · 8311019748\n- **MERSİS:** [Numara]\n- **KEP:** [KEP adresi]\n- **E-posta:** [kvkk@dugunos.com]'),
  'işletmeler ile [Şirket unvanı] arasındaki ilişkiyi düzenler.',
  'işletmeler ile DüğünOS platformunu işleten TATİLPOİNT TURİZM TİCARET LİMİTED ŞİRKETİ (Taşyaka Mah. Ölüdeniz (TSY) Cad. Fethiye Otogar No: 12 BF, Fethiye / Muğla; Fethiye V.D. 8311019748; MERSİS: [Numara]) arasındaki ilişkiyi düzenler.'),
  'köşeli parantez içindeki bilgiler şirket kuruluşu tamamlandığında doldurulacaktır.',
  'köşeli parantez içindeki bilgiler tamamlandığında güncellenecektir.'),
  "updated_at" = now()
WHERE "section" = 'yasal' AND "slug" IN ('kvkk-aydinlatma-metni','cerez-politikasi','kullanim-kosullari');
