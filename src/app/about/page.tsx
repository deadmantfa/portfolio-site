import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: { absolute: 'About | Wenceslaus Dsilva — CTO & Technical Architect' },
  description:
    'CTO with 20+ years of architectural leadership across serverless, AI/ML, cloud, and high-scale product engineering. Most recently CTO at Rooftop.',
  alternates: {
    canonical: 'https://w1d.pro/about',
  },
  openGraph: {
    url: 'https://w1d.pro/about',
    type: 'profile',
    title: 'About Wenceslaus Dsilva — CTO & Technical Architect',
    description:
      'CTO with 20+ years of architectural leadership across serverless, AI/ML, cloud infrastructure, and high-scale product engineering.',
    images: [{ url: 'https://w1d.pro/images/hero/profile.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Wenceslaus Dsilva — CTO & Technical Architect',
    description: 'CTO with 20+ years of architectural leadership across serverless, AI/ML, cloud infrastructure, and high-scale product engineering.',
    creator: '@deadmantfa',
    site: '@deadmantfa',
  },
}

const aboutPageJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  '@id': 'https://w1d.pro/about#aboutpage',
  url: 'https://w1d.pro/about',
  name: 'About Wenceslaus Dsilva — CTO & Technical Architect',
  description:
    'CTO with 20+ years of architectural leadership across serverless, AI/ML, cloud, and high-scale product engineering. Most recently CTO at Rooftop.',
  inLanguage: 'en-US',
  isPartOf: { '@id': 'https://w1d.pro/#website' },
  mainEntity: { '@id': 'https://w1d.pro/#person' },
}).replace(/</g, '\\u003c').replace(/>/g, '\\u003e')

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-zinc-300 px-6 py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: aboutPageJsonLd }}
      />
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-500 hover:text-zinc-300 transition-colors mb-12 inline-block"
        >
          ← Back to Portfolio
        </Link>

        <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-500 mb-3" aria-hidden="true">
          About
        </p>
        <h1 className="text-3xl font-light text-white mb-8">
          Wenceslaus Dsilva <span className="text-zinc-500 text-xl block md:inline font-mono text-[14px] tracking-normal">/ CTO &amp; Technical Architect</span>
        </h1>

        <div className="space-y-6 text-[15px] leading-relaxed">
          <p>
            Chief Technology Officer with 20+ years of architectural leadership across serverless,
            AI/ML, cloud infrastructure, and high-scale product engineering. Most recently CTO at{' '}
            <span className="text-zinc-100">Rooftop</span>, an art marketplace where I led
            technology strategy, platform engineering, and creative technical innovation.
          </p>

          <p>
            My career spans the full arc of the modern web — from data automation at Tata
            Consultancy Services in 2006, through the early mobile era at ePaisa and CouponDunia,
            to founding and scaling technology organisations at IndieFolio, Food Darzee, and
            EasyTech Innovations. Each chapter added a layer: distributed systems, payment
            architecture, AI/ML pipelines, serverless infrastructure, computer vision, and
            immersive product experiences.
          </p>

          <p>
            At Rooftop I shipped{' '}
            <span className="text-zinc-100">Lift</span> — an AI-powered multilingual storytelling
            platform that brought 300+ artworks to life with animated narration across 10+
            languages, accumulating 10,000+ views. I also designed and built a gallery kiosk in
            Flutter on Raspberry Pi, connecting physical gallery visitors to the digital catalogue
            with a postcard printer — delivered in 4 weeks. A liveness verification system for
            seller onboarding, built in Angular with TensorFlow.js, shipped in 8 days and
            eliminated manual review overhead entirely.
          </p>

          <p>
            At IndieFolio I built a colour-based search engine using Elasticsearch — the first of
            its kind in the creative community space — and maintained 100% platform uptime for
            three years during 10x user growth. At Food Darzee I automated 80% of supply chain
            operations and scaled from 1,000 to 10,000+ daily active subscribers. At EasyTech I
            designed multi-gateway payment failover architecture that maintained 99.99% uptime
            across $50M+ in transactions in the first year.
          </p>

          <p>
            I hold an{' '}
            <span className="text-zinc-100">Elasticsearch Certified Engineer</span> certification
            and a{' '}
            <span className="text-zinc-100">Google Cloud Professional Architect</span> certification,
            and graduated with a B.Sc in Information Technology from St. Andrews College, Mumbai
            University.
          </p>

          <p>
            I am open to senior technology leadership roles — CTO, VP Engineering, and Principal
            Architect positions at organisations where technology is a primary strategic
            differentiator and where leadership means building things that matter at scale.
          </p>

          <div className="pt-8 pb-2">
            <h3 className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-500 mb-6">
              Selected Work
            </h3>
            <div className="space-y-3">
              <Link href="/work/rooftop" className="flex items-baseline justify-between group border-b border-white/5 pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">Rooftop — AI Art Marketplace</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2022–2026 →</span>
              </Link>
              <Link href="/work/food-darzee" className="flex items-baseline justify-between group border-b border-white/5 pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">Food Darzee — Supply Chain Platform</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2021–2022 →</span>
              </Link>
              <Link href="/work/onfees" className="flex items-baseline justify-between group border-b border-white/5 pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">OnFees — EdTech Payment Infrastructure</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2019–2021 →</span>
              </Link>
              <Link href="/work/indiefolio" className="flex items-baseline justify-between group border-b border-white/5 pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">IndieFolio — Creative Talent Marketplace</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2018–2019 →</span>
              </Link>
              <Link href="/work/epaisa" className="flex items-baseline justify-between group border-b border-white/5 pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">ePaisa — Payment Platform</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2016–2018 →</span>
              </Link>
              <Link href="/work/coupon-dunia" className="flex items-baseline justify-between group border-b border-white/5 pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">CouponDunia — Affiliate & Attribution</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2014–2016 →</span>
              </Link>
              <Link href="/work/tcs-wns" className="flex items-baseline justify-between group pb-3 hover:border-primary/30 transition-colors">
                <span className="text-sm text-zinc-300 group-hover:text-white transition-colors">TCS / WNS — Enterprise Data Automation</span>
                <span className="font-mono text-[10px] text-zinc-600 group-hover:text-primary transition-colors ml-4 shrink-0">2006–2014 →</span>
              </Link>
            </div>
          </div>

          <div className="pt-6 flex flex-col gap-3">
            <Link
              href="/"
              className="font-mono text-[11px] tracking-[0.3em] uppercase text-primary hover:text-white transition-colors"
            >
              View Portfolio →
            </Link>
            <Link
              href="/contact"
              className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              Get in Touch →
            </Link>
            <a
              href="https://linkedin.com/in/wenceslaus-dsilva"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              LinkedIn →
            </a>
            <a
              href="https://github.com/deadmantfa"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] tracking-[0.3em] uppercase text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              GitHub →
            </a>
          </div>
        </div>

        <p className="mt-16 font-mono text-[10px] tracking-[0.25em] uppercase text-zinc-700">
          <Link href="/privacy" className="hover:text-zinc-300 transition-colors">Privacy Policy</Link>
          <span className="mx-3">·</span>
          <span>© {new Date().getFullYear()} Wenceslaus Dsilva</span>
        </p>
      </div>
    </main>
  )
}
