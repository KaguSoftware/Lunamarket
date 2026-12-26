import Image from 'next/image'
import { cn } from '@/components/ui'

/** The Luna logo. Pass alt="" where the link around it already has a label. */
export function Wordmark({ className, alt = 'Luna' }: { className?: string; alt?: string }) {
  // unoptimized: the file is already a small 4x lossless WebP, so resizing would only soften it.
  return <Image src="/brand/luna-header.webp" alt={alt} width={427} height={192} unoptimized loading="eager" className={cn('h-10 w-auto sm:h-12', className)} />
}
