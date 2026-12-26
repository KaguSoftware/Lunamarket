// Typed mock data used when Supabase is not configured. Mirrors supabase/seed.sql (ids and slugs included).
import type { Brand, Category, Order, Product, SiteSettings } from '@/lib/types'

export const mockBrands: Brand[] = [
  {
    "id": "b0000000-0000-4000-8000-000000000001",
    "name": "Luna Trading",
    "slug": "luna-trading",
    "logo_url": "/brand/luna-trading.webp"
  },
  {
    "id": "b0000000-0000-4000-8000-000000000002",
    "name": "Blue Bubble",
    "slug": "blue-bubble",
    "logo_url": "/brand/blue-bubble.webp"
  },
  {
    "id": "b0000000-0000-4000-8000-000000000003",
    "name": "Bepurna",
    "slug": "bepurna",
    "logo_url": "/brand/bepurna.webp"
  },
  {
    "id": "b0000000-0000-4000-8000-000000000004",
    "name": "BioPaw",
    "slug": "biopaw",
    "logo_url": "/brand/biopaw.webp"
  }
]

export const mockCategories: Category[] = [
  {
    "id": "c0000000-0000-4000-8000-000000000001",
    "name": {
      "tr": "Bal",
      "en": "Honey"
    },
    "slug": "bal",
    "image_url": "/mock/honey-jar.svg",
    "position": 1
  },
  {
    "id": "c0000000-0000-4000-8000-000000000002",
    "name": {
      "tr": "Protein Tozu",
      "en": "Whey Protein"
    },
    "slug": "protein-tozu",
    "image_url": "/mock/whey-choc.svg",
    "position": 2
  },
  {
    "id": "c0000000-0000-4000-8000-000000000003",
    "name": {
      "tr": "Bebek Ürünleri",
      "en": "Baby Products"
    },
    "slug": "bebek-urunleri",
    "image_url": "/mock/baby-lotion.svg",
    "position": 3
  },
  {
    "id": "c0000000-0000-4000-8000-000000000004",
    "name": {
      "tr": "Temizlik",
      "en": "Cleaning"
    },
    "slug": "temizlik",
    "image_url": "/mock/detergent-blue.svg",
    "position": 4
  },
  {
    "id": "c0000000-0000-4000-8000-000000000005",
    "name": {
      "tr": "Konserve Gıda",
      "en": "Canned Food"
    },
    "slug": "konserve-gida",
    "image_url": "/mock/can-chickpea.svg",
    "position": 5
  },
  {
    "id": "c0000000-0000-4000-8000-000000000006",
    "name": {
      "tr": "Evcil Hayvan Maması",
      "en": "Pet Food"
    },
    "slug": "evcil-hayvan-mamasi",
    "image_url": "/mock/pet-can-cat.svg",
    "position": 6
  }
]

export const mockProducts: Product[] = [
  {
    "id": "a0000000-0000-4000-8000-000000000001",
    "slug": "suzme-cicek-bali-850-g",
    "name": {
      "tr": "Süzme Çiçek Balı 850 g",
      "en": "Strained Blossom Honey 850 g"
    },
    "description": {
      "tr": "Yayla çiçeklerinden elde edilen, katkısız ve süzme çiçek balı. Kahvaltıların vazgeçilmezi.",
      "en": "Pure strained blossom honey from highland flowers, with nothing added. A breakfast staple."
    },
    "price_kurus": 38900,
    "compare_at_kurus": 44900,
    "stock": 40,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000001",
    "created_at": "2026-11-10T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000010",
        "url": "/mock/honey-jar.svg",
        "position": 0,
        "alt": "Süzme Çiçek Balı 850 g"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000011",
        "url": "/mock/honeycomb.svg",
        "position": 1,
        "alt": "Süzme Çiçek Balı 850 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000002",
    "slug": "karadeniz-kestane-bali-850-g",
    "name": {
      "tr": "Karadeniz Kestane Balı 850 g",
      "en": "Black Sea Chestnut Honey 850 g"
    },
    "description": {
      "tr": "Koyu renkli, yoğun aromalı Karadeniz kestane balı. Hafif acımsı, kendine özgü lezzeti vardır.",
      "en": "Dark, richly aromatic chestnut honey from the Black Sea. Slightly bitter with a distinctive taste."
    },
    "price_kurus": 52900,
    "compare_at_kurus": null,
    "stock": 4,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000001",
    "created_at": "2026-11-11T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000020",
        "url": "/mock/honey-jar-dark.svg",
        "position": 0,
        "alt": "Karadeniz Kestane Balı 850 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000003",
    "slug": "petek-bal-500-g",
    "name": {
      "tr": "Petek Bal 500 g",
      "en": "Honeycomb 500 g"
    },
    "description": {
      "tr": "Arıların ördüğü petekle birlikte, doğal haliyle sunulan bal. Peteği de yenir.",
      "en": "Honey served in its natural comb, just as the bees made it. The comb is edible too."
    },
    "price_kurus": 69900,
    "compare_at_kurus": 79900,
    "stock": 12,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000001",
    "created_at": "2026-11-12T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000030",
        "url": "/mock/honeycomb.svg",
        "position": 0,
        "alt": "Petek Bal 500 g"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000031",
        "url": "/mock/honey-jar.svg",
        "position": 1,
        "alt": "Petek Bal 500 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000004",
    "slug": "cikolatali-whey-protein-2-kg",
    "name": {
      "tr": "Çikolatalı Whey Protein 2 kg",
      "en": "Chocolate Whey Protein 2 kg"
    },
    "description": {
      "tr": "Her porsiyonda 24 g protein içeren, yoğun çikolata aromalı whey protein tozu. 66 porsiyon.",
      "en": "Chocolate whey protein powder with 24 g of protein per serving. 66 servings."
    },
    "price_kurus": 189900,
    "compare_at_kurus": 229900,
    "stock": 30,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000002",
    "created_at": "2026-11-13T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000040",
        "url": "/mock/whey-choc.svg",
        "position": 0,
        "alt": "Çikolatalı Whey Protein 2 kg"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000005",
    "slug": "vanilyali-whey-protein-1-kg",
    "name": {
      "tr": "Vanilyalı Whey Protein 1 kg",
      "en": "Vanilla Whey Protein 1 kg"
    },
    "description": {
      "tr": "Kolay karışan, hafif vanilya aromalı whey protein. Süt ya da suyla hazırlanır. 33 porsiyon.",
      "en": "Easy-mixing whey protein with a light vanilla flavour. Mix with milk or water. 33 servings."
    },
    "price_kurus": 109900,
    "compare_at_kurus": null,
    "stock": 45,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000002",
    "created_at": "2026-11-14T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000050",
        "url": "/mock/whey-vanilla.svg",
        "position": 0,
        "alt": "Vanilyalı Whey Protein 1 kg"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000051",
        "url": "/mock/whey-choc.svg",
        "position": 1,
        "alt": "Vanilyalı Whey Protein 1 kg"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000006",
    "slug": "bebek-vucut-losyonu-300-ml",
    "name": {
      "tr": "Bebek Vücut Losyonu 300 ml",
      "en": "Baby Body Lotion 300 ml"
    },
    "description": {
      "tr": "Hassas bebek cildi için nemlendirici losyon. Parfümsüz ve dermatolojik olarak test edilmiştir.",
      "en": "Moisturising lotion for delicate baby skin. Fragrance-free and dermatologically tested."
    },
    "price_kurus": 14900,
    "compare_at_kurus": null,
    "stock": 60,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-11-15T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000060",
        "url": "/mock/baby-lotion.svg",
        "position": 0,
        "alt": "Bebek Vücut Losyonu 300 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000007",
    "slug": "bebek-sampuani-400-ml",
    "name": {
      "tr": "Bebek Şampuanı 400 ml",
      "en": "Baby Shampoo 400 ml"
    },
    "description": {
      "tr": "Gözleri yakmayan, yumuşak formüllü bebek şampuanı. Saçları nazikçe temizler.",
      "en": "Tear-free baby shampoo with a gentle formula that cleans hair softly."
    },
    "price_kurus": 12900,
    "compare_at_kurus": null,
    "stock": 52,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-11-16T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000070",
        "url": "/mock/baby-shampoo.svg",
        "position": 0,
        "alt": "Bebek Şampuanı 400 ml"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000071",
        "url": "/mock/baby-lotion.svg",
        "position": 1,
        "alt": "Bebek Şampuanı 400 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000008",
    "slug": "bebek-islak-mendil-3-lu-paket",
    "name": {
      "tr": "Bebek Islak Mendil 3'lü Paket",
      "en": "Baby Wipes 3-Pack"
    },
    "description": {
      "tr": "Alkolsüz, parfümsüz ve yumuşak dokulu ıslak mendil. 3 paket x 90 adet.",
      "en": "Alcohol-free, fragrance-free and soft wet wipes. 3 packs of 90."
    },
    "price_kurus": 9900,
    "compare_at_kurus": 11900,
    "stock": 0,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000001",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-11-17T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000080",
        "url": "/mock/baby-wipes.svg",
        "position": 0,
        "alt": "Bebek Islak Mendil 3'lü Paket"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000009",
    "slug": "blue-bubble-dogal-camasir-deterjani-3-l",
    "name": {
      "tr": "Blue Bubble Doğal Çamaşır Deterjanı 3 L",
      "en": "Blue Bubble Natural Laundry Detergent 3 L"
    },
    "description": {
      "tr": "Bitkisel içerikli sıvı çamaşır deterjanı. Yaklaşık 40 yıkama için yeterlidir.",
      "en": "Plant-based liquid laundry detergent. Enough for about 40 washes."
    },
    "price_kurus": 24900,
    "compare_at_kurus": null,
    "stock": 36,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000002",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-11-18T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000090",
        "url": "/mock/detergent-blue.svg",
        "position": 0,
        "alt": "Blue Bubble Doğal Çamaşır Deterjanı 3 L"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000010",
    "slug": "blue-bubble-bebek-guvenli-parfumsuz-deterjan-1-5-l",
    "name": {
      "tr": "Blue Bubble Bebek Güvenli Parfümsüz Deterjan 1,5 L",
      "en": "Blue Bubble Baby-Safe Unscented Detergent 1.5 L"
    },
    "description": {
      "tr": "Bebek kıyafetleri için parfümsüz, hassas ciltlere uygun sıvı deterjan.",
      "en": "Unscented liquid detergent for baby clothes, suitable for sensitive skin."
    },
    "price_kurus": 17900,
    "compare_at_kurus": 19900,
    "stock": 28,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000002",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-11-19T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000100",
        "url": "/mock/detergent-baby.svg",
        "position": 0,
        "alt": "Blue Bubble Bebek Güvenli Parfümsüz Deterjan 1,5 L"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000101",
        "url": "/mock/detergent-blue.svg",
        "position": 1,
        "alt": "Blue Bubble Bebek Güvenli Parfümsüz Deterjan 1,5 L"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000011",
    "slug": "blue-bubble-dogal-bulasik-deterjani-750-ml",
    "name": {
      "tr": "Blue Bubble Doğal Bulaşık Deterjanı 750 ml",
      "en": "Blue Bubble Natural Dish Soap 750 ml"
    },
    "description": {
      "tr": "Yağı kolayca çözen, elleri kurutmayan doğal bulaşık deterjanı.",
      "en": "Natural dish soap that cuts grease easily and is gentle on hands."
    },
    "price_kurus": 8900,
    "compare_at_kurus": 10900,
    "stock": 64,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000002",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-11-20T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000110",
        "url": "/mock/dish-soap.svg",
        "position": 0,
        "alt": "Blue Bubble Doğal Bulaşık Deterjanı 750 ml"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000111",
        "url": "/mock/detergent-blue.svg",
        "position": 1,
        "alt": "Blue Bubble Doğal Bulaşık Deterjanı 750 ml"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000112",
        "url": "/mock/detergent-baby.svg",
        "position": 2,
        "alt": "Blue Bubble Doğal Bulaşık Deterjanı 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000012",
    "slug": "bepurna-haslanmis-nohut-konservesi-400-g",
    "name": {
      "tr": "Bepurna Haşlanmış Nohut Konservesi 400 g",
      "en": "Bepurna Cooked Chickpeas 400 g"
    },
    "description": {
      "tr": "Hazır haşlanmış nohut. Salata, pilav ve yemeklerde pratik kullanım sunar.",
      "en": "Ready-cooked chickpeas, handy for salads, rice and stews."
    },
    "price_kurus": 3900,
    "compare_at_kurus": null,
    "stock": 120,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-11-21T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000120",
        "url": "/mock/can-chickpea.svg",
        "position": 0,
        "alt": "Bepurna Haşlanmış Nohut Konservesi 400 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000013",
    "slug": "bepurna-kozlenmis-kirmizi-biber-680-g",
    "name": {
      "tr": "Bepurna Közlenmiş Kırmızı Biber 680 g",
      "en": "Bepurna Roasted Red Peppers 680 g"
    },
    "description": {
      "tr": "Közlenmiş ve soyulmuş kırmızı biber. Meze ve salatalar için hazırdır.",
      "en": "Roasted and peeled red peppers, ready for mezze and salads."
    },
    "price_kurus": 6900,
    "compare_at_kurus": null,
    "stock": 75,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-11-22T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000130",
        "url": "/mock/can-pepper.svg",
        "position": 0,
        "alt": "Bepurna Közlenmiş Kırmızı Biber 680 g"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000131",
        "url": "/mock/can-chickpea.svg",
        "position": 1,
        "alt": "Bepurna Közlenmiş Kırmızı Biber 680 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000014",
    "slug": "biopaw-somonlu-kedi-konservesi-400-g",
    "name": {
      "tr": "BioPaw Somonlu Kedi Konservesi 400 g",
      "en": "BioPaw Salmon Cat Food 400 g"
    },
    "description": {
      "tr": "Yetişkin kediler için somonlu, tahılsız yaş mama. Yüksek protein içerir.",
      "en": "Grain-free wet food with salmon for adult cats. High in protein."
    },
    "price_kurus": 5900,
    "compare_at_kurus": null,
    "stock": 90,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000004",
    "category_id": "c0000000-0000-4000-8000-000000000006",
    "created_at": "2026-11-23T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000140",
        "url": "/mock/pet-can-cat.svg",
        "position": 0,
        "alt": "BioPaw Somonlu Kedi Konservesi 400 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000015",
    "slug": "biopaw-kuzu-etli-kopek-konservesi-800-g",
    "name": {
      "tr": "BioPaw Kuzu Etli Köpek Konservesi 800 g",
      "en": "BioPaw Lamb Dog Food 800 g"
    },
    "description": {
      "tr": "Yetişkin köpekler için kuzu etli yaş mama. Yapay renklendirici içermez.",
      "en": "Wet food with lamb for adult dogs. No artificial colourings."
    },
    "price_kurus": 8900,
    "compare_at_kurus": 9900,
    "stock": 70,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000004",
    "category_id": "c0000000-0000-4000-8000-000000000006",
    "created_at": "2026-11-24T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000000150",
        "url": "/mock/pet-can-dog.svg",
        "position": 0,
        "alt": "BioPaw Kuzu Etli Köpek Konservesi 800 g"
      },
      {
        "id": "d0000000-0000-4000-8000-000000000151",
        "url": "/mock/pet-can-cat.svg",
        "position": 1,
        "alt": "BioPaw Kuzu Etli Köpek Konservesi 800 g"
      }
    ]
  }
]

export const mockSettings: SiteSettings = {
  bb_enabled: true,
  bb_discount_percent: 15, // the client said 15 to 20, not final
  bb_text: { tr: 'BB Token sahiplerine özel indirimler yakında', en: 'Exclusive discounts for BB Token holders, coming soon' },
  contact_phone: '+90 537 612 81 96', // WhatsApp number from the client's brochure
  contact_email: 'info@example.com', // placeholder
  shipping_flat_kurus: 14990,
  free_shipping_over_kurus: 150000,
  bb_popup_seconds: 30,
  bank_info: '',
  wheel_enabled: true,
  // Example prizes: the client decides the real ones.
  wheel_slices: [
    { label: { tr: '%5 indirim', en: '5% off', fr: '5 % de remise', fa: '۵٪ تخفیف' }, chance: 'high' },
    { label: { tr: 'Ücretsiz kargo', en: 'Free shipping', fr: 'Livraison gratuite', fa: 'ارسال رایگان' }, chance: 'normal' },
    { label: { tr: '%10 indirim', en: '10% off', fr: '10 % de remise', fa: '۱۰٪ تخفیف' }, chance: 'normal' },
    { label: { tr: 'Bir dahaki sefere', en: 'Next time', fr: 'La prochaine fois', fa: 'دفعهٔ بعد' }, chance: 'high' },
    { label: { tr: 'Sürpriz hediye', en: 'Surprise gift', fr: 'Cadeau surprise', fa: 'هدیهٔ غافلگیرکننده' }, chance: 'low' },
    { label: { tr: '%20 indirim', en: '20% off', fr: '20 % de remise', fa: '۲۰٪ تخفیف' }, chance: 'low' },
  ],
}

// Mock orders only (the seed has none). Dates are relative to now so the dashboard always shows "today".
const ago = (hours: number) => new Date(Date.now() - hours * 3600_000).toISOString()
const address = { full_name: 'Ayşe Yılmaz', phone: '+90 532 000 00 00', city: 'İstanbul', district: 'Kadıköy', line: 'Örnek Mah. Deneme Sok. No: 1 D: 2' }
const line = (slug: string, qty: number) => {
  const p = mockProducts.find((x) => x.slug === slug)!
  return { product_id: p.id, name: p.name.tr, price_kurus: p.price_kurus, qty, image_url: p.images[0]?.url ?? null }
}
const order = (n: number, hours: number, status: Order['status'], items: Order['items'], email: string): Order => {
  const subtotal = items.reduce((s, i) => s + i.price_kurus * i.qty, 0)
  const shipping = mockSettings.free_shipping_over_kurus > 0 && subtotal >= mockSettings.free_shipping_over_kurus ? 0 : mockSettings.shipping_flat_kurus
  return {
    id: `00000000-0000-4000-8000-00000000010${n}`, number: `LM-${10000 + n}`, user_id: n === 1 ? MOCK_USER_ID : null, email, status,
    subtotal_kurus: subtotal, shipping_kurus: shipping, total_kurus: subtotal + shipping, address,
    items, iyzico_token: null, iyzico_payment_id: status === 'pending_payment' ? null : `mock-pay-${n}`, created_at: ago(hours),
  }
}
export const MOCK_USER_ID = '00000000-0000-4000-8000-0000000000a1'
export const mockOrders: Order[] = [
  order(3, 1, 'paid', [line('cikolatali-whey-protein-2-kg', 1), line('suzme-cicek-bali-850-g', 2)], 'misafir@example.com'),
  order(2, 30, 'shipped', [line('bebek-sampuani-400-ml', 2)], 'ayse@example.com'),
  order(1, 120, 'delivered', [line('blue-bubble-dogal-camasir-deterjani-3-l', 1), line('biopaw-somonlu-kedi-konservesi-400-g', 6)], 'ayse@example.com'),
]
