'use client'

import type { ReactNode } from 'react'
import { usePathname } from '@/i18n/navigation'

/** The homepage has its own category list, so the header's category row is left out there. */
export function HideOnHome({ children }: { children: ReactNode }) {
  return usePathname() === '/' ? null : children
}
