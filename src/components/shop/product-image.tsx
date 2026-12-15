import Image from 'next/image'
import { ImageIcon } from '@/components/icons'
import { cn } from '@/components/ui'

/**
 * Square product photo on the sunken well. Fills its parent (give the parent a size or aspect ratio).
 * SVGs (mock art) skip the optimiser, which refuses SVG by default.
 */
export function ProductImage({
  src,
  alt,
  sizes,
  priority,
  className,
  noImageLabel,
}: {
  src: string | undefined
  alt: string
  sizes: string
  priority?: boolean
  className?: string
  noImageLabel?: string
}) {
  if (!src)
    return (
      <div role="img" aria-label={noImageLabel} className={cn('grid size-full place-items-center bg-sunken text-line-strong', className)}>
        <ImageIcon size="30%" strokeWidth={1.25} />
      </div>
    )
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      unoptimized={src.endsWith('.svg')}
      draggable={false}
      className={cn('bg-sunken object-contain', className)}
    />
  )
}
