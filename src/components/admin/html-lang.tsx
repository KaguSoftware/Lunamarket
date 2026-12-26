'use client'

import { useEffect } from 'react'
import { useLocale } from 'next-intl'

/** The admin's <html> is static (the language is a cookie, read inside Suspense), so its lang is set here. */
export function HtmlLang() {
  const locale = useLocale()
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])
  return null
}
