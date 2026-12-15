import { notFound } from 'next/navigation'
import { ProductEditor } from '@/components/admin/product-editor'
import { getProductByIdAdmin } from '@/lib/data/products'
import { requireAdmin } from '../../../_lib/guard'
import { editorOptions } from '../_options'

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

export default async function EditProductPage({ params }: PageProps<'/admin/urunler/[id]'>) {
  await requireAdmin()
  const { id } = await params
  const product = UUID.test(id) ? await getProductByIdAdmin(id) : null
  if (!product) notFound()
  // key: a fresh editor (and fresh local draft) per product, e.g. right after "Yeni ürün" is first saved.
  return <ProductEditor key={product.id} product={product} {...await editorOptions()} />
}
