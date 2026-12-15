-- Lunamarket seed data. Generated alongside src/lib/data/mock.ts: keep the two in sync.
-- Ids are fixed so mock and DB agree. Slugs are produced by the DB trigger (never set here).
-- Safe to re-run: every insert is skipped when the id already exists.

insert into public.brands (id, name, logo_url) values
  ('b0000000-0000-4000-8000-000000000001', 'Luna Trading', '/brand/luna-trading.webp'),
  ('b0000000-0000-4000-8000-000000000002', 'Blue Bubble', '/brand/blue-bubble.webp'),
  ('b0000000-0000-4000-8000-000000000003', 'Bepurna', '/brand/bepurna.webp'),
  ('b0000000-0000-4000-8000-000000000004', 'BioPaw', '/brand/biopaw.webp')
on conflict (id) do nothing;

insert into public.categories (id, name, image_url, position) values
  ('c0000000-0000-4000-8000-000000000001', '{"tr": "Bal", "en": "Honey"}'::jsonb, '/mock/honey-jar.svg', 1),
  ('c0000000-0000-4000-8000-000000000002', '{"tr": "Protein Tozu", "en": "Whey Protein"}'::jsonb, '/mock/whey-choc.svg', 2),
  ('c0000000-0000-4000-8000-000000000003', '{"tr": "Bebek Ürünleri", "en": "Baby Products"}'::jsonb, '/mock/baby-lotion.svg', 3),
  ('c0000000-0000-4000-8000-000000000004', '{"tr": "Temizlik", "en": "Cleaning"}'::jsonb, '/mock/detergent-blue.svg', 4),
  ('c0000000-0000-4000-8000-000000000005', '{"tr": "Konserve Gıda", "en": "Canned Food"}'::jsonb, '/mock/can-chickpea.svg', 5),
  ('c0000000-0000-4000-8000-000000000006', '{"tr": "Evcil Hayvan Maması", "en": "Pet Food"}'::jsonb, '/mock/pet-can-cat.svg', 6)
on conflict (id) do nothing;

insert into public.products (id, name, description, price_kurus, compare_at_kurus, stock, active, brand_id, category_id, created_at) values
  ('a0000000-0000-4000-8000-000000000001', '{"tr": "Süzme Çiçek Balı 850 g", "en": "Strained Blossom Honey 850 g"}'::jsonb, '{"tr": "Yayla çiçeklerinden elde edilen, katkısız ve süzme çiçek balı. Kahvaltıların vazgeçilmezi.", "en": "Pure strained blossom honey from highland flowers, with nothing added. A breakfast staple."}'::jsonb, 38900, 44900, 40, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000001', '2026-11-10T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000002', '{"tr": "Karadeniz Kestane Balı 850 g", "en": "Black Sea Chestnut Honey 850 g"}'::jsonb, '{"tr": "Koyu renkli, yoğun aromalı Karadeniz kestane balı. Hafif acımsı, kendine özgü lezzeti vardır.", "en": "Dark, richly aromatic chestnut honey from the Black Sea. Slightly bitter with a distinctive taste."}'::jsonb, 52900, null, 4, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000001', '2026-11-11T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000003', '{"tr": "Petek Bal 500 g", "en": "Honeycomb 500 g"}'::jsonb, '{"tr": "Arıların ördüğü petekle birlikte, doğal haliyle sunulan bal. Peteği de yenir.", "en": "Honey served in its natural comb, just as the bees made it. The comb is edible too."}'::jsonb, 69900, 79900, 12, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000001', '2026-11-12T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000004', '{"tr": "Çikolatalı Whey Protein 2 kg", "en": "Chocolate Whey Protein 2 kg"}'::jsonb, '{"tr": "Her porsiyonda 24 g protein içeren, yoğun çikolata aromalı whey protein tozu. 66 porsiyon.", "en": "Chocolate whey protein powder with 24 g of protein per serving. 66 servings."}'::jsonb, 189900, 229900, 30, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000002', '2026-11-13T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000005', '{"tr": "Vanilyalı Whey Protein 1 kg", "en": "Vanilla Whey Protein 1 kg"}'::jsonb, '{"tr": "Kolay karışan, hafif vanilya aromalı whey protein. Süt ya da suyla hazırlanır. 33 porsiyon.", "en": "Easy-mixing whey protein with a light vanilla flavour. Mix with milk or water. 33 servings."}'::jsonb, 109900, null, 45, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000002', '2026-11-14T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000006', '{"tr": "Bebek Vücut Losyonu 300 ml", "en": "Baby Body Lotion 300 ml"}'::jsonb, '{"tr": "Hassas bebek cildi için nemlendirici losyon. Parfümsüz ve dermatolojik olarak test edilmiştir.", "en": "Moisturising lotion for delicate baby skin. Fragrance-free and dermatologically tested."}'::jsonb, 14900, null, 60, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000003', '2026-11-15T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000007', '{"tr": "Bebek Şampuanı 400 ml", "en": "Baby Shampoo 400 ml"}'::jsonb, '{"tr": "Gözleri yakmayan, yumuşak formüllü bebek şampuanı. Saçları nazikçe temizler.", "en": "Tear-free baby shampoo with a gentle formula that cleans hair softly."}'::jsonb, 12900, null, 52, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000003', '2026-11-16T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000008', '{"tr": "Bebek Islak Mendil 3''lü Paket", "en": "Baby Wipes 3-Pack"}'::jsonb, '{"tr": "Alkolsüz, parfümsüz ve yumuşak dokulu ıslak mendil. 3 paket x 90 adet.", "en": "Alcohol-free, fragrance-free and soft wet wipes. 3 packs of 90."}'::jsonb, 9900, 11900, 0, true, 'b0000000-0000-4000-8000-000000000001', 'c0000000-0000-4000-8000-000000000003', '2026-11-17T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000009', '{"tr": "Blue Bubble Doğal Çamaşır Deterjanı 3 L", "en": "Blue Bubble Natural Laundry Detergent 3 L"}'::jsonb, '{"tr": "Bitkisel içerikli sıvı çamaşır deterjanı. Yaklaşık 40 yıkama için yeterlidir.", "en": "Plant-based liquid laundry detergent. Enough for about 40 washes."}'::jsonb, 24900, null, 36, true, 'b0000000-0000-4000-8000-000000000002', 'c0000000-0000-4000-8000-000000000004', '2026-11-18T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000010', '{"tr": "Blue Bubble Bebek Güvenli Parfümsüz Deterjan 1,5 L", "en": "Blue Bubble Baby-Safe Unscented Detergent 1.5 L"}'::jsonb, '{"tr": "Bebek kıyafetleri için parfümsüz, hassas ciltlere uygun sıvı deterjan.", "en": "Unscented liquid detergent for baby clothes, suitable for sensitive skin."}'::jsonb, 17900, 19900, 28, true, 'b0000000-0000-4000-8000-000000000002', 'c0000000-0000-4000-8000-000000000004', '2026-11-19T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000011', '{"tr": "Blue Bubble Doğal Bulaşık Deterjanı 750 ml", "en": "Blue Bubble Natural Dish Soap 750 ml"}'::jsonb, '{"tr": "Yağı kolayca çözen, elleri kurutmayan doğal bulaşık deterjanı.", "en": "Natural dish soap that cuts grease easily and is gentle on hands."}'::jsonb, 8900, 10900, 64, true, 'b0000000-0000-4000-8000-000000000002', 'c0000000-0000-4000-8000-000000000004', '2026-11-20T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000012', '{"tr": "Bepurna Haşlanmış Nohut Konservesi 400 g", "en": "Bepurna Cooked Chickpeas 400 g"}'::jsonb, '{"tr": "Hazır haşlanmış nohut. Salata, pilav ve yemeklerde pratik kullanım sunar.", "en": "Ready-cooked chickpeas, handy for salads, rice and stews."}'::jsonb, 3900, null, 120, true, 'b0000000-0000-4000-8000-000000000003', 'c0000000-0000-4000-8000-000000000005', '2026-11-21T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000013', '{"tr": "Bepurna Közlenmiş Kırmızı Biber 680 g", "en": "Bepurna Roasted Red Peppers 680 g"}'::jsonb, '{"tr": "Közlenmiş ve soyulmuş kırmızı biber. Meze ve salatalar için hazırdır.", "en": "Roasted and peeled red peppers, ready for mezze and salads."}'::jsonb, 6900, null, 75, true, 'b0000000-0000-4000-8000-000000000003', 'c0000000-0000-4000-8000-000000000005', '2026-11-22T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000014', '{"tr": "BioPaw Somonlu Kedi Konservesi 400 g", "en": "BioPaw Salmon Cat Food 400 g"}'::jsonb, '{"tr": "Yetişkin kediler için somonlu, tahılsız yaş mama. Yüksek protein içerir.", "en": "Grain-free wet food with salmon for adult cats. High in protein."}'::jsonb, 5900, null, 90, true, 'b0000000-0000-4000-8000-000000000004', 'c0000000-0000-4000-8000-000000000006', '2026-11-23T09:00:00Z'),
  ('a0000000-0000-4000-8000-000000000015', '{"tr": "BioPaw Kuzu Etli Köpek Konservesi 800 g", "en": "BioPaw Lamb Dog Food 800 g"}'::jsonb, '{"tr": "Yetişkin köpekler için kuzu etli yaş mama. Yapay renklendirici içermez.", "en": "Wet food with lamb for adult dogs. No artificial colourings."}'::jsonb, 8900, 9900, 70, true, 'b0000000-0000-4000-8000-000000000004', 'c0000000-0000-4000-8000-000000000006', '2026-11-24T09:00:00Z')
on conflict (id) do nothing;

insert into public.product_images (id, product_id, url, position, alt) values
  ('d0000000-0000-4000-8000-000000000010', 'a0000000-0000-4000-8000-000000000001', '/mock/honey-jar.svg', 0, 'Süzme Çiçek Balı 850 g'),
  ('d0000000-0000-4000-8000-000000000011', 'a0000000-0000-4000-8000-000000000001', '/mock/honeycomb.svg', 1, 'Süzme Çiçek Balı 850 g'),
  ('d0000000-0000-4000-8000-000000000020', 'a0000000-0000-4000-8000-000000000002', '/mock/honey-jar-dark.svg', 0, 'Karadeniz Kestane Balı 850 g'),
  ('d0000000-0000-4000-8000-000000000030', 'a0000000-0000-4000-8000-000000000003', '/mock/honeycomb.svg', 0, 'Petek Bal 500 g'),
  ('d0000000-0000-4000-8000-000000000031', 'a0000000-0000-4000-8000-000000000003', '/mock/honey-jar.svg', 1, 'Petek Bal 500 g'),
  ('d0000000-0000-4000-8000-000000000040', 'a0000000-0000-4000-8000-000000000004', '/mock/whey-choc.svg', 0, 'Çikolatalı Whey Protein 2 kg'),
  ('d0000000-0000-4000-8000-000000000050', 'a0000000-0000-4000-8000-000000000005', '/mock/whey-vanilla.svg', 0, 'Vanilyalı Whey Protein 1 kg'),
  ('d0000000-0000-4000-8000-000000000051', 'a0000000-0000-4000-8000-000000000005', '/mock/whey-choc.svg', 1, 'Vanilyalı Whey Protein 1 kg'),
  ('d0000000-0000-4000-8000-000000000060', 'a0000000-0000-4000-8000-000000000006', '/mock/baby-lotion.svg', 0, 'Bebek Vücut Losyonu 300 ml'),
  ('d0000000-0000-4000-8000-000000000070', 'a0000000-0000-4000-8000-000000000007', '/mock/baby-shampoo.svg', 0, 'Bebek Şampuanı 400 ml'),
  ('d0000000-0000-4000-8000-000000000071', 'a0000000-0000-4000-8000-000000000007', '/mock/baby-lotion.svg', 1, 'Bebek Şampuanı 400 ml'),
  ('d0000000-0000-4000-8000-000000000080', 'a0000000-0000-4000-8000-000000000008', '/mock/baby-wipes.svg', 0, 'Bebek Islak Mendil 3''lü Paket'),
  ('d0000000-0000-4000-8000-000000000090', 'a0000000-0000-4000-8000-000000000009', '/mock/detergent-blue.svg', 0, 'Blue Bubble Doğal Çamaşır Deterjanı 3 L'),
  ('d0000000-0000-4000-8000-000000000100', 'a0000000-0000-4000-8000-000000000010', '/mock/detergent-baby.svg', 0, 'Blue Bubble Bebek Güvenli Parfümsüz Deterjan 1,5 L'),
  ('d0000000-0000-4000-8000-000000000101', 'a0000000-0000-4000-8000-000000000010', '/mock/detergent-blue.svg', 1, 'Blue Bubble Bebek Güvenli Parfümsüz Deterjan 1,5 L'),
  ('d0000000-0000-4000-8000-000000000110', 'a0000000-0000-4000-8000-000000000011', '/mock/dish-soap.svg', 0, 'Blue Bubble Doğal Bulaşık Deterjanı 750 ml'),
  ('d0000000-0000-4000-8000-000000000111', 'a0000000-0000-4000-8000-000000000011', '/mock/detergent-blue.svg', 1, 'Blue Bubble Doğal Bulaşık Deterjanı 750 ml'),
  ('d0000000-0000-4000-8000-000000000112', 'a0000000-0000-4000-8000-000000000011', '/mock/detergent-baby.svg', 2, 'Blue Bubble Doğal Bulaşık Deterjanı 750 ml'),
  ('d0000000-0000-4000-8000-000000000120', 'a0000000-0000-4000-8000-000000000012', '/mock/can-chickpea.svg', 0, 'Bepurna Haşlanmış Nohut Konservesi 400 g'),
  ('d0000000-0000-4000-8000-000000000130', 'a0000000-0000-4000-8000-000000000013', '/mock/can-pepper.svg', 0, 'Bepurna Közlenmiş Kırmızı Biber 680 g'),
  ('d0000000-0000-4000-8000-000000000131', 'a0000000-0000-4000-8000-000000000013', '/mock/can-chickpea.svg', 1, 'Bepurna Közlenmiş Kırmızı Biber 680 g'),
  ('d0000000-0000-4000-8000-000000000140', 'a0000000-0000-4000-8000-000000000014', '/mock/pet-can-cat.svg', 0, 'BioPaw Somonlu Kedi Konservesi 400 g'),
  ('d0000000-0000-4000-8000-000000000150', 'a0000000-0000-4000-8000-000000000015', '/mock/pet-can-dog.svg', 0, 'BioPaw Kuzu Etli Köpek Konservesi 800 g'),
  ('d0000000-0000-4000-8000-000000000151', 'a0000000-0000-4000-8000-000000000015', '/mock/pet-can-cat.svg', 1, 'BioPaw Kuzu Etli Köpek Konservesi 800 g')
on conflict (id) do nothing;

-- PLACEHOLDERS: contact_phone and contact_email below are NOT real. Replace them (admin settings) before launch.
insert into public.site_settings (id, bb_enabled, bb_discount_percent, bb_text, contact_phone, contact_email, shipping_flat_kurus, free_shipping_over_kurus)
values (1, true, 10, '{"tr": "BB Token sahiplerine özel indirimler yakında", "en": "Exclusive discounts for BB Token holders, coming soon"}'::jsonb,
  '+90 212 000 00 00', 'info@example.com', 14990, 150000)
on conflict (id) do update set bb_enabled = excluded.bb_enabled, bb_discount_percent = excluded.bb_discount_percent, bb_text = excluded.bb_text,
  contact_phone = excluded.contact_phone, contact_email = excluded.contact_email,
  shipping_flat_kurus = excluded.shipping_flat_kurus, free_shipping_over_kurus = excluded.free_shipping_over_kurus;
