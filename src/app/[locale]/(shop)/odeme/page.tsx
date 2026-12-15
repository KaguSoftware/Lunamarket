import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Suspense } from 'react'
import { CheckoutForm } from '@/components/checkout/checkout-form'
import type { ContactInput } from '@/components/checkout/schema'
import { Skeleton } from '@/components/ui'
import { hasSupabase } from '@/lib/supabase/env'
import { createServerSupabase } from '@/lib/supabase/server'

export async function generateMetadata({ params }: PageProps<'/[locale]/odeme'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'checkout' })
  return { title: t('meta.title'), robots: { index: false, follow: false } }
}

export default async function CheckoutPage({ params }: PageProps<'/[locale]/odeme'>) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'checkout' })
  return (
    <main id="main" className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl sm:text-4xl">{t('title')}</h1>
      <Suspense fallback={<Skeleton className="h-[32rem] rounded-xl" />}>
        <Checkout locale={locale === 'en' ? 'en' : 'tr'} />
      </Suspense>
    </main>
  )
}

// Signed-in customers get their saved name, phone, email and first address prefilled.
async function Checkout({ locale }: { locale: 'tr' | 'en' }) {
  let prefill: Partial<ContactInput> = {}
  let signedIn = false
  if (hasSupabase) {
    const sb = await createServerSupabase()
    const { data: { user } } = await sb.auth.getUser()
    if (user) {
      signedIn = true
      const [{ data: profile }, { data: address }] = await Promise.all([
        sb.from('profiles').select('full_name, phone').eq('id', user.id).maybeSingle(),
        sb.from('addresses').select('full_name, phone, city, district, line, postal_code').eq('user_id', user.id).limit(1).maybeSingle(),
      ])
      prefill = Object.fromEntries(Object.entries({
        email: user.email, full_name: profile?.full_name, phone: profile?.phone, ...address,
      }).filter(([, v]) => typeof v === 'string' && v)) as Partial<ContactInput>
    }
  }
  return <CheckoutForm locale={locale} prefill={prefill} signedIn={signedIn} />
}
