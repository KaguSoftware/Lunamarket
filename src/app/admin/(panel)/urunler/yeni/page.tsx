import { ProductEditor } from '@/components/admin/product-editor'
import { requireAdmin } from '../../../_lib/guard'
import { editorOptions } from '../_options'

export default async function NewProductPage() {
  await requireAdmin()
  return <ProductEditor product={null} {...await editorOptions()} />
}
