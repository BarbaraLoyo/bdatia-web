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
import { faqs } from '@/lib/faqs'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Header />
      <main>
        <Hero />
        <Problems />
        <Services />
        <Segments />
        <Method />
        <Cases />
        <About />
        <Courses />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
