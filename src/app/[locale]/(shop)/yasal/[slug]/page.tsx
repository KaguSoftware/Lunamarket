import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'
import { Breadcrumbs } from '@/components/shop/breadcrumbs'
import { alternates } from '@/components/shop/lib'
import { ReviewNote, WithPlaceholders } from '@/components/shop/prose'
import { LEGAL_SLUGS } from '@/components/shop/site-footer'

type Props = PageProps<'/[locale]/yasal/[slug]'>
type Doc = { title: string; description: string; sections: { h: string; p: string[] }[] }
const isLegal = (s: string): s is (typeof LEGAL_SLUGS)[number] => (LEGAL_SLUGS as readonly string[]).includes(s)

export const generateStaticParams = () => LEGAL_SLUGS.map((slug) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLegal(slug)) return {}
  const t = await getTranslations({ locale, namespace: 'shop.legal' })
  const doc = t.raw(`docs.${slug}`) as Doc
  return { title: doc.title, description: doc.description, alternates: alternates(`/yasal/${slug}`, locale) }
}

// params is read inside Suspense: after a tag or time revalidation Next also renders a shell with the slug unknown,
// and reading it above the boundary fails that render (500 on every legal page).
export default function LegalPage({ params }: Props) {
  return (
    <Suspense fallback={<div aria-busy className="min-h-svh" />}>
      <Legal params={params} />
    </Suspense>
  )
}

async function Legal({ params }: Pick<Props, 'params'>) {
  const { locale, slug } = await params
  if (!isLegal(slug)) notFound()
  const t = await getTranslations({ locale, namespace: 'shop' })
  const doc = t.raw(`legal.docs.${slug}`) as Doc
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 pt-6 sm:px-6 lg:grid-cols-[minmax(0,1fr)_16rem] lg:px-8 lg:pt-10">
      <article className="min-w-0">
        <Breadcrumbs items={[{ label: t('legalPage.breadcrumb') }, { label: doc.title }]} />
        <h1 className="mb-6 text-3xl sm:text-4xl">{doc.title}</h1>
        <ReviewNote title={t('legal.reviewNote')} text={t('legal.placeholderNote')} />
        <div className="mt-8 grid max-w-[68ch] gap-8 sm:mt-10 sm:gap-9">
          {doc.sections.map((s, i) => (
            <section key={i} className="grid gap-3">
              <h2 className="text-xl sm:text-2xl">{s.h}</h2>
              {s.p.map((para, j) => (
                <p key={j} className="leading-relaxed text-ink/90"><WithPlaceholders text={para} /></p>
              ))}
            </section>
          ))}
        </div>
      </article>
      <nav aria-labelledby="legal-others" className="lg:pt-24">
        <h2 id="legal-others" className="mb-2 font-sans text-base font-bold">{t('legalPage.others')}</h2>
        <ul className="grid">
          {LEGAL_SLUGS.map((s) => (
            <li key={s}>
              <Link
                href={`/yasal/${s}`}
                aria-current={s === slug ? 'page' : undefined}
                className="flex min-h-12 items-center rounded-md px-3 no-underline hover:bg-sunken aria-[current=page]:bg-brand-soft aria-[current=page]:font-bold aria-[current=page]:text-brand"
              >
                {t(`legalNav.${s}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
