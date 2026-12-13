import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Anchor,
  BadgeCheck,
  Calculator,
  Phone,
  Quote,
  Search,
  ShieldCheck,
  Ship,
  Tag,
  Truck,
} from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { ContactForm } from '@/components/ContactForm'
import { Eyebrow, Section, SectionHeading } from '@/components/Section'
import { CountUp } from '@/components/CountUp'
import { ParallaxHero } from '@/components/ParallaxHero'
import { Reveal } from '@/components/Reveal'
import { SectionNav } from '@/components/SectionNav'
import { StickySteps } from '@/components/StickySteps'
import { PHONE_NUMBERS } from '@/components/SiteFooter'
import { cn } from '@/lib/utils'

/** Figures are brand constants; only the labels are translated. */
const HERO_STATS = [
  { value: '12K+', key: 'statCarsShipped' },
  { value: '60+', key: 'statDestinations' },
  { value: '98%', key: 'statOnTime' },
] as const

/** Fee amounts are brand constants; only the fee names are translated. */
const WAIVED_FEES = [
  { key: 'feeDealerService', amount: '59$' },
  { key: 'feeTransaction', amount: '17$' },
  { key: 'feeLate', amount: '100$' },
  { key: 'feeThc', amount: '150$' },
  { key: 'feeStorage', amount: '50$' },
  { key: 'feeCarfax', amount: '10$' },
] as const

const WHY_US = [
  { icon: ShieldCheck, key: 'whyInsured' },
  { icon: BadgeCheck, key: 'whyAccounts' },
  { icon: Truck, key: 'whyTransporter' },
  { icon: Tag, key: 'whyRates' },
] as const

const STEPS = [
  { icon: Search, key: 'step1' },
  { icon: Truck, key: 'step2' },
  { icon: Anchor, key: 'step3' },
  { icon: Ship, key: 'step4' },
] as const

/**
 * Reviewer names and cities are written as supplied and are never translated;
 * only the quoted text comes from the catalogue.
 */
const REVIEWS = [
  { key: 'review1', author: 'Elvin M.', location: 'Baku, AZ' },
  { key: 'review2', author: 'Sara K.', location: 'Dubai, UAE' },
  { key: 'review3', author: 'Tomas R.', location: 'Vilnius, LT' },
] as const

const FAQ = ['faq1', 'faq2', 'faq3', 'faq4'] as const

export function HomePage() {
  const { t } = useTranslation('home')

  return (
    <>
      {/* 1. HERO */}
      <ParallaxHero>
          <div className="mx-auto max-w-4xl space-y-7">
            <p className="animate-fade-up text-primary text-lg font-semibold tracking-tight">
              {t('heroBadge')}
            </p>
            <h1
              className="animate-fade-up text-5xl font-semibold tracking-tighter text-balance sm:text-7xl lg:text-8xl"
              style={{ animationDelay: '120ms' }}
            >
              {t('heroTitle')}
            </h1>
            <p
              className="animate-fade-up text-muted-foreground mx-auto max-w-2xl text-xl text-balance sm:text-2xl"
              style={{ animationDelay: '240ms' }}
            >
              {t('heroSubtitle')}
            </p>
            <div
              className="animate-fade-up flex flex-wrap justify-center gap-3 pt-4"
              style={{ animationDelay: '360ms' }}
            >
              <Link
                to="/tracking"
                className={cn(buttonVariants({ size: 'lg' }), 'px-7')}
              >
                <Search className="size-4" />
                {t('trackVin')}
              </Link>
              <Link
                to="/calculator"
                className={cn(
                  buttonVariants({ variant: 'secondary', size: 'lg' }),
                  'px-7',
                )}
              >
                <Calculator className="size-4" />
                {t('calculateShipping')}
              </Link>
            </div>
          </div>

          <dl
            className="animate-fade-up mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-6"
            style={{ animationDelay: '480ms' }}
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.key}>
                <dt className="sr-only">{t(stat.key)}</dt>
                <dd>
                  <span className="block text-4xl font-semibold tracking-tighter tabular-nums sm:text-6xl">
                    <CountUp value={stat.value} />
                  </span>
                  <span className="text-muted-foreground text-sm sm:text-base">
                    {t(stat.key)}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
      </ParallaxHero>

      <SectionNav
        items={[
          { id: 'dealers', label: t('dealersEyebrow') },
          { id: 'steps', label: t('stepsEyebrow') },
          { id: 'reviews', label: t('reviewsEyebrow') },
          { id: 'faq', label: t('faqEyebrow') },
          { id: 'contact', label: t('contactEyebrow') },
        ]}
      />

      {/* 2. DEALER BANNER -- full-bleed dark section for light/dark contrast */}
      <section id="dealers" className="scroll-mt-32 bg-black text-white">
        <div className="container mx-auto px-4 py-24 sm:px-6 sm:py-32">
          <Reveal>
            <div className="mx-auto max-w-4xl space-y-5 text-center">
              <p className="text-primary-glow text-lg font-semibold">
                {t('dealersEyebrow')}
              </p>
              <h2 className="text-5xl font-semibold tracking-tighter text-balance sm:text-7xl">
                {t('dealersTitle')}
              </h2>
            </div>
          </Reveal>
          <ul className="mx-auto mt-14 flex max-w-4xl flex-wrap justify-center gap-3">
            {WAIVED_FEES.map((fee, i) => (
              <li key={fee.key}>
                <Reveal delay={i * 70}>
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium backdrop-blur-xl ring-1 ring-white/10">
                    {t(fee.key)}
                    <s className="text-white/50">{fee.amount}</s>
                    <span aria-hidden="true">→</span>
                    <span className="text-primary-glow font-bold">0$</span>
                  </span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. WHY US -- bento grid */}
      <Section>
        <Eyebrow>{t('whyEyebrow')}</Eyebrow>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {WHY_US.map((item, i) => (
            <Card
              key={item.key}
              className={cn(
                'transition-smooth group bg-secondary ring-0 shadow-none hover:-translate-y-1 hover:shadow-elegant',
                i === 0 &&
                  'bg-foreground text-background sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:justify-end lg:p-4',
                i === 3 && 'sm:col-span-2 lg:col-span-1',
              )}
            >
              <CardHeader>
                <span
                  className={cn(
                    'mb-2 flex size-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:scale-110',
                    i === 0
                      ? 'bg-white/10 text-white'
                      : 'bg-accent text-primary',
                  )}
                >
                  <item.icon className="size-6" />
                </span>
                <CardTitle
                  className={cn(
                    i === 0 ? 'text-3xl sm:text-5xl' : 'text-lg',
                    'tracking-tighter',
                  )}
                >
                  {t(`${item.key}Title`)}
                </CardTitle>
              </CardHeader>
              <CardContent
                className={cn(
                  i === 0 ? 'text-white/70 text-lg' : 'text-muted-foreground text-sm',
                )}
              >
                {t(`${item.key}Body`)}
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. HOW IT WORKS -- sticky scroll storytelling */}
      <section id="steps" className="bg-secondary scroll-mt-32">
        <div className="container mx-auto px-4 py-24 sm:px-6 sm:py-28">
          <SectionHeading eyebrow={t('stepsEyebrow')} title={t('stepsTitle')} />
          <div className="mt-12">
            <StickySteps
              steps={STEPS.map((step) => ({
                icon: step.icon,
                title: t(`${step.key}Title`),
                body: t(`${step.key}Body`),
              }))}
            />
          </div>
        </div>
      </section>

      {/* 5. REVIEWS -- horizontal snap carousel */}
      <section id="reviews" className="scroll-mt-32">
        <div className="container mx-auto px-4 pt-24 sm:px-6 sm:pt-28">
          <Reveal>
            <SectionHeading
              eyebrow={t('reviewsEyebrow')}
              title={t('reviewsTitle')}
            />
          </Reveal>
        </div>
        <div className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-24 [scrollbar-width:none] sm:px-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))] sm:pb-28 [&::-webkit-scrollbar]:hidden">
          {REVIEWS.map((review) => (
            <Card
              key={review.key}
              className="bg-secondary w-[85%] shrink-0 snap-center ring-0 shadow-none sm:w-[28rem]"
            >
              <CardContent className="space-y-6 py-4">
                <Quote
                  className="text-primary size-7 opacity-50"
                  aria-hidden="true"
                />
                <blockquote className="text-foreground text-xl leading-snug font-medium tracking-tight">
                  “{t(review.key)}”
                </blockquote>
                <footer className="text-muted-foreground text-sm">
                  {/* Name and city are supplied verbatim -- never translated. */}
                  <span className="text-foreground font-medium">
                    {review.author}
                  </span>
                  , {review.location}
                </footer>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. FAQ */}
      <Section tinted id="faq" className="scroll-mt-32">
        <SectionHeading eyebrow={t('faqEyebrow')} title={t('faqTitle')} centered />
        <Accordion className="mx-auto mt-10 max-w-3xl">
          {FAQ.map((key) => (
            <AccordionItem key={key} value={key}>
              <AccordionTrigger className="min-h-11 md:min-h-0">
                {t(`${key}Q`)}
              </AccordionTrigger>
              <AccordionContent>{t(`${key}A`)}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      {/* 7. CONTACT */}
      <Section id="contact" className="scroll-mt-32">
        <SectionHeading
          eyebrow={t('contactEyebrow')}
          title={t('contactTitle')}
          subtitle={t('contactSubtitle')}
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="text-lg font-semibold tracking-tight">
              {t('callUs')}
            </h3>
            <ul className="mt-4 space-y-3">
              {PHONE_NUMBERS.map((phone) => (
                <li key={phone}>
                  <a
                    href={`tel:${phone}`}
                    className="text-foreground hover:text-primary transition-smooth flex min-h-11 items-center gap-3 text-lg font-medium tabular-nums"
                  >
                    <span className="bg-accent text-accent-foreground flex size-9 items-center justify-center rounded-xl">
                      <Phone className="size-4" aria-hidden="true" />
                    </span>
                    {phone}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Same component as /contact -- submit handling is untouched. */}
          <ContactForm idPrefix="home-contact" />
        </div>
      </Section>
    </>
  )
}
