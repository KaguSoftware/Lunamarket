import { getTranslations } from 'next-intl/server'
import { CatalogManager } from '@/components/admin/catalog-manager'
import { AdminPage } from '@/components/admin/page'
import { getBrands, getCategories } from '@/lib/data/catalog'
import { getAllProductsAdmin } from '@/lib/data/products'
import { requireAdmin } from '../../_lib/guard'

export default async function CategoriesPage() {
  await requireAdmin()
  const [t, categories, brands, products] = await Promise.all([
    getTranslations('admin.categories'),
    getCategories(),
    getBrands(),
    getAllProductsAdmin(), // shortcut: counts in JS from the full list; fine for a few hundred products, use a grouped count query beyond that
  ])
  const count = (key: 'category_id' | 'brand_id', id: string) => products.filter((p) => p[key] === id).length
  return (
    <AdminPage title={t('title')}>
      <CatalogManager
        categories={categories.map((c) => ({ id: c.id, name: c.name, image_url: c.image_url, count: count('category_id', c.id) }))}
        brands={brands.map((b) => ({ id: b.id, name: b.name, logo_url: b.logo_url, count: count('brand_id', b.id) }))}
      />
    </AdminPage>
  )
}
