import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/components/sections/Hero'
import { Problems } from '@/components/sections/Problems'
import { Services } from '@/components/sections/Services'
import { Segments } from '@/components/sections/Segments'
import { Method } from '@/components/sections/Method'
import { Cases } from '@/components/sections/Cases'
import { About } from '@/components/sections/About'
import { Courses } from '@/components/sections/Courses'
import { Faq } from '@/components/sections/Faq'
import { Contact } from '@/components/sections/Contact'
import { getFaqs } from '@/lib/faqs'
import { isLocale, type Locale } from '@/lib/i18n'

export default function Home({ params }: { params: { lang: string } }) {
  const lang: Locale = isLocale(params.lang) ? params.lang : 'es'
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: getFaqs(lang).map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header lang={lang} />
      <main>
        <Hero lang={lang} />
        <Problems lang={lang} />
        <Services lang={lang} />
        <Segments lang={lang} />
        <Method lang={lang} />
        <Cases lang={lang} />
        <About lang={lang} />
        <Courses lang={lang} />
        <Faq lang={lang} />
        <Contact lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  )
}
