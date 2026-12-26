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
  },
  {
    "id": "b0000000-0000-4000-8000-000000000005",
    "name": "Relieve",
    "slug": "relieve",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000006",
    "name": "Neutrevo",
    "slug": "neutrevo",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000007",
    "name": "Denlux",
    "slug": "denlux",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000008",
    "name": "Gian",
    "slug": "gian",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000009",
    "name": "Nassim",
    "slug": "nassim",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000010",
    "name": "Alvea",
    "slug": "alvea",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000011",
    "name": "Pink Home",
    "slug": "pink-home",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000012",
    "name": "Dr. Armour",
    "slug": "dr-armour",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000013",
    "name": "Galaxy",
    "slug": "galaxy",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000014",
    "name": "Unice",
    "slug": "unice",
    "logo_url": null
  },
  {
    "id": "b0000000-0000-4000-8000-000000000015",
    "name": "Neuvie",
    "slug": "neuvie",
    "logo_url": null
  }
]

export const mockCategories: Category[] = [
  {
    "id": "c0000000-0000-4000-8000-000000000007",
    "name": {
      "tr": "Cilt Bakımı",
      "en": "Skin Care",
      "fr": "Soins de la peau",
      "fa": "مراقبت از پوست"
    },
    "slug": "cilt-bakimi",
    "image_url": "/products/relieve-face-moisturizer-75-ml.webp",
    "position": 1
  },
  {
    "id": "c0000000-0000-4000-8000-000000000008",
    "name": {
      "tr": "Saç Bakımı",
      "en": "Hair Care",
      "fr": "Soins capillaires",
      "fa": "مراقبت از مو"
    },
    "slug": "sac-bakimi",
    "image_url": "/products/neutrevo-professional-shampoo.webp",
    "position": 2
  },
  {
    "id": "c0000000-0000-4000-8000-000000000009",
    "name": {
      "tr": "Kişisel Bakım",
      "en": "Personal Care",
      "fr": "Hygiène et soin",
      "fa": "بهداشت فردی"
    },
    "slug": "kisisel-bakim",
    "image_url": "/products/denlux-shower-gel-750-ml.webp",
    "position": 3
  },
  {
    "id": "c0000000-0000-4000-8000-000000000003",
    "name": {
      "tr": "Bebek Ürünleri",
      "en": "Baby Products",
      "fr": "Produits pour bébé",
      "fa": "محصولات کودک"
    },
    "slug": "bebek-urunleri",
    "image_url": "/products/neutrevo-baby-shampoo-300-ml.webp",
    "position": 4
  },
  {
    "id": "c0000000-0000-4000-8000-000000000004",
    "name": {
      "tr": "Temizlik",
      "en": "Cleaning",
      "fr": "Entretien",
      "fa": "شوینده و نظافت"
    },
    "slug": "temizlik",
    "image_url": "/products/gian-glass-cleaner-1000-ml.webp",
    "position": 5
  },
  {
    "id": "c0000000-0000-4000-8000-000000000005",
    "name": {
      "tr": "Konserve Gıda",
      "en": "Canned Food",
      "fr": "Conserves",
      "fa": "کنسروها"
    },
    "slug": "konserve-gida",
    "image_url": "/products/bepurna-tomato-paste.webp",
    "position": 6
  },
  {
    "id": "c0000000-0000-4000-8000-000000000010",
    "name": {
      "tr": "Makarna",
      "en": "Pasta",
      "fr": "Pâtes",
      "fa": "پاستا"
    },
    "slug": "makarna",
    "image_url": "/products/bepurna-group-pasta.webp",
    "position": 7
  },
  {
    "id": "c0000000-0000-4000-8000-000000000001",
    "name": {
      "tr": "Bal",
      "en": "Honey",
      "fr": "Miel",
      "fa": "عسل"
    },
    "slug": "bal",
    "image_url": "/mock/honey-jar.svg",
    "position": 8
  },
  {
    "id": "c0000000-0000-4000-8000-000000000002",
    "name": {
      "tr": "Protein Tozu",
      "en": "Whey Protein",
      "fr": "Protéine whey",
      "fa": "پودر پروتئین"
    },
    "slug": "protein-tozu",
    "image_url": "/mock/whey-choc.svg",
    "position": 9
  },
  {
    "id": "c0000000-0000-4000-8000-000000000006",
    "name": {
      "tr": "Evcil Hayvan Maması",
      "en": "Pet Food",
      "fr": "Nourriture pour animaux",
      "fa": "غذای حیوانات خانگی"
    },
    "slug": "evcil-hayvan-mamasi",
    "image_url": "/mock/pet-can-cat.svg",
    "position": 10
  }
]

export const mockProducts: Product[] = [
  {
    "id": "a0000000-0000-4000-8000-000000000101",
    "slug": "relieve-sivilce-karsiti-jel-50-ml",
    "name": {
      "tr": "Relieve Sivilce Karşıtı Jel 50 ml",
      "en": "Relieve Anti-Acne Gel 50 ml",
      "fr": "Relieve Gel anti-acné 50 ml",
      "fa": "ژل ضد جوش Relieve ۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Sivilce eğilimli ciltlerin günlük bakımı için yüz jeli.",
      "en": "A face gel for the daily care of blemish-prone skin.",
      "fr": "Un gel visage pour le soin quotidien des peaux à imperfections.",
      "fa": "ژل صورت برای مراقبت روزانه از پوست‌های مستعد جوش."
    },
    "price_kurus": 95990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-25T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001010",
        "url": "/products/relieve-anti-acne-gel-50-ml.webp",
        "position": 0,
        "alt": "Relieve Sivilce Karşıtı Jel 50 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000102",
    "slug": "relieve-beyazlatici-krem-50-ml",
    "name": {
      "tr": "Relieve Beyazlatıcı Krem 50 ml",
      "en": "Relieve Whitening Cream 50 ml",
      "fr": "Relieve Crème blanchissante 50 ml",
      "fa": "کرم سفیدکننده Relieve ۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Daha aydınlık görünen bir cilt için bakım kremi.",
      "en": "A care cream for brighter-looking skin.",
      "fr": "Une crème de soin pour une peau d’apparence plus claire.",
      "fa": "کرم مراقبتی برای پوستی با ظاهر روشن‌تر."
    },
    "price_kurus": 74990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-22T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001020",
        "url": "/products/relieve-whitening-cream-50-ml.webp",
        "position": 0,
        "alt": "Relieve Beyazlatıcı Krem 50 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000103",
    "slug": "relieve-cilt-tonu-acici-krem-50-ml",
    "name": {
      "tr": "Relieve Cilt Tonu Açıcı Krem 50 ml",
      "en": "Relieve Lightening Cream 50 ml",
      "fr": "Relieve Crème éclaircissante 50 ml",
      "fa": "کرم روشن‌کننده Relieve ۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Cilt tonunun daha açık görünmesine yönelik bakım kremi.",
      "en": "A care cream made to give the skin tone a lighter look.",
      "fr": "Une crème de soin destinée à éclaircir l’aspect du teint.",
      "fa": "کرم مراقبتی برای روشن‌تر دیده‌شدن رنگ پوست."
    },
    "price_kurus": 105990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-19T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001030",
        "url": "/products/relieve-lightening-cream-50-ml.webp",
        "position": 0,
        "alt": "Relieve Cilt Tonu Açıcı Krem 50 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000104",
    "slug": "relieve-hydra-10-nemlendirici-krem-190-ml",
    "name": {
      "tr": "Relieve Hydra 10 Nemlendirici Krem 190 ml",
      "en": "Relieve Hydra 10 Cream 190 ml",
      "fr": "Relieve Crème Hydra 10 190 ml",
      "fa": "کرم Hydra 10 برند Relieve ۱۹۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Kuru hissedilen ciltler için nemlendirici bakım kremi.",
      "en": "A moisturising care cream for skin that feels dry.",
      "fr": "Une crème hydratante pour les peaux qui tiraillent.",
      "fa": "کرم مرطوب‌کننده برای پوست‌هایی که احساس خشکی دارند."
    },
    "price_kurus": 92990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-17T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001040",
        "url": "/products/relieve-hydra-10-cream-190-ml.webp",
        "position": 0,
        "alt": "Relieve Hydra 10 Nemlendirici Krem 190 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000105",
    "slug": "relieve-yuz-yikama-kopugu-200-ml",
    "name": {
      "tr": "Relieve Yüz Yıkama Köpüğü 200 ml",
      "en": "Relieve Foam Facial Wash 200 ml",
      "fr": "Relieve Mousse nettoyante visage 200 ml",
      "fa": "فوم شستشوی صورت Relieve ۲۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Yüzü günlük olarak temizlemek için köpük formunda yıkama ürünü.",
      "en": "A foaming wash for cleansing the face every day.",
      "fr": "Une mousse pour nettoyer le visage au quotidien.",
      "fa": "شوینده فومی برای پاکسازی روزانه صورت."
    },
    "price_kurus": 55990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-14T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001050",
        "url": "/products/relieve-foam-facial-wash-200-ml.webp",
        "position": 0,
        "alt": "Relieve Yüz Yıkama Köpüğü 200 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000106",
    "slug": "relieve-yuz-tonigi-235-ml",
    "name": {
      "tr": "Relieve Yüz Toniği 235 ml",
      "en": "Relieve Facial Toner 235 ml",
      "fr": "Relieve Lotion tonique visage 235 ml",
      "fa": "تونر صورت Relieve ۲۳۵ میلی‌لیتر"
    },
    "description": {
      "tr": "Yüz temizliğinden sonra kullanılan tonik.",
      "en": "A toner to use after cleansing your face.",
      "fr": "Une lotion tonique à utiliser après le nettoyage du visage.",
      "fa": "تونر برای استفاده پس از پاکسازی صورت."
    },
    "price_kurus": 92990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-12T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001060",
        "url": "/products/relieve-facial-toner-235-ml.webp",
        "position": 0,
        "alt": "Relieve Yüz Toniği 235 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000107",
    "slug": "relieve-yuz-nemlendirici-75-ml",
    "name": {
      "tr": "Relieve Yüz Nemlendirici 75 ml",
      "en": "Relieve Face Moisturizer 75 ml",
      "fr": "Relieve Soin hydratant visage 75 ml",
      "fa": "مرطوب‌کننده صورت Relieve ۷۵ میلی‌لیتر"
    },
    "description": {
      "tr": "Günlük kullanım için yüz nemlendiricisi.",
      "en": "A face moisturiser for everyday use.",
      "fr": "Un soin hydratant pour le visage, à utiliser chaque jour.",
      "fa": "مرطوب‌کننده صورت برای استفاده روزانه."
    },
    "price_kurus": 100990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-10T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001070",
        "url": "/products/relieve-face-moisturizer-75-ml.webp",
        "position": 0,
        "alt": "Relieve Yüz Nemlendirici 75 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000108",
    "slug": "relieve-onarici-bakim-kremi-50-ml",
    "name": {
      "tr": "Relieve Onarıcı Bakım Kremi 50 ml",
      "en": "Relieve Corrective Cream 50 ml",
      "fr": "Relieve Crème correctrice 50 ml",
      "fa": "کرم ترمیم‌کننده Relieve ۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Cildin daha düzgün görünmesine yönelik bakım kremi.",
      "en": "A care cream made to give skin a more even look.",
      "fr": "Une crème de soin pour un aspect de peau plus uniforme.",
      "fa": "کرم مراقبتی برای یکدست‌تر دیده‌شدن پوست."
    },
    "price_kurus": 141990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-09T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001080",
        "url": "/products/relieve-corrective-cream-50-ml.webp",
        "position": 0,
        "alt": "Relieve Onarıcı Bakım Kremi 50 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000109",
    "slug": "relieve-10-c-vitamini-serumu-25-ml",
    "name": {
      "tr": "Relieve %10 C Vitamini Serumu 25 ml",
      "en": "Relieve 10% Vitamin C Serum 25 ml",
      "fr": "Relieve Sérum vitamine C 10 % 25 ml",
      "fa": "سرم ویتامین C ده درصد Relieve ۲۵ میلی‌لیتر"
    },
    "description": {
      "tr": "%10 C vitamini içeren, damlalıklı yüz serumu.",
      "en": "A face serum with 10% vitamin C, in a dropper bottle.",
      "fr": "Un sérum visage à 10 % de vitamine C, en flacon compte-gouttes.",
      "fa": "سرم صورت با ۱۰٪ ویتامین C در بطری قطره‌چکان‌دار."
    },
    "price_kurus": 73990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-07T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001090",
        "url": "/products/relieve-vitamin-c-serum-25-ml.webp",
        "position": 0,
        "alt": "Relieve %10 C Vitamini Serumu 25 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000110",
    "slug": "relieve-hyaluronik-asit-serumu-25-ml",
    "name": {
      "tr": "Relieve Hyaluronik Asit Serumu 25 ml",
      "en": "Relieve Hyaluronic Acid Serum 25 ml",
      "fr": "Relieve Sérum à l’acide hyaluronique 25 ml",
      "fa": "سرم هیالورونیک اسید Relieve ۲۵ میلی‌لیتر"
    },
    "description": {
      "tr": "Hyaluronik asitli, damlalıklı yüz serumu.",
      "en": "A face serum with hyaluronic acid, in a dropper bottle.",
      "fr": "Un sérum visage à l’acide hyaluronique, en flacon compte-gouttes.",
      "fa": "سرم صورت حاوی هیالورونیک اسید در بطری قطره‌چکان‌دار."
    },
    "price_kurus": 108990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000005",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-06T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001100",
        "url": "/products/relieve-hyaluronic-acid-serum-25-ml.webp",
        "position": 0,
        "alt": "Relieve Hyaluronik Asit Serumu 25 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000111",
    "slug": "neutrevo-professional-sampuan",
    "name": {
      "tr": "Neutrevo Professional Şampuan",
      "en": "Neutrevo Professional Shampoo",
      "fr": "Neutrevo Professional Shampooing",
      "fa": "شامپو Neutrevo Professional"
    },
    "description": {
      "tr": "Saçı ve saç derisini temizlemek için şampuan. Beş çeşidinden birini seçin.",
      "en": "A shampoo for washing hair and scalp. Choose one of five types.",
      "fr": "Un shampooing pour laver les cheveux et le cuir chevelu. Choisissez l’une des cinq variantes.",
      "fa": "شامپو برای شستشوی مو و پوست سر. یکی از پنج نوع را انتخاب کنید."
    },
    "price_kurus": 57990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-24T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001110",
        "url": "/products/neutrevo-professional-shampoo.webp",
        "position": 0,
        "alt": "Neutrevo Professional Şampuan"
      }
    ],
    "options": [
      {
        "tr": "No 1 Hyaluronik Asit",
        "en": "No 1 Hyaluronic Acid",
        "fr": "N° 1 Acide hyaluronique",
        "fa": "شماره ۱ هیالورونیک اسید"
      },
      {
        "tr": "No 2 Keratin",
        "en": "No 2 Keratin",
        "fr": "N° 2 Kératine",
        "fa": "شماره ۲ کراتین"
      },
      {
        "tr": "No 3 Siyah Sarımsak",
        "en": "No 3 Black Garlic",
        "fr": "N° 3 Ail noir",
        "fa": "شماره ۳ سیر سیاه"
      },
      {
        "tr": "No 4 Biotin",
        "en": "No 4 Biotin",
        "fr": "N° 4 Biotine",
        "fa": "شماره ۴ بیوتین"
      },
      {
        "tr": "No 5 Shea Yağı ve Argan Yağı",
        "en": "No 5 Shea Butter & Argan Oil",
        "fr": "N° 5 Beurre de karité et huile d’argan",
        "fa": "شماره ۵ کره شی و روغن آرگان"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000112",
    "slug": "neutrevo-professional-sac-kremi",
    "name": {
      "tr": "Neutrevo Professional Saç Kremi",
      "en": "Neutrevo Professional Hair Conditioner",
      "fr": "Neutrevo Professional Après-shampooing",
      "fa": "نرم‌کننده مو Neutrevo Professional"
    },
    "description": {
      "tr": "Şampuandan sonra saçı yumuşatmak için saç kremi. Beş çeşidinden birini seçin.",
      "en": "A conditioner to soften hair after shampooing. Choose one of five types.",
      "fr": "Un après-shampooing pour adoucir les cheveux après le lavage. Choisissez l’une des cinq variantes.",
      "fa": "نرم‌کننده برای لطافت مو پس از شامپو. یکی از پنج نوع را انتخاب کنید."
    },
    "price_kurus": 48990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-21T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001120",
        "url": "/products/neutrevo-professional-conditioner.webp",
        "position": 0,
        "alt": "Neutrevo Professional Saç Kremi"
      }
    ],
    "options": [
      {
        "tr": "No 1 Hyaluronik Asit",
        "en": "No 1 Hyaluronic Acid",
        "fr": "N° 1 Acide hyaluronique",
        "fa": "شماره ۱ هیالورونیک اسید"
      },
      {
        "tr": "No 2 Keratin",
        "en": "No 2 Keratin",
        "fr": "N° 2 Kératine",
        "fa": "شماره ۲ کراتین"
      },
      {
        "tr": "No 3 Siyah Sarımsak",
        "en": "No 3 Black Garlic",
        "fr": "N° 3 Ail noir",
        "fa": "شماره ۳ سیر سیاه"
      },
      {
        "tr": "No 4 Biotin",
        "en": "No 4 Biotin",
        "fr": "N° 4 Biotine",
        "fa": "شماره ۴ بیوتین"
      },
      {
        "tr": "No 5 Shea Yağı ve Argan Yağı",
        "en": "No 5 Shea Butter & Argan Oil",
        "fr": "N° 5 Beurre de karité et huile d’argan",
        "fa": "شماره ۵ کره شی و روغن آرگان"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000113",
    "slug": "neutrevo-professional-durulanmayan-sac-kremi",
    "name": {
      "tr": "Neutrevo Professional Durulanmayan Saç Kremi",
      "en": "Neutrevo Professional Leave-In Conditioner",
      "fr": "Neutrevo Professional Soin sans rinçage",
      "fa": "نرم‌کننده بدون آبکشی Neutrevo Professional"
    },
    "description": {
      "tr": "Saçta bırakılarak kullanılan bakım kremi. Beş çeşidinden birini seçin.",
      "en": "A conditioner that stays in your hair, no rinsing. Choose one of five types.",
      "fr": "Un soin capillaire qui se laisse poser, sans rinçage. Choisissez l’une des cinq variantes.",
      "fa": "نرم‌کننده‌ای که روی مو می‌ماند و آبکشی نمی‌خواهد. یکی از پنج نوع را انتخاب کنید."
    },
    "price_kurus": 37990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-18T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001130",
        "url": "/products/neutrevo-professional-leave-in-conditioner.webp",
        "position": 0,
        "alt": "Neutrevo Professional Durulanmayan Saç Kremi"
      }
    ],
    "options": [
      {
        "tr": "No 1 Hyaluronik Asit",
        "en": "No 1 Hyaluronic Acid",
        "fr": "N° 1 Acide hyaluronique",
        "fa": "شماره ۱ هیالورونیک اسید"
      },
      {
        "tr": "No 2 Keratin",
        "en": "No 2 Keratin",
        "fr": "N° 2 Kératine",
        "fa": "شماره ۲ کراتین"
      },
      {
        "tr": "No 3 Siyah Sarımsak",
        "en": "No 3 Black Garlic",
        "fr": "N° 3 Ail noir",
        "fa": "شماره ۳ سیر سیاه"
      },
      {
        "tr": "No 4 Biotin",
        "en": "No 4 Biotin",
        "fr": "N° 4 Biotine",
        "fa": "شماره ۴ بیوتین"
      },
      {
        "tr": "No 5 Shea Yağı ve Argan Yağı",
        "en": "No 5 Shea Butter & Argan Oil",
        "fr": "N° 5 Beurre de karité et huile d’argan",
        "fa": "شماره ۵ کره شی و روغن آرگان"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000114",
    "slug": "neutrevo-professional-sac-serumu",
    "name": {
      "tr": "Neutrevo Professional Saç Serumu",
      "en": "Neutrevo Professional Hair Serum",
      "fr": "Neutrevo Professional Sérum capillaire",
      "fa": "سرم مو Neutrevo Professional"
    },
    "description": {
      "tr": "Damlalıklı şişede saç bakım serumu. Beş çeşidinden birini seçin.",
      "en": "A hair care serum in a dropper bottle. Choose one of five types.",
      "fr": "Un sérum de soin capillaire en flacon compte-gouttes. Choisissez l’une des cinq variantes.",
      "fa": "سرم مراقبت از مو در بطری قطره‌چکان‌دار. یکی از پنج نوع را انتخاب کنید."
    },
    "price_kurus": 36990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-16T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001140",
        "url": "/products/neutrevo-professional-hair-serum.webp",
        "position": 0,
        "alt": "Neutrevo Professional Saç Serumu"
      }
    ],
    "options": [
      {
        "tr": "No 1 Hyaluronik Asit",
        "en": "No 1 Hyaluronic Acid",
        "fr": "N° 1 Acide hyaluronique",
        "fa": "شماره ۱ هیالورونیک اسید"
      },
      {
        "tr": "No 2 Keratin",
        "en": "No 2 Keratin",
        "fr": "N° 2 Kératine",
        "fa": "شماره ۲ کراتین"
      },
      {
        "tr": "No 3 Siyah Sarımsak",
        "en": "No 3 Black Garlic",
        "fr": "N° 3 Ail noir",
        "fa": "شماره ۳ سیر سیاه"
      },
      {
        "tr": "No 4 Biotin",
        "en": "No 4 Biotin",
        "fr": "N° 4 Biotine",
        "fa": "شماره ۴ بیوتین"
      },
      {
        "tr": "No 5 Shea Yağı ve Argan Yağı",
        "en": "No 5 Shea Butter & Argan Oil",
        "fr": "N° 5 Beurre de karité et huile d’argan",
        "fa": "شماره ۵ کره شی و روغن آرگان"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000115",
    "slug": "neutrevo-professional-sac-maskesi",
    "name": {
      "tr": "Neutrevo Professional Saç Maskesi",
      "en": "Neutrevo Professional Hair Mask",
      "fr": "Neutrevo Professional Masque capillaire",
      "fa": "ماسک مو Neutrevo Professional"
    },
    "description": {
      "tr": "Kavanozda, düzenli saç bakımı için maske. Beş çeşidinden birini seçin.",
      "en": "A hair mask in a jar for regular hair care. Choose one of five types.",
      "fr": "Un masque en pot pour l’entretien régulier des cheveux. Choisissez l’une des cinq variantes.",
      "fa": "ماسک مو در ظرف شیشه‌ای برای مراقبت منظم. یکی از پنج نوع را انتخاب کنید."
    },
    "price_kurus": 82990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-13T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001150",
        "url": "/products/neutrevo-professional-hair-mask.webp",
        "position": 0,
        "alt": "Neutrevo Professional Saç Maskesi"
      }
    ],
    "options": [
      {
        "tr": "No 1 Hyaluronik Asit",
        "en": "No 1 Hyaluronic Acid",
        "fr": "N° 1 Acide hyaluronique",
        "fa": "شماره ۱ هیالورونیک اسید"
      },
      {
        "tr": "No 2 Keratin",
        "en": "No 2 Keratin",
        "fr": "N° 2 Kératine",
        "fa": "شماره ۲ کراتین"
      },
      {
        "tr": "No 3 Siyah Sarımsak",
        "en": "No 3 Black Garlic",
        "fr": "N° 3 Ail noir",
        "fa": "شماره ۳ سیر سیاه"
      },
      {
        "tr": "No 4 Biotin",
        "en": "No 4 Biotin",
        "fr": "N° 4 Biotine",
        "fa": "شماره ۴ بیوتین"
      },
      {
        "tr": "No 5 Shea Yağı ve Argan Yağı",
        "en": "No 5 Shea Butter & Argan Oil",
        "fr": "N° 5 Beurre de karité et huile d’argan",
        "fa": "شماره ۵ کره شی و روغن آرگان"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000116",
    "slug": "denlux-dus-jeli-750-ml",
    "name": {
      "tr": "Denlux Duş Jeli 750 ml",
      "en": "Denlux Shower Gel 750 ml",
      "fr": "Denlux Gel douche 750 ml",
      "fa": "شامپو بدن Denlux ۷۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Banyo ve duşta vücudu yıkamak için duş jeli.",
      "en": "A shower gel for washing in the bath or shower.",
      "fr": "Un gel douche pour se laver sous la douche ou dans le bain.",
      "fa": "شامپو بدن برای استفاده در حمام."
    },
    "price_kurus": 12990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000007",
    "category_id": "c0000000-0000-4000-8000-000000000009",
    "created_at": "2026-12-23T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001160",
        "url": "/products/denlux-shower-gel-750-ml.webp",
        "position": 0,
        "alt": "Denlux Duş Jeli 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000117",
    "slug": "neutrevo-baby-bebek-sampuani-300-ml",
    "name": {
      "tr": "Neutrevo Baby Bebek Şampuanı 300 ml",
      "en": "Neutrevo Baby Shampoo 300 ml",
      "fr": "Neutrevo Baby Shampooing bébé 300 ml",
      "fa": "شامپو بچه Neutrevo Baby ۳۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bebeklerin saçını yıkamak için şampuan.",
      "en": "A shampoo for washing your baby’s hair.",
      "fr": "Un shampooing pour laver les cheveux de bébé.",
      "fa": "شامپو برای شستن موی کودک."
    },
    "price_kurus": 6990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-24T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001170",
        "url": "/products/neutrevo-baby-shampoo-300-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Bebek Şampuanı 300 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000118",
    "slug": "neutrevo-baby-bebek-sac-ve-vucut-sampuani-300-ml",
    "name": {
      "tr": "Neutrevo Baby Bebek Saç ve Vücut Şampuanı 300 ml",
      "en": "Neutrevo Baby Shampoo & Shower Gel 300 ml",
      "fr": "Neutrevo Baby Shampooing et gel lavant bébé 300 ml",
      "fa": "شامپو سر و بدن بچه Neutrevo Baby ۳۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bebeğin saçı ve vücudu için tek şişede yıkama ürünü.",
      "en": "One wash for both your baby’s hair and body.",
      "fr": "Un seul produit lavant pour les cheveux et le corps de bébé.",
      "fa": "یک شوینده برای مو و بدن کودک."
    },
    "price_kurus": 15990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-21T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001180",
        "url": "/products/neutrevo-baby-shampoo-shower-gel-300-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Bebek Saç ve Vücut Şampuanı 300 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000119",
    "slug": "neutrevo-baby-bebek-vucut-losyonu-300-ml",
    "name": {
      "tr": "Neutrevo Baby Bebek Vücut Losyonu 300 ml",
      "en": "Neutrevo Baby Body Lotion 300 ml",
      "fr": "Neutrevo Baby Lait corporel bébé 300 ml",
      "fa": "لوسیون بدن بچه Neutrevo Baby ۳۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Banyodan sonra bebeğin cildine sürülen vücut losyonu.",
      "en": "A body lotion for your baby’s skin after bath time.",
      "fr": "Un lait à appliquer sur la peau de bébé après le bain.",
      "fa": "لوسیون برای پوست کودک پس از حمام."
    },
    "price_kurus": 8990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-19T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001190",
        "url": "/products/neutrevo-baby-body-lotion-300-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Bebek Vücut Losyonu 300 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000120",
    "slug": "neutrevo-baby-bebek-yagi-300-ml",
    "name": {
      "tr": "Neutrevo Baby Bebek Yağı 300 ml",
      "en": "Neutrevo Baby Body Oil 300 ml",
      "fr": "Neutrevo Baby Huile corporelle bébé 300 ml",
      "fa": "روغن بدن بچه Neutrevo Baby ۳۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bebek bakımı ve masajı için vücut yağı.",
      "en": "A body oil for baby care and massage.",
      "fr": "Une huile pour le soin et le massage de bébé.",
      "fa": "روغن بدن برای مراقبت و ماساژ کودک."
    },
    "price_kurus": 32990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-16T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001200",
        "url": "/products/neutrevo-baby-body-oil-300-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Bebek Yağı 300 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000121",
    "slug": "neutrevo-baby-pisik-kremi-50-ml",
    "name": {
      "tr": "Neutrevo Baby Pişik Kremi 50 ml",
      "en": "Neutrevo Baby Nappy Rash Cream 50 ml",
      "fr": "Neutrevo Baby Crème pour le change 50 ml",
      "fa": "کرم پای بچه Neutrevo Baby ۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bez değişiminde bez bölgesine sürülen bakım kremi.",
      "en": "A care cream for the nappy area at changing time.",
      "fr": "Une crème de soin pour le siège, au moment du change.",
      "fa": "کرم مراقبتی برای ناحیه پوشک هنگام تعویض."
    },
    "price_kurus": 27990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-14T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001210",
        "url": "/products/neutrevo-baby-nappy-rash-cream-50-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Pişik Kremi 50 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000122",
    "slug": "neutrevo-baby-kiz-bebek-vucut-spreyi-125-ml",
    "name": {
      "tr": "Neutrevo Baby Kız Bebek Vücut Spreyi 125 ml",
      "en": "Neutrevo Baby Girl Body Mist 125 ml",
      "fr": "Neutrevo Baby Brume corporelle bébé fille 125 ml",
      "fa": "بادی میست دخترانه Neutrevo Baby ۱۲۵ میلی‌لیتر"
    },
    "description": {
      "tr": "Kız bebekler için hoş kokulu vücut spreyi.",
      "en": "A scented body mist for baby girls.",
      "fr": "Une brume parfumée pour les petites filles.",
      "fa": "اسپری خوشبوکننده بدن برای دختربچه‌ها."
    },
    "price_kurus": 26990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-12T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001220",
        "url": "/products/neutrevo-baby-girl-body-mist-125-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Kız Bebek Vücut Spreyi 125 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000123",
    "slug": "neutrevo-baby-erkek-bebek-vucut-spreyi-125-ml",
    "name": {
      "tr": "Neutrevo Baby Erkek Bebek Vücut Spreyi 125 ml",
      "en": "Neutrevo Baby Boy Body Mist 125 ml",
      "fr": "Neutrevo Baby Brume corporelle bébé garçon 125 ml",
      "fa": "بادی میست پسرانه Neutrevo Baby ۱۲۵ میلی‌لیتر"
    },
    "description": {
      "tr": "Erkek bebekler için hoş kokulu vücut spreyi.",
      "en": "A scented body mist for baby boys.",
      "fr": "Une brume parfumée pour les petits garçons.",
      "fa": "اسپری خوشبوکننده بدن برای پسربچه‌ها."
    },
    "price_kurus": 11990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-10T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001230",
        "url": "/products/neutrevo-baby-boy-body-mist-125-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Erkek Bebek Vücut Spreyi 125 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000124",
    "slug": "neutrevo-baby-islak-mendil-120-yaprak",
    "name": {
      "tr": "Neutrevo Baby Islak Mendil 120 Yaprak",
      "en": "Neutrevo Baby Wet Wipes 120 pcs",
      "fr": "Neutrevo Baby Lingettes bébé, 120 pièces",
      "fa": "دستمال مرطوب بچه Neutrevo Baby ۱۲۰ عددی"
    },
    "description": {
      "tr": "Alt değiştirirken ve gün içinde temizlik için ıslak mendil.",
      "en": "Wet wipes for nappy changes and quick clean-ups.",
      "fr": "Des lingettes pour le change et les petits nettoyages.",
      "fa": "دستمال مرطوب برای تعویض پوشک و تمیزکاری روزانه."
    },
    "price_kurus": 11990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-08T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001240",
        "url": "/products/neutrevo-baby-wet-wipes-120.webp",
        "position": 0,
        "alt": "Neutrevo Baby Islak Mendil 120 Yaprak"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000125",
    "slug": "neutrevo-baby-sivi-camasir-deterjani-740-ml",
    "name": {
      "tr": "Neutrevo Baby Sıvı Çamaşır Deterjanı 740 ml",
      "en": "Neutrevo Baby Liquid Laundry Detergent 740 ml",
      "fr": "Neutrevo Baby Lessive liquide bébé 740 ml",
      "fa": "مایع لباسشویی کودک Neutrevo Baby ۷۴۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bebek çamaşırlarını yıkamak için sıvı deterjan.",
      "en": "A liquid detergent for washing baby clothes.",
      "fr": "Une lessive liquide pour le linge de bébé.",
      "fa": "مایع شوینده برای لباس کودک."
    },
    "price_kurus": 20990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000003",
    "created_at": "2026-12-06T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001250",
        "url": "/products/neutrevo-baby-laundry-detergent-740-ml.webp",
        "position": 0,
        "alt": "Neutrevo Baby Sıvı Çamaşır Deterjanı 740 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000126",
    "slug": "gian-aceprin-temizleyici-750-ml",
    "name": {
      "tr": "Gian Aceprin Temizleyici 750 ml",
      "en": "Gian Aceprin Cleaner 750 ml",
      "fr": "Gian Nettoyant Aceprin 750 ml",
      "fa": "پاک‌کننده Aceprin برند Gian ۷۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Sprey başlıklı şişede ev temizliği için temizleyici.",
      "en": "A household cleaner in a spray bottle.",
      "fr": "Un nettoyant ménager en flacon pulvérisateur.",
      "fa": "پاک‌کننده خانگی در بطری اسپری."
    },
    "price_kurus": 14990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000008",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-25T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001260",
        "url": "/products/gian-aceprin-cleaner-750-ml.webp",
        "position": 0,
        "alt": "Gian Aceprin Temizleyici 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000127",
    "slug": "gian-sivi-bulasik-deterjani-739-ml",
    "name": {
      "tr": "Gian Sıvı Bulaşık Deterjanı 739 ml",
      "en": "Gian Dishwashing Liquid 739 ml",
      "fr": "Gian Liquide vaisselle 739 ml",
      "fa": "مایع ظرفشویی Gian ۷۳۹ میلی‌لیتر"
    },
    "description": {
      "tr": "Elde bulaşık yıkamak için sıvı deterjan. Elma, portakal ve limon seçenekleri vardır.",
      "en": "A liquid for washing dishes by hand, in apple, orange or lemon.",
      "fr": "Un liquide pour la vaisselle à la main, à la pomme, à l’orange ou au citron.",
      "fa": "مایع ظرفشویی دستی با رایحه سیب، پرتقال یا لیمو."
    },
    "price_kurus": 16990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000008",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-23T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001270",
        "url": "/products/gian-dishwashing-liquid-739-ml.webp",
        "position": 0,
        "alt": "Gian Sıvı Bulaşık Deterjanı 739 ml"
      }
    ],
    "options": [
      {
        "tr": "Elma",
        "en": "Apple",
        "fr": "Pomme",
        "fa": "سیب"
      },
      {
        "tr": "Portakal",
        "en": "Orange",
        "fr": "Orange",
        "fa": "پرتقال"
      },
      {
        "tr": "Limon",
        "en": "Lemon",
        "fr": "Citron",
        "fa": "لیمو"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000128",
    "slug": "konsantre-yuzey-temizleyici-parfumu-125-ml",
    "name": {
      "tr": "Konsantre Yüzey Temizleyici Parfümü 125 ml",
      "en": "Concentrated Surface Cleaner Perfume 125 ml",
      "fr": "Parfum concentré pour nettoyant de surfaces 125 ml",
      "fa": "عطر غلیظ پاک‌کننده سطوح ۱۲۵ میلی‌لیتر"
    },
    "description": {
      "tr": "Yer ve yüzey temizliğinde hoş koku için konsantre parfüm.",
      "en": "A concentrated perfume to add scent when cleaning floors and surfaces.",
      "fr": "Un parfum concentré pour parfumer le nettoyage des sols et des surfaces.",
      "fa": "عطر غلیظ برای خوشبو کردن هنگام نظافت کف و سطوح."
    },
    "price_kurus": 12990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": null,
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-22T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001280",
        "url": "/products/surface-cleaner-perfume-125-ml.webp",
        "position": 0,
        "alt": "Konsantre Yüzey Temizleyici Parfümü 125 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000129",
    "slug": "gian-sivi-camasir-deterjani-3-l",
    "name": {
      "tr": "Gian Sıvı Çamaşır Deterjanı 3 L",
      "en": "Gian Liquid Laundry Detergent 3 L",
      "fr": "Gian Lessive liquide 3 L",
      "fa": "مایع لباسشویی Gian ۳ لیتر"
    },
    "description": {
      "tr": "Renkli ve beyaz çamaşırlar için sıvı deterjan. Çamaşırınıza uygun olanı seçin.",
      "en": "A liquid detergent for colours and whites. Pick the one that suits your laundry.",
      "fr": "Une lessive liquide pour le linge de couleur et le blanc. Choisissez celle qui convient.",
      "fa": "مایع لباسشویی برای لباس‌های رنگی و سفید. نوع مناسب را انتخاب کنید."
    },
    "price_kurus": 71990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000008",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-20T09:00:00Z",
    "images": [],
    "options": [
      {
        "tr": "Renkliler: Okyanus Esintisi",
        "en": "Colours: Ocean Breeze",
        "fr": "Couleurs : Brise océane",
        "fa": "رنگی: نسیم اقیانوس"
      },
      {
        "tr": "Renkliler: Gül",
        "en": "Colours: Rose",
        "fr": "Couleurs : Rose",
        "fa": "رنگی: رز"
      },
      {
        "tr": "Renkliler: Çiçek",
        "en": "Colours: Floral",
        "fr": "Couleurs : Floral",
        "fa": "رنگی: گل"
      },
      {
        "tr": "Beyazlar: Okyanus Esintisi",
        "en": "Whites: Ocean Breeze",
        "fr": "Blanc : Brise océane",
        "fa": "سفید: نسیم اقیانوس"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000130",
    "slug": "gian-camasir-yumusatici-3-l",
    "name": {
      "tr": "Gian Çamaşır Yumuşatıcı 3 L",
      "en": "Gian Fabric Softener 3 L",
      "fr": "Gian Adoucissant 3 L",
      "fa": "نرم‌کننده لباس Gian ۳ لیتر"
    },
    "description": {
      "tr": "Çamaşırları yumuşatmak ve güzel kokutmak için yumuşatıcı.",
      "en": "A softener that leaves laundry soft and scented.",
      "fr": "Un adoucissant pour un linge doux et parfumé.",
      "fa": "نرم‌کننده برای لطافت و خوشبویی لباس."
    },
    "price_kurus": 52990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000008",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-20T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001300",
        "url": "/products/gian-fabric-softener-3-l.webp",
        "position": 0,
        "alt": "Gian Çamaşır Yumuşatıcı 3 L"
      }
    ],
    "options": [
      {
        "tr": "Lavanta",
        "en": "Lavender",
        "fr": "Lavande",
        "fa": "اسطوخودوس"
      },
      {
        "tr": "Okyanus",
        "en": "Ocean",
        "fr": "Océan",
        "fa": "اقیانوس"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000131",
    "slug": "gian-cam-temizleyici-1000-ml",
    "name": {
      "tr": "Gian Cam Temizleyici 1000 ml",
      "en": "Gian Glass Cleaner 1000 ml",
      "fr": "Gian Nettoyant vitres 1000 ml",
      "fa": "شیشه‌شوی Gian ۱۰۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Cam, pencere ve aynaları silmek için sprey temizleyici.",
      "en": "A spray cleaner for glass, windows and mirrors.",
      "fr": "Un nettoyant en spray pour vitres, fenêtres et miroirs.",
      "fa": "اسپری پاک‌کننده شیشه، پنجره و آینه."
    },
    "price_kurus": 20990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000008",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-17T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001310",
        "url": "/products/gian-glass-cleaner-1000-ml.webp",
        "position": 0,
        "alt": "Gian Cam Temizleyici 1000 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000132",
    "slug": "nassim-oda-kokusu-400-ml",
    "name": {
      "tr": "Nassim Oda Kokusu 400 ml",
      "en": "Nassim Air Freshener 400 ml",
      "fr": "Nassim Désodorisant d’intérieur 400 ml",
      "fa": "خوشبوکننده هوا Nassim ۴۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Ev ve iş yeri için sprey oda kokusu.",
      "en": "A spray air freshener for home or work.",
      "fr": "Un désodorisant en spray pour la maison ou le bureau.",
      "fa": "اسپری خوشبوکننده برای خانه و محل کار."
    },
    "price_kurus": 24990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000009",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-17T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001320",
        "url": "/products/nassim-air-freshener-400-ml.webp",
        "position": 0,
        "alt": "Nassim Oda Kokusu 400 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000133",
    "slug": "alvea-genital-bolge-temizleme-jeli-250-ml",
    "name": {
      "tr": "Alvea Genital Bölge Temizleme Jeli 250 ml",
      "en": "Alvea Intimate Wash Gel 250 ml",
      "fr": "Alvea Gel lavant intime 250 ml",
      "fa": "ژل شستشوی بانوان Alvea ۲۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Dış genital bölgenin günlük temizliği için yıkama jeli.",
      "en": "A wash gel for daily external intimate cleansing.",
      "fr": "Un gel lavant pour la toilette intime externe au quotidien.",
      "fa": "ژل شوینده برای نظافت روزانه ناحیه خارجی تناسلی."
    },
    "price_kurus": 28990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000010",
    "category_id": "c0000000-0000-4000-8000-000000000009",
    "created_at": "2026-12-21T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001330",
        "url": "/products/alvea-intimate-wash-250-ml.webp",
        "position": 0,
        "alt": "Alvea Genital Bölge Temizleme Jeli 250 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000134",
    "slug": "pink-home-yag-ve-leke-cikarici-500-ml",
    "name": {
      "tr": "Pink Home Yağ ve Leke Çıkarıcı 500 ml",
      "en": "Pink Home Degreaser & Stain Remover 500 ml",
      "fr": "Pink Home Dégraissant détachant 500 ml",
      "fa": "چربی‌زدا و لکه‌بر Pink Home ۵۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Yağ ve lekeleri temizlemek için sprey.",
      "en": "A spray for cleaning off grease and stains.",
      "fr": "Un spray pour enlever la graisse et les taches.",
      "fa": "اسپری برای پاک کردن چربی و لکه."
    },
    "price_kurus": 20990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000011",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-15T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001340",
        "url": "/products/pink-home-degreaser-stain-remover-500-ml.webp",
        "position": 0,
        "alt": "Pink Home Yağ ve Leke Çıkarıcı 500 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000135",
    "slug": "pink-home-bulasik-makinesi-jeli-750-ml",
    "name": {
      "tr": "Pink Home Bulaşık Makinesi Jeli 750 ml",
      "en": "Pink Home Dishwasher Gel 750 ml",
      "fr": "Pink Home Gel lave-vaisselle 750 ml",
      "fa": "ژل ماشین ظرفشویی Pink Home ۷۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bulaşık makinesi için jel deterjan. 42 yıkamalık.",
      "en": "A gel detergent for the dishwasher, good for 42 washes.",
      "fr": "Un gel pour lave-vaisselle, 42 lavages.",
      "fa": "ژل شوینده ماشین ظرفشویی برای ۴۲ بار شستشو."
    },
    "price_kurus": 71990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000011",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-15T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001350",
        "url": "/products/pink-home-dishwasher-gel-750-ml.webp",
        "position": 0,
        "alt": "Pink Home Bulaşık Makinesi Jeli 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000136",
    "slug": "pink-home-paslanmaz-celik-temizleyici-750-ml",
    "name": {
      "tr": "Pink Home Paslanmaz Çelik Temizleyici 750 ml",
      "en": "Pink Home Stainless Steel Cleaner 750 ml",
      "fr": "Pink Home Nettoyant inox 750 ml",
      "fa": "پاک‌کننده استیل Pink Home ۷۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Paslanmaz çelik yüzeyleri silmek için sprey temizleyici.",
      "en": "A spray cleaner for stainless steel surfaces.",
      "fr": "Un nettoyant en spray pour les surfaces en inox.",
      "fa": "اسپری پاک‌کننده سطوح استیل ضدزنگ."
    },
    "price_kurus": 30990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000011",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-13T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001360",
        "url": "/products/pink-home-stainless-steel-cleaner-750-ml.webp",
        "position": 0,
        "alt": "Pink Home Paslanmaz Çelik Temizleyici 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000137",
    "slug": "pink-home-bulasik-makinesi-temizleyici-250-ml",
    "name": {
      "tr": "Pink Home Bulaşık Makinesi Temizleyici 250 ml",
      "en": "Pink Home Dishwasher Cleaner 250 ml",
      "fr": "Pink Home Nettoyant lave-vaisselle 250 ml",
      "fa": "پاک‌کننده ماشین ظرفشویی Pink Home ۲۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bulaşık makinesinin içini temizlemek için bakım ürünü.",
      "en": "For cleaning the inside of your dishwasher.",
      "fr": "Pour nettoyer l’intérieur du lave-vaisselle.",
      "fa": "برای تمیز کردن داخل ماشین ظرفشویی."
    },
    "price_kurus": 25990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000011",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-13T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001370",
        "url": "/products/pink-home-dishwasher-cleaner-250-ml.webp",
        "position": 0,
        "alt": "Pink Home Bulaşık Makinesi Temizleyici 250 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000138",
    "slug": "pink-home-bulasik-makinesi-parlaticisi-260-ml",
    "name": {
      "tr": "Pink Home Bulaşık Makinesi Parlatıcısı 260 ml",
      "en": "Pink Home Ultimate Shine Rinse Aid 260 ml",
      "fr": "Pink Home Liquide de rinçage 260 ml",
      "fa": "جلادهنده ماشین ظرفشویی Pink Home ۲۶۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Bulaşık makinesinde durulama sırasında parlaklık için kullanılır.",
      "en": "A rinse aid that adds shine in the dishwasher.",
      "fr": "Un liquide de rinçage pour faire briller la vaisselle en machine.",
      "fa": "مایع جلادهنده برای درخشش ظروف در ماشین ظرفشویی."
    },
    "price_kurus": 26990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000011",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-11T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001380",
        "url": "/products/pink-home-rinse-aid-260-ml.webp",
        "position": 0,
        "alt": "Pink Home Bulaşık Makinesi Parlatıcısı 260 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000139",
    "slug": "neutrevo-ahududu-sac-sirkesi-ve-tonigi-400-ml",
    "name": {
      "tr": "Neutrevo Ahududu Saç Sirkesi ve Toniği 400 ml",
      "en": "Neutrevo Raspberry Hair Vinegar & Tonic 400 ml",
      "fr": "Neutrevo Vinaigre et tonique capillaire à la framboise 400 ml",
      "fa": "سرکه و تونیک موی تمشک Neutrevo ۴۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Saç yıkandıktan sonra kullanılan ahududulu saç sirkesi.",
      "en": "A raspberry hair vinegar to use after washing.",
      "fr": "Un vinaigre capillaire à la framboise, à utiliser après le shampooing.",
      "fa": "سرکه موی تمشک برای استفاده پس از شستشو."
    },
    "price_kurus": 26990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000006",
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-11T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001390",
        "url": "/products/neutrevo-raspberry-hair-vinegar-400-ml.webp",
        "position": 0,
        "alt": "Neutrevo Ahududu Saç Sirkesi ve Toniği 400 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000140",
    "slug": "isiya-karsi-sac-koruyucu-200-ml",
    "name": {
      "tr": "Isıya Karşı Saç Koruyucu 200 ml",
      "en": "Heat Protecting 200 ml",
      "fr": "Protecteur de chaleur pour cheveux 200 ml",
      "fa": "محافظ مو در برابر حرارت ۲۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Fön ve düzleştirici gibi ısılı şekillendirmeden önce saça uygulanır.",
      "en": "Apply to hair before heat styling such as blow-drying or straightening.",
      "fr": "À appliquer avant le coiffage à chaud, séchoir ou lisseur.",
      "fa": "پیش از حالت دادن با حرارت مانند سشوار و اتو به مو زده می‌شود."
    },
    "price_kurus": 26990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": null,
    "category_id": "c0000000-0000-4000-8000-000000000008",
    "created_at": "2026-12-09T17:00:00Z",
    "images": []
  },
  {
    "id": "a0000000-0000-4000-8000-000000000141",
    "slug": "dr-armour-cok-amacli-temizleme-spreyi-750-ml",
    "name": {
      "tr": "Dr. Armour Çok Amaçlı Temizleme Spreyi 750 ml",
      "en": "Dr. Armour Multi-Purpose Spray 750 ml",
      "fr": "Dr. Armour Spray multi-usages 750 ml",
      "fa": "اسپری چندمنظوره Dr. Armour ۷۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Evdeki farklı yüzeyleri temizlemek için sprey.",
      "en": "A spray for cleaning various surfaces around the home.",
      "fr": "Un spray pour nettoyer diverses surfaces de la maison.",
      "fa": "اسپری برای تمیز کردن سطوح مختلف خانه."
    },
    "price_kurus": 25990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000012",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-11T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001410",
        "url": "/products/dr-armour-multi-purpose-spray-750-ml.webp",
        "position": 0,
        "alt": "Dr. Armour Çok Amaçlı Temizleme Spreyi 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000142",
    "slug": "blue-bubble-yag-ve-leke-cikarici-1000-ml",
    "name": {
      "tr": "Blue Bubble Yağ ve Leke Çıkarıcı 1000 ml",
      "en": "Blue Bubble Degreaser & Stain Remover 1000 ml",
      "fr": "Blue Bubble Dégraissant détachant 1000 ml",
      "fa": "چربی‌زدا و لکه‌بر Blue Bubble ۱۰۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Mutfaktaki yağ ve lekeleri temizlemek için sprey.",
      "en": "A spray for grease and stains in the kitchen.",
      "fr": "Un spray contre la graisse et les taches dans la cuisine.",
      "fa": "اسپری برای پاک کردن چربی و لکه در آشپزخانه."
    },
    "price_kurus": 20990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000002",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-09T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001420",
        "url": "/products/blue-bubble-degreaser-stain-remover-1000-ml.webp",
        "position": 0,
        "alt": "Blue Bubble Yağ ve Leke Çıkarıcı 1000 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000143",
    "slug": "blue-bubble-biberiyeli-sivi-sabun-400-ml",
    "name": {
      "tr": "Blue Bubble Biberiyeli Sıvı Sabun 400 ml",
      "en": "Blue Bubble Rosemary Hand Soap 400 ml",
      "fr": "Blue Bubble Savon liquide au romarin 400 ml",
      "fa": "مایع دستشویی رزماری Blue Bubble ۴۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Pompalı şişede, biberiyeli sıvı el sabunu.",
      "en": "Rosemary liquid hand soap in a pump bottle.",
      "fr": "Savon liquide pour les mains au romarin, en flacon pompe.",
      "fa": "مایع دستشویی رزماری در بطری پمپی."
    },
    "price_kurus": 12990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000002",
    "category_id": "c0000000-0000-4000-8000-000000000009",
    "created_at": "2026-12-18T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001430",
        "url": "/products/blue-bubble-hand-soap-rosemary-400-ml.webp",
        "position": 0,
        "alt": "Blue Bubble Biberiyeli Sıvı Sabun 400 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000144",
    "slug": "blue-bubble-sivi-camasir-deterjani-4000-ml",
    "name": {
      "tr": "Blue Bubble Sıvı Çamaşır Deterjanı 4000 ml",
      "en": "Blue Bubble Laundry Detergent 4000 ml",
      "fr": "Blue Bubble Lessive liquide 4000 ml",
      "fa": "مایع لباسشویی Blue Bubble ۴۰۰۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Her renk çamaşır için sıvı deterjan.",
      "en": "A liquid detergent for laundry of all colours.",
      "fr": "Une lessive liquide pour le linge de toutes les couleurs.",
      "fa": "مایع لباسشویی برای لباس‌های همه رنگ‌ها."
    },
    "price_kurus": 149990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000002",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-08T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001440",
        "url": "/products/blue-bubble-laundry-detergent-4000-ml.webp",
        "position": 0,
        "alt": "Blue Bubble Sıvı Çamaşır Deterjanı 4000 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000145",
    "slug": "galaxy-dus-jeli-750-ml",
    "name": {
      "tr": "Galaxy Duş Jeli 750 ml",
      "en": "Galaxy Shower Gel 750 ml",
      "fr": "Galaxy Gel douche 750 ml",
      "fa": "شامپو بدن Galaxy ۷۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Banyo ve duş için duş jeli.",
      "en": "A shower gel for bath and shower.",
      "fr": "Un gel douche pour le bain et la douche.",
      "fa": "شامپو بدن برای حمام."
    },
    "price_kurus": 32990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000013",
    "category_id": "c0000000-0000-4000-8000-000000000009",
    "created_at": "2026-12-15T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001450",
        "url": "/products/galaxy-shower-gel-750-ml.webp",
        "position": 0,
        "alt": "Galaxy Duş Jeli 750 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000146",
    "slug": "unice-magic-drop-yuzey-temizleyici-1-l",
    "name": {
      "tr": "Unice Magic Drop Yüzey Temizleyici 1 L",
      "en": "Unice Magic Drop Surface Cleaner 1 L",
      "fr": "Unice Magic Drop Nettoyant surfaces 1 L",
      "fa": "پاک‌کننده سطوح Unice Magic Drop ۱ لیتر"
    },
    "description": {
      "tr": "Yer ve yüzey temizliği için sıvı temizleyici.",
      "en": "A liquid cleaner for floors and surfaces.",
      "fr": "Un nettoyant liquide pour les sols et les surfaces.",
      "fa": "مایع پاک‌کننده کف و سطوح."
    },
    "price_kurus": 44990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000014",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-07T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001460",
        "url": "/products/unice-magic-drop-surface-cleaner-1-l.webp",
        "position": 0,
        "alt": "Unice Magic Drop Yüzey Temizleyici 1 L"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000147",
    "slug": "unice-kuf-sokucu-650-ml",
    "name": {
      "tr": "Unice Küf Sökücü 650 ml",
      "en": "Unice Mould Remover 650 ml",
      "fr": "Unice Anti-moisissures 650 ml",
      "fa": "کپک‌زدا Unice ۶۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Yüzeylerdeki küf lekelerini temizlemek için sprey.",
      "en": "A spray for cleaning mould stains off surfaces.",
      "fr": "Un spray pour nettoyer les traces de moisissure sur les surfaces.",
      "fa": "اسپری برای پاک کردن لکه‌های کپک از سطوح."
    },
    "price_kurus": 18990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000014",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-06T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001470",
        "url": "/products/unice-mould-remover-650-ml.webp",
        "position": 0,
        "alt": "Unice Küf Sökücü 650 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000148",
    "slug": "unice-pas-ve-kirec-sokucu-650-ml",
    "name": {
      "tr": "Unice Pas ve Kireç Sökücü 650 ml",
      "en": "Unice Rust & Lime Remover 650 ml",
      "fr": "Unice Antirouille et anticalcaire 650 ml",
      "fa": "زنگ‌زدا و جرم‌گیر Unice ۶۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Pas ve kireç lekelerini temizlemek için sprey.",
      "en": "A spray for removing rust and limescale marks.",
      "fr": "Un spray contre les traces de rouille et de calcaire.",
      "fa": "اسپری برای پاک کردن لکه‌های زنگ و رسوب آهک."
    },
    "price_kurus": 22990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000014",
    "category_id": "c0000000-0000-4000-8000-000000000004",
    "created_at": "2026-12-05T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001480",
        "url": "/products/unice-rust-lime-remover-650-ml.webp",
        "position": 0,
        "alt": "Unice Pas ve Kireç Sökücü 650 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000149",
    "slug": "neuvie-spf-50-gunes-kremi-50-ml",
    "name": {
      "tr": "Neuvie SPF 50+ Güneş Kremi 50 ml",
      "en": "Neuvie Sunscreen SPF 50+ 50 ml",
      "fr": "Neuvie Crème solaire SPF 50+ 50 ml",
      "fa": "ضدآفتاب SPF 50+ برند Neuvie ۵۰ میلی‌لیتر"
    },
    "description": {
      "tr": "Güneşe çıkmadan önce cilde sürülen SPF 50+ güneş kremi.",
      "en": "An SPF 50+ sunscreen to apply before going out in the sun.",
      "fr": "Une crème solaire SPF 50+ à appliquer avant l’exposition.",
      "fa": "کرم ضدآفتاب SPF 50+ برای استفاده پیش از رفتن زیر آفتاب."
    },
    "price_kurus": 83990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000015",
    "category_id": "c0000000-0000-4000-8000-000000000007",
    "created_at": "2026-12-05T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001490",
        "url": "/products/neuvie-sunscreen-spf-50-50-ml.webp",
        "position": 0,
        "alt": "Neuvie SPF 50+ Güneş Kremi 50 ml"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000150",
    "slug": "bepurna-tavuk-gogsu-parcalari-konservesi",
    "name": {
      "tr": "Bepurna Tavuk Göğsü Parçaları Konservesi",
      "en": "Bepurna Canned Chicken Breast Chunks",
      "fr": "Bepurna Morceaux de blanc de poulet en conserve",
      "fa": "کنسرو تکه‌های سینه مرغ Bepurna"
    },
    "description": {
      "tr": "Konserve tavuk göğsü parçaları. Salata, sandviç ve pratik yemekler için.",
      "en": "Canned chicken breast chunks for salads, sandwiches and quick meals.",
      "fr": "Morceaux de blanc de poulet en conserve, pour salades, sandwichs et repas rapides.",
      "fa": "تکه‌های سینه مرغ کنسروی برای سالاد، ساندویچ و غذای فوری."
    },
    "price_kurus": 10990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-24T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001500",
        "url": "/products/bepurna-chicken.webp",
        "position": 0,
        "alt": "Bepurna Tavuk Göğsü Parçaları Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000151",
    "slug": "bepurna-haslanmis-nohut-konservesi",
    "name": {
      "tr": "Bepurna Haşlanmış Nohut Konservesi",
      "en": "Bepurna Canned Chickpeas",
      "fr": "Bepurna Pois chiches en conserve",
      "fa": "کنسرو نخود Bepurna"
    },
    "description": {
      "tr": "Kullanıma hazır konserve nohut. Salata, pilav ve yemekler için.",
      "en": "Ready-to-use canned chickpeas for salads, rice and stews.",
      "fr": "Pois chiches prêts à l’emploi, pour salades, riz et plats mijotés.",
      "fa": "نخود آماده برای سالاد، پلو و خورش."
    },
    "price_kurus": 5990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-22T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001510",
        "url": "/products/bepurna-chickpeas.webp",
        "position": 0,
        "alt": "Bepurna Haşlanmış Nohut Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000152",
    "slug": "bepurna-konserve-sogus-et-cold-cuts",
    "name": {
      "tr": "Bepurna Konserve Söğüş Et (Cold Cuts)",
      "en": "Bepurna Canned Cold Cuts",
      "fr": "Bepurna Charcuterie en conserve",
      "fa": "کنسرو کالباس Bepurna"
    },
    "description": {
      "tr": "Dilimlenerek tüketilen konserve et ürünü. Sandviç ve kahvaltı için.",
      "en": "A canned meat you can slice, for sandwiches and breakfast.",
      "fr": "Une préparation de viande en conserve à trancher, pour sandwichs et petit-déjeuner.",
      "fa": "فرآورده گوشتی کنسروی قابل برش برای ساندویچ و صبحانه."
    },
    "price_kurus": 11990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-19T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001520",
        "url": "/products/bepurna-cold-cuts.webp",
        "position": 0,
        "alt": "Bepurna Konserve Söğüş Et (Cold Cuts)"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000153",
    "slug": "bepurna-soslu-kozlenmis-patlican-konservesi",
    "name": {
      "tr": "Bepurna Soslu Közlenmiş Patlıcan Konservesi",
      "en": "Bepurna Roasted Eggplant in Sauce",
      "fr": "Bepurna Aubergines grillées en sauce",
      "fa": "کنسرو بادمجان کبابی در سس Bepurna"
    },
    "description": {
      "tr": "Sos içinde közlenmiş patlıcan. Meze veya garnitür olarak sunulur.",
      "en": "Roasted eggplant in sauce, to serve as a starter or a side.",
      "fr": "Aubergines grillées en sauce, à servir en entrée ou en accompagnement.",
      "fa": "بادمجان کبابی در سس، به‌عنوان پیش‌غذا یا دورچین."
    },
    "price_kurus": 7990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-16T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001530",
        "url": "/products/bepurna-eggplant.webp",
        "position": 0,
        "alt": "Bepurna Soslu Közlenmiş Patlıcan Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000154",
    "slug": "bepurna-bezelye-konservesi",
    "name": {
      "tr": "Bepurna Bezelye Konservesi",
      "en": "Bepurna Canned Green Peas",
      "fr": "Bepurna Petits pois en conserve",
      "fa": "کنسرو نخود سبز Bepurna"
    },
    "description": {
      "tr": "Konserve yeşil bezelye. Garnitür, salata ve yemekler için.",
      "en": "Canned green peas for sides, salads and cooking.",
      "fr": "Petits pois en conserve, pour accompagnements, salades et plats.",
      "fa": "نخود سبز کنسروی برای دورچین، سالاد و آشپزی."
    },
    "price_kurus": 5990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-14T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001540",
        "url": "/products/bepurna-green-peas.webp",
        "position": 0,
        "alt": "Bepurna Bezelye Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000155",
    "slug": "bepurna-mantar-konservesi",
    "name": {
      "tr": "Bepurna Mantar Konservesi",
      "en": "Bepurna Canned Mushrooms",
      "fr": "Bepurna Champignons en conserve",
      "fa": "کنسرو قارچ Bepurna"
    },
    "description": {
      "tr": "Dilimlenmiş konserve mantar. Yemek, pizza ve salatalar için.",
      "en": "Sliced canned mushrooms for cooking, pizza and salads.",
      "fr": "Champignons émincés en conserve, pour plats, pizzas et salades.",
      "fa": "قارچ ورقه‌شده کنسروی برای غذا، پیتزا و سالاد."
    },
    "price_kurus": 7990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-12T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001550",
        "url": "/products/bepurna-mushrooms.webp",
        "position": 0,
        "alt": "Bepurna Mantar Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000156",
    "slug": "bepurna-soslu-pinto-fasulye-konservesi",
    "name": {
      "tr": "Bepurna Soslu Pinto Fasulye Konservesi",
      "en": "Bepurna Pinto Beans in Sauce",
      "fr": "Bepurna Haricots pinto en sauce",
      "fa": "کنسرو لوبیا چیتی در سس Bepurna"
    },
    "description": {
      "tr": "Sos içinde hazır pinto fasulyesi. Isıtıp ya da soğuk olarak sunulabilir.",
      "en": "Ready-made pinto beans in sauce, to serve warm or cold.",
      "fr": "Haricots pinto en sauce, à servir chauds ou froids.",
      "fa": "لوبیا چیتی آماده در سس، گرم یا سرد."
    },
    "price_kurus": 6990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-10T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001560",
        "url": "/products/bepurna-pinto-beans.webp",
        "position": 0,
        "alt": "Bepurna Soslu Pinto Fasulye Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000157",
    "slug": "bepurna-kokteyl-sosis-konservesi",
    "name": {
      "tr": "Bepurna Kokteyl Sosis Konservesi",
      "en": "Bepurna Canned Cocktail Sausages",
      "fr": "Bepurna Saucisses cocktail en conserve",
      "fa": "کنسرو سوسیس کوکتل Bepurna"
    },
    "description": {
      "tr": "Konserve kokteyl sosis. Kahvaltı ve atıştırmalıklar için.",
      "en": "Canned cocktail sausages for breakfast and snacks.",
      "fr": "Saucisses cocktail en conserve, pour le petit-déjeuner et l’apéritif.",
      "fa": "سوسیس کوکتل کنسروی برای صبحانه و میان‌وعده."
    },
    "price_kurus": 10990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-08T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001570",
        "url": "/products/bepurna-sausage.webp",
        "position": 0,
        "alt": "Bepurna Kokteyl Sosis Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000158",
    "slug": "bepurna-tatli-misir-konservesi",
    "name": {
      "tr": "Bepurna Tatlı Mısır Konservesi",
      "en": "Bepurna Canned Sweet Corn",
      "fr": "Bepurna Maïs doux en conserve",
      "fa": "کنسرو ذرت شیرین Bepurna"
    },
    "description": {
      "tr": "Konserve tatlı mısır taneleri. Salata ve yemekler için.",
      "en": "Canned sweet corn kernels for salads and cooking.",
      "fr": "Grains de maïs doux en conserve, pour salades et plats.",
      "fa": "دانه‌های ذرت شیرین کنسروی برای سالاد و غذا."
    },
    "price_kurus": 6990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-07T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001580",
        "url": "/products/bepurna-sweet-corn.webp",
        "position": 0,
        "alt": "Bepurna Tatlı Mısır Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000159",
    "slug": "bepurna-domates-salcasi",
    "name": {
      "tr": "Bepurna Domates Salçası",
      "en": "Bepurna Tomato Paste",
      "fr": "Bepurna Concentré de tomate",
      "fa": "رب گوجه‌فرنگی Bepurna"
    },
    "description": {
      "tr": "Yemek ve soslarda kullanılan domates salçası.",
      "en": "Tomato paste for cooking and sauces.",
      "fr": "Concentré de tomate pour la cuisine et les sauces.",
      "fa": "رب گوجه‌فرنگی برای آشپزی و سس."
    },
    "price_kurus": 6990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-05T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001590",
        "url": "/products/bepurna-tomato-paste.webp",
        "position": 0,
        "alt": "Bepurna Domates Salçası"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000160",
    "slug": "bepurna-ton-baligi-konservesi",
    "name": {
      "tr": "Bepurna Ton Balığı Konservesi",
      "en": "Bepurna Canned Tuna in Brine",
      "fr": "Bepurna Thon au naturel",
      "fa": "کنسرو تن ماهی Bepurna"
    },
    "description": {
      "tr": "Salamura suyunda ton balığı. Salata ve sandviçler için.",
      "en": "Tuna in brine for salads and sandwiches.",
      "fr": "Thon au naturel pour salades et sandwichs.",
      "fa": "تن ماهی در آب‌نمک برای سالاد و ساندویچ."
    },
    "price_kurus": 12990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000005",
    "created_at": "2026-12-04T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001600",
        "url": "/products/bepurna-tuna.webp",
        "position": 0,
        "alt": "Bepurna Ton Balığı Konservesi"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000161",
    "slug": "bepurna-boru-makarna-400-g",
    "name": {
      "tr": "Bepurna Boru Makarna 400 g",
      "en": "Bepurna Macaroni 400 g",
      "fr": "Bepurna Macaroni 400 g",
      "fa": "ماکارونی لوله‌ای Bepurna ۴۰۰ گرم"
    },
    "description": {
      "tr": "Durum buğdayı irmiğinden boru makarna.",
      "en": "Tube pasta made from durum wheat semolina.",
      "fr": "Pâtes tubes à la semoule de blé dur.",
      "fa": "پاستای لوله‌ای از سمولینای گندم دوروم."
    },
    "price_kurus": 3990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000010",
    "created_at": "2026-12-23T09:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001610",
        "url": "/products/bepurna-macaroni.webp",
        "position": 0,
        "alt": "Bepurna Boru Makarna 400 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000162",
    "slug": "bepurna-midye-makarna-250-g",
    "name": {
      "tr": "Bepurna Midye Makarna 250 g",
      "en": "Bepurna Shell Pasta 250 g",
      "fr": "Bepurna Pâtes conchiglie 250 g",
      "fa": "پاستای صدفی Bepurna ۲۵۰ گرم"
    },
    "description": {
      "tr": "Durum buğdayı irmiğinden midye şeklinde makarna.",
      "en": "Shell-shaped pasta made from durum wheat semolina.",
      "fr": "Pâtes en forme de coquille à la semoule de blé dur.",
      "fa": "پاستای صدفی‌شکل از سمولینای گندم دوروم."
    },
    "price_kurus": 2990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000010",
    "created_at": "2026-12-20T17:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001620",
        "url": "/products/bepurna-shell-pasta.webp",
        "position": 0,
        "alt": "Bepurna Midye Makarna 250 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000163",
    "slug": "bepurna-spagetti-125-g",
    "name": {
      "tr": "Bepurna Spagetti 125 g",
      "en": "Bepurna Spaghetti 125 g",
      "fr": "Bepurna Spaghetti 125 g",
      "fa": "اسپاگتی Bepurna ۱۲۵ گرم"
    },
    "description": {
      "tr": "Durum buğdayı irmiğinden spagetti makarna.",
      "en": "Spaghetti made from durum wheat semolina.",
      "fr": "Spaghetti à la semoule de blé dur.",
      "fa": "اسپاگتی از سمولینای گندم دوروم."
    },
    "price_kurus": 2990,
    "compare_at_kurus": null,
    "stock": 50,
    "active": true,
    "brand_id": "b0000000-0000-4000-8000-000000000003",
    "category_id": "c0000000-0000-4000-8000-000000000010",
    "created_at": "2026-12-18T01:00:00Z",
    "images": [
      {
        "id": "d0000000-0000-4000-8000-000000001630",
        "url": "/products/bepurna-spaghetti.webp",
        "position": 0,
        "alt": "Bepurna Spagetti 125 g"
      }
    ]
  },
  {
    "id": "a0000000-0000-4000-8000-000000000001",
    "slug": "suzme-cicek-bali-850-g",
    "name": {
      "tr": "Süzme Çiçek Balı 850 g",
      "en": "Strained Blossom Honey 850 g",
      "fr": "Miel de fleurs filtré 850 g",
      "fa": "عسل صاف چندگیاه ۸۵۰ گرم"
    },
    "description": {
      "tr": "Yayla çiçeklerinden elde edilen, katkısız ve süzme çiçek balı. Kahvaltıların vazgeçilmezi.",
      "en": "Pure strained blossom honey from highland flowers, with nothing added. A breakfast staple.",
      "fr": "Pur miel de fleurs des hauts plateaux, filtré et sans aucun ajout. L’incontournable du petit-déjeuner.",
      "fa": "عسل صاف و خالص گل‌های کوهستان، بدون هیچ افزودنی. همراه همیشگی صبحانه."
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
      "en": "Black Sea Chestnut Honey 850 g",
      "fr": "Miel de châtaignier de la mer Noire 850 g",
      "fa": "عسل شاه‌بلوط دریای سیاه ۸۵۰ گرم"
    },
    "description": {
      "tr": "Koyu renkli, yoğun aromalı Karadeniz kestane balı. Hafif acımsı, kendine özgü lezzeti vardır.",
      "en": "Dark, richly aromatic chestnut honey from the Black Sea. Slightly bitter with a distinctive taste.",
      "fr": "Miel de châtaignier de la mer Noire, foncé et très aromatique. Légèrement amer, au goût bien à lui.",
      "fa": "عسل تیره و خوش‌عطر شاه‌بلوط از دریای سیاه. کمی تلخ با طعمی خاص."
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
      "en": "Honeycomb 500 g",
      "fr": "Miel en rayon 500 g",
      "fa": "عسل با موم ۵۰۰ گرم"
    },
    "description": {
      "tr": "Arıların ördüğü petekle birlikte, doğal haliyle sunulan bal. Peteği de yenir.",
      "en": "Honey served in its natural comb, just as the bees made it. The comb is edible too.",
      "fr": "Miel présenté dans son rayon, tel que les abeilles l’ont fait. La cire se mange aussi.",
      "fa": "عسل همراه با موم طبیعی، همان‌طور که زنبورها ساخته‌اند. موم آن هم خوردنی است."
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
      "en": "Chocolate Whey Protein 2 kg",
      "fr": "Protéine whey chocolat 2 kg",
      "fa": "پروتئین وی شکلاتی ۲ کیلوگرم"
    },
    "description": {
      "tr": "Çikolata aromalı whey protein tozu. Süt ya da suyla karıştırılarak hazırlanır.",
      "en": "Chocolate flavoured whey protein powder. Mix it with milk or water.",
      "fr": "Protéine whey en poudre, goût chocolat. À mélanger avec du lait ou de l’eau.",
      "fa": "پودر پروتئین وی با طعم شکلات. با شیر یا آب مخلوط می‌شود."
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
      "en": "Vanilla Whey Protein 1 kg",
      "fr": "Protéine whey vanille 1 kg",
      "fa": "پروتئین وی وانیلی ۱ کیلوگرم"
    },
    "description": {
      "tr": "Hafif vanilya aromalı whey protein tozu. Süt ya da suyla karıştırılarak hazırlanır.",
      "en": "Whey protein powder with a light vanilla flavour. Mix it with milk or water.",
      "fr": "Protéine whey en poudre au léger goût de vanille. À mélanger avec du lait ou de l’eau.",
      "fa": "پودر پروتئین وی با طعم ملایم وانیل. با شیر یا آب مخلوط می‌شود."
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
    "id": "a0000000-0000-4000-8000-000000000014",
    "slug": "biopaw-somonlu-kedi-konservesi-400-g",
    "name": {
      "tr": "BioPaw Somonlu Kedi Konservesi 400 g",
      "en": "BioPaw Salmon Cat Food 400 g",
      "fr": "BioPaw Pâtée pour chat au saumon 400 g",
      "fa": "کنسرو غذای گربه با سالمون BioPaw ۴۰۰ گرم"
    },
    "description": {
      "tr": "Yetişkin kediler için somonlu konserve yaş mama.",
      "en": "Canned wet food with salmon for adult cats.",
      "fr": "Pâtée en boîte au saumon pour chats adultes.",
      "fa": "غذای مرطوب کنسروی با سالمون برای گربه بالغ."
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
      "en": "BioPaw Lamb Dog Food 800 g",
      "fr": "BioPaw Pâtée pour chien à l’agneau 800 g",
      "fa": "کنسرو غذای سگ با گوشت بره BioPaw ۸۰۰ گرم"
    },
    "description": {
      "tr": "Yetişkin köpekler için kuzu etli konserve yaş mama.",
      "en": "Canned wet food with lamb for adult dogs.",
      "fr": "Pâtée en boîte à l’agneau pour chiens adultes.",
      "fa": "غذای مرطوب کنسروی با گوشت بره برای سگ بالغ."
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
  bb_text: { tr: 'BB Token ile planlanan ek indirim', en: 'A planned extra discount with BB Token', fr: 'Remise supplémentaire prévue avec BB Token', fa: 'تخفیف بیشتر برنامه‌ریزی‌شده با BB Token' },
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
  order(2, 30, 'shipped', [line('neutrevo-baby-bebek-sampuani-300-ml', 2)], 'ayse@example.com'),
  order(1, 120, 'delivered', [line('blue-bubble-sivi-camasir-deterjani-4000-ml', 1), line('biopaw-somonlu-kedi-konservesi-400-g', 6)], 'ayse@example.com'),
]
