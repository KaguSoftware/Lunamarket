import 'server-only'
import { getLocale } from 'next-intl/server'
import { getBrands, getCategories } from '@/lib/data/catalog'

/** Category and brand choices for the product editor, labelled in the panel language. */
export async function editorOptions() {
  const [locale, categories, brands] = await Promise.all([getLocale(), getCategories(), getBrands()])
  return {
    categories: categories.map((c) => ({ value: c.id, label: (locale === 'en' && c.name.en) || c.name.tr })),
    brands: brands.map((b) => ({ value: b.id, label: b.name })),
  }
}
