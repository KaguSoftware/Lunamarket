"use client";

import { useState, type ReactNode } from "react";
import * as Icons from "@/components/icons";
import {
  Badge,
  Button,
  Carousel,
  Checkbox,
  Combobox,
  ConfirmDialog,
  Dialog,
  Drawer,
  EmptyState,
  IconButton,
  ImageUploader,
  Input,
  Menu,
  NumberStepper,
  RadioGroup,
  Select,
  Skeleton,
  Switch,
  Tabs,
  Textarea,
  ToastProvider,
  toast,
  type UploadItem,
} from "@/components/ui";

const { CartIcon, EditIcon, TrashIcon, EyeIcon, BoxIcon, PlusIcon, SettingsIcon, SearchIcon, CheckIcon } = Icons;
const iconEntries = Object.entries(Icons).filter(([name]) => /^[A-Z]\w*Icon$/.test(name)) as [string, typeof CartIcon][];

const categories = [
  "Bal ve reçel", "Bebek ürünleri", "Deterjan", "Çamaşır yumuşatıcı", "Bulaşık", "Konserve", "Kedi maması",
  "Köpek maması", "Protein tozu", "Kahvaltılık", "Şampuan", "Islak mendil", "Yağ ve sirke", "İçecek",
].map((label, i) => ({ value: String(i), label }));
const brands = ["Luna Trading", "Blue Bubble", "Bepurna", "BioPaw"].map((label) => ({ value: label, label }));
const swatches = [
  ["bg", "#f7f3ea"], ["surface", "#fffdf8"], ["sunken", "#efe9dc"], ["ink", "#1f2532"], ["muted", "#5b6270"],
  ["line", "#e2dccd"], ["line-strong", "#8a8272"], ["brand", "#23408e"], ["brand-soft", "#e9edf8"], ["action", "#d9363c"],
  ["action-ink", "#b7262c"], ["success", "#11793d"], ["warning", "#8a5a00"], ["danger", "#b42318"], ["gold", "#f2c23d"],
];
const photo = ["#f2c23d", "#e8a317", "#c98a12", "#d6b26a"];

export function KitDemo() {
  const [photos, setPhotos] = useState<UploadItem[]>([]);
  const [dialog, setDialog] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [drawer, setDrawer] = useState<"start" | "end" | null>(null);
  const [stock, setStock] = useState(42);
  const [category, setCategory] = useState<string | null>(null);

  return (
    <ToastProvider labels={{ region: "Bildirimler", dismiss: "Kapat" }}>
      <main className="mx-auto grid max-w-6xl gap-16 px-4 py-12 sm:px-8">
        <header className="grid gap-3">
          <h1 className="text-5xl">Lunamarket UI kit</h1>
          <p className="max-w-[62ch] text-lg text-muted">
            Every primitive and icon, on the eggshell page. Tab through it: each control has a visible focus ring and full keyboard
            support. Türkçe karakter testi: ğ Ğ ı İ ş Ş ç Ç ö Ö ü Ü.
          </p>
        </header>

        <Section title="Colour">
          <div className="grid grid-cols-[repeat(auto-fill,minmax(9rem,1fr))] gap-3">
            {swatches.map(([name, hex]) => (
              <div key={name} className="overflow-hidden rounded-lg border border-line bg-surface">
                <div className="h-16" style={{ background: hex }} />
                <p className="px-3 pt-2 text-sm font-bold">{name}</p>
                <p className="px-3 pb-2 text-xs text-muted">{hex}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Type">
          <div className="grid gap-3">
            <p className="text-5xl font-display font-bold">Çiçek Balı 5xl</p>
            <p className="text-4xl font-display font-bold">Doğal ürünler 4xl</p>
            <p className="text-3xl font-display font-bold">Şampuan ve bakım 3xl</p>
            <p className="text-2xl font-display font-bold">Sepetiniz 2xl</p>
            <p className="text-xl font-semibold">Ödeme adımları xl</p>
            <p className="text-lg">Kargo ücreti 300 ₺ üzeri siparişlerde ücretsiz. lg</p>
            <p>Bu ürün İstanbul depomuzdan aynı gün kargoya verilir. Gövde metni base (17px).</p>
            <p className="text-sm text-muted">Yardımcı metin sm</p>
            <p className="text-xs text-muted">Küçük not xs</p>
            <div className="flex flex-wrap items-baseline gap-6 pt-2">
              <span className="price text-price-lg">₺1.289,90</span>
              <span className="price text-price">₺289,90</span>
              <span className="price text-price-sm">₺89,90</span>
              <s className="price text-price-old text-muted">₺340,00</s>
            </div>
          </div>
        </Section>

        <Section title="Product card (carousel + price hierarchy)">
          <div className="grid gap-8 md:grid-cols-[22rem_1fr]">
            <article className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">
              <div className="relative">
                <Carousel label="Çiçek Balı fotoğrafları" labels={{ prev: "Önceki fotoğraf", next: "Sonraki fotoğraf", slide: (i, n) => `Fotoğraf ${i} / ${n}` }}>
                  {photo.map((c) => (
                    <div key={c} className="grid aspect-square place-items-center" style={{ background: c }}>
                      <Icons.BagIcon size={72} strokeWidth={1.5} className="text-white/80" />
                    </div>
                  ))}
                </Carousel>
                <Badge tone="action" className="absolute start-3 top-3">−15%</Badge>
              </div>
              <div className="grid gap-1 p-4 pt-3.5">
                <span className="text-sm font-semibold text-muted">Luna Trading</span>
                <h3 className="line-clamp-2 font-sans text-base font-semibold">Çiçek Balı, 500 g cam kavanoz</h3>
                <div className="mt-1 flex items-baseline gap-2.5">
                  <span className="price text-price">₺289,90</span>
                  <s className="price text-price-old text-muted">₺340,00</s>
                </div>
                <Badge tone="gold" className="mt-1">BB sahiplerine ek indirim, yakında</Badge>
                <Button className="mt-3 w-full" onClick={() => toast({ message: "Sepete eklendi", tone: "success" })}>
                  <PlusIcon />
                  Sepete ekle
                </Button>
              </div>
            </article>
            <div className="min-w-0">
              <h3 className="mb-3 text-xl">Carousel, “below” variant (a row of cards)</h3>
              <Carousel
                variant="below"
                label="Çok satanlar"
                labels={{ prev: "Önceki", next: "Sonraki", slide: (i, n) => `${i} / ${n}` }}
                slideClassName="basis-[72%] sm:basis-[45%] lg:basis-[31%]"
                trackClassName="gap-4 pb-1"
              >
                {["Bal", "Deterjan", "Konserve", "Kedi maması", "Protein", "Bebek bezi"].map((t, i) => (
                  <div key={t} className="grid gap-2 rounded-lg border border-line bg-surface p-3">
                    <div className="aspect-[4/3] rounded-md" style={{ background: photo[i % photo.length] }} />
                    <span className="font-semibold">{t}</span>
                    <span className="price text-price-sm">₺{(99 + i * 40).toLocaleString("tr-TR")},90</span>
                  </div>
                ))}
              </Carousel>
            </div>
          </div>
        </Section>

        <Section title="Buttons">
          <Row>
            <Button>Yayınla</Button>
            <Button variant="secondary">Vazgeç</Button>
            <Button variant="ghost">Daha fazla</Button>
            <Button variant="danger">
              <TrashIcon />
              Sil
            </Button>
            <Button loading>Kaydediliyor</Button>
            <Button disabled>Kapalı</Button>
          </Row>
          <Row>
            <Button size="sm">Küçük</Button>
            <Button size="md">Orta</Button>
            <Button size="lg">
              <CartIcon />
              Büyük
            </Button>
            <IconButton aria-label="Düzenle">
              <EditIcon />
            </IconButton>
            <IconButton aria-label="Önizle" variant="secondary">
              <EyeIcon />
            </IconButton>
            <IconButton aria-label="Sil" variant="danger" round>
              <TrashIcon />
            </IconButton>
          </Row>
        </Section>

        <Section title="Text fields">
          <div className="grid gap-6 sm:grid-cols-2">
            <Input label="Ürün adı" placeholder="Örn. Çiçek Balı 500 g" hint="Müşterinin göreceği isim." />
            <Input label="Satış fiyatı" suffix="₺" inputMode="decimal" defaultValue="289,90" />
            <Input label="E-posta" type="email" defaultValue="ornek@" error="E-posta adresinde @ işaretinden sonrası eksik." />
            <Input label="Ara" prefix={<SearchIcon size={20} />} placeholder="Ürün ara" />
            <Textarea label="Açıklama" hint="Kısa ve sade yazın." fieldClassName="sm:col-span-2" />
          </div>
        </Section>

        <Section title="Select, Combobox, Menu">
          <div className="grid items-start gap-6 sm:grid-cols-2">
            <Select label="Marka" placeholder="Marka seçin" options={brands} name="brand" />
            <Combobox
              label="Kategori"
              placeholder="Yazarak arayın (örn. cicek)"
              emptyText="Bu isimde kategori yok."
              options={categories}
              value={category}
              onValueChange={setCategory}
              hint={category ? `Seçilen: ${categories[+category].label}` : "Türkçe harfsiz yazsanız da bulur."}
            />
            <Select label="Sırala" defaultValue="new" options={[
              { value: "new", label: "En yeni" },
              { value: "cheap", label: "Fiyat: düşükten yükseğe" },
              { value: "dear", label: "Fiyat: yüksekten düşüğe" },
              { value: "old", label: "Eski (kapalı)", disabled: true },
            ]} />
            <div className="flex items-end gap-3">
              <Menu items={[
                { label: "Düzenle", icon: <EditIcon />, onSelect: () => toast({ message: "Düzenle seçildi" }) },
                { label: "Önizle", icon: <EyeIcon />, onSelect: () => toast({ message: "Önizle seçildi" }) },
                { label: "Sil", icon: <TrashIcon />, danger: true, onSelect: () => setConfirm(true) },
              ]}>
                İşlemler
                <Icons.ChevronDownIcon />
              </Menu>
              <Menu square aria-label="Ayarlar" variant="ghost" align="end" items={[
                { label: "Dil: Türkçe", icon: <Icons.GlobeIcon />, onSelect: () => {} },
                { label: "Çıkış yap", icon: <Icons.LogoutIcon />, onSelect: () => {} },
              ]}>
                <SettingsIcon />
              </Menu>
            </div>
          </div>
        </Section>

        <Section title="Checkbox, Radio, Switch, Stepper">
          <div className="grid items-start gap-8 sm:grid-cols-2">
            <div className="grid">
              <Checkbox label="Stokta olanları göster" defaultChecked />
              <Checkbox label="İndirimli ürünler" hint="Eski fiyatı olan ürünler." />
              <Checkbox label="Kapalı seçenek" disabled />
              <Switch label="BB token notunu göster" hint="Ürün kartlarında “yakında” notu çıkar." defaultChecked />
              <Switch label="Mağaza tatilde" />
            </div>
            <RadioGroup
              legend="Teslimat"
              name="ship"
              defaultValue="std"
              options={[
                { value: "std", label: "Standart kargo", hint: "2–4 iş günü, 49,90 ₺" },
                { value: "fast", label: "Hızlı kargo", hint: "Ertesi gün, 89,90 ₺" },
                { value: "pick", label: "Mağazadan teslim", hint: "Şu an kapalı", disabled: true },
              ]}
            />
            <NumberStepper
              label="Stokta kaç tane var?"
              value={stock}
              onValueChange={setStock}
              min={0}
              max={999}
              unit="adet"
              labels={{ decrease: "Bir azalt", increase: "Bir artır" }}
              hint="Basılı tutunca hızlanır."
            />
            <NumberStepper label="Adet" defaultValue={1} min={1} max={5} labels={{ decrease: "Azalt", increase: "Artır" }} />
          </div>
        </Section>

        <Section title="Image uploader">
          <ImageUploader
            label="Fotoğraflar"
            hint="İlk fotoğraf kapak olur. Sürükleyerek ya da oklarla sıralayın."
            value={photos}
            onChange={setPhotos}
            max={8}
            labels={{
              add: "Fotoğraf ekle",
              addHint: "Sürükleyip bırakın ya da dokunun",
              cover: "Kapak",
              remove: "Fotoğrafı kaldır",
              moveEarlier: "Öne al",
              moveLater: "Arkaya al",
              item: (i, n) => `Fotoğraf ${i} / ${n}`,
              moved: (i, n) => `${i}. sıraya taşındı, toplam ${n}`,
            }}
          />
        </Section>

        <Section title="Dialog, Confirm, Drawer, Toast">
          <Row>
            <Button variant="secondary" onClick={() => setDialog(true)}>Pencere aç</Button>
            <Button variant="danger" onClick={() => setConfirm(true)}>Ürünü sil…</Button>
            <Button variant="secondary" onClick={() => setDrawer("end")}>Sepet (sondan)</Button>
            <Button variant="secondary" onClick={() => setDrawer("start")}>Menü (baştan)</Button>
            <Button variant="ghost" onClick={() => toast({ message: "Taslak kaydedildi", tone: "success" })}>Başarı</Button>
            <Button variant="ghost" onClick={() => toast({ message: "Bağlantı koptu", description: "Değişiklikler kaydedilmedi. Tekrar deneyin.", tone: "error" })}>Hata</Button>
          </Row>
        </Section>

        <Section title="Tabs">
          <Tabs
            label="Ürün bilgileri"
            items={[
              { id: "tr", label: "Türkçe", content: <Input label="Ürün adı (Türkçe)" defaultValue="Çiçek Balı" /> },
              { id: "en", label: "English", content: <Input label="Product name (English)" defaultValue="Blossom Honey" /> },
              { id: "info", label: "Kargo ve iade", content: <p className="text-muted">14 gün içinde ücretsiz iade.</p> },
            ]}
          />
        </Section>

        <Section title="Badge, Skeleton, Empty state">
          <Row>
            <Badge>Taslak</Badge>
            <Badge tone="brand">Yeni</Badge>
            <Badge tone="action">−15%</Badge>
            <Badge tone="success"><CheckIcon />Ödendi</Badge>
            <Badge tone="warning">Hazırlanıyor</Badge>
            <Badge tone="danger">İptal</Badge>
            <Badge tone="gold">BB yakında</Badge>
          </Row>
          <div aria-busy className="grid max-w-80 gap-3 rounded-xl border border-line bg-surface p-4">
            <Skeleton className="aspect-square w-full rounded-lg" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-8 w-1/2" />
          </div>
          <div className="rounded-xl border border-line bg-surface">
            <EmptyState
              icon={<BoxIcon />}
              title="Henüz ürün yok"
              description="İlk ürününüzü ekleyin; fotoğraf, isim ve fiyat yeterli."
              action={<Button><PlusIcon />Ürün ekle</Button>}
            />
          </div>
        </Section>

        <Section title={`Icons (${iconEntries.length})`}>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-2">
            {iconEntries.map(([name, Icon]) => (
              <li key={name} className="grid justify-items-center gap-2 rounded-lg border border-line bg-surface px-2 py-4 text-center">
                <Icon size={28} />
                <span className="text-xs text-muted">{name.replace(/Icon$/, "")}</span>
              </li>
            ))}
          </ul>
          <Row>
            <Button><PlusIcon />Plus beside text</Button>
            <Button variant="secondary">Next<Icons.ChevronRightIcon /></Button>
            <Button variant="secondary"><Icons.PlayIcon />Play</Button>
          </Row>
        </Section>
      </main>

      <Dialog
        open={dialog}
        onClose={() => setDialog(false)}
        title="İletişim bilgileri"
        description="Müşteriler bu bilgileri sitenin altında görür."
        closeLabel="Kapat"
        footer={<><Button variant="secondary" onClick={() => setDialog(false)}>Vazgeç</Button><Button onClick={() => setDialog(false)}>Kaydet</Button></>}
      >
        <div className="grid gap-4">
          <Input label="Telefon" prefix={<Icons.PhoneIcon size={20} />} defaultValue="0212 000 00 00" />
          <Select label="Şehir" options={[{ value: "ist", label: "İstanbul" }, { value: "izm", label: "İzmir" }, { value: "ank", label: "Ankara" }]} />
        </div>
      </Dialog>
      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        onConfirm={() => {
          setConfirm(false);
          toast({ message: "Ürün silindi", action: { label: "Geri al", onClick: () => toast({ message: "Ürün geri geldi", tone: "success" }) } });
        }}
        title="Bu ürün silinsin mi?"
        description="Çiçek Balı 500 g mağazadan kaldırılacak. 10 saniye içinde geri alabilirsiniz."
        confirmLabel="Evet, sil"
        cancelLabel="Vazgeç"
        closeLabel="Kapat"
      />
      <Drawer
        open={drawer !== null}
        side={drawer ?? "end"}
        onClose={() => setDrawer(null)}
        title={drawer === "start" ? "Menü" : "Sepetiniz"}
        closeLabel="Kapat"
        footer={drawer === "end" ? (
          <>
            <div className="flex items-baseline justify-between"><span className="text-muted">Toplam</span><span className="price text-price-sm">₺579,80</span></div>
            <Button size="lg" className="w-full">Ödemeye geç</Button>
          </>
        ) : undefined}
      >
        {drawer === "end" ? (
          <ul className="grid gap-4">
            {["Çiçek Balı 500 g", "Blue Bubble deterjan 3 L"].map((n, i) => (
              <li key={n} className="flex items-center gap-3">
                <div className="size-16 shrink-0 rounded-md" style={{ background: photo[i] }} />
                <div className="grid flex-1"><span className="font-semibold">{n}</span><span className="price text-price-sm">₺289,90</span></div>
              </li>
            ))}
          </ul>
        ) : (
          <nav className="grid gap-1">
            {["Ana sayfa", "Kategoriler", "Markalar", "Hesabım"].map((n) => (
              <a key={n} href="#" className="flex min-h-12 items-center rounded-md px-3 font-semibold no-underline hover:bg-sunken">{n}</a>
            ))}
          </nav>
        )}
      </Drawer>
    </ToastProvider>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-5">
      <h2 className="border-b border-line pb-2 text-3xl">{title}</h2>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-center gap-3">{children}</div>;
}
