import { ArrowRight, Clock, Phone } from 'lucide-react'
import { firstVisitService, useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { images } from '@/data/images'
import { telHref } from '@/lib/links'
import { todayStatus } from '@/lib/openStatus'
import { formatDuration, formatPrice } from '@/lib/time'
import { SITE } from '@/config'

/**
 * Hero: the practice name as the page title beside a full-height photo that runs to the
 * edge of the screen. The only highlight is the "first visit" pointer to the assessment.
 */
export function Hero() {
  const { setup, services, hours, blocked, timeZone } = useBusiness()
  const { name, phone } = useBusinessIdentity()
  const { requestBooking } = useBookingIntent()
  const first = firstVisitService(services)
  const status = setup === 'ready' ? todayStatus(hours, blocked, timeZone) : null
  const loading = setup === 'loading'
  const price = first ? formatPrice(first.price) : null

  return (
    <section id="top" aria-labelledby="hero-title" className="relative scroll-mt-28 bg-page">
      <div className="grid grid-cols-1 lg:min-h-[620px] lg:grid-cols-2">
        <div className="flex min-w-0 flex-col justify-center px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:py-20 lg:pl-[max(2rem,calc((100vw-76rem)/2+2rem))] lg:pr-14">
          <p className="eyebrow eyebrow-tick">Physiotherapy practice</p>
          <h1
            id="hero-title"
            className={`mt-5 break-words text-[42px] leading-[1.02] tracking-[-0.025em] sm:text-[56px] xl:text-[64px] ${
              loading ? 'opacity-0' : ''
            }`}
          >
            {name || SITE.fallbackName}
          </h1>
          <p className="mt-5 max-w-[30rem] font-display text-[21px] font-medium leading-snug text-ink sm:text-[23px]">
            Physiotherapy that starts with an assessment and moves at your pace.
          </p>
          <p className="mt-4 max-w-[32rem] text-[17px] leading-relaxed text-ink-muted">
            Request a time online for an initial assessment or a follow-up session. Every request stays pending
            until the practice confirms it with you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={() => requestBooking({})}
              className="btn-primary h-[52px] whitespace-nowrap px-7 text-[16px]"
            >
              Book your appointment
              <ArrowRight size={18} aria-hidden="true" />
            </button>
            {phone && (
              <a href={telHref(phone)} className="btn-secondary h-[52px] whitespace-nowrap px-6 text-[16px]">
                <Phone size={17} aria-hidden="true" />
                <span>
                  Call <span className="tnum">{phone}</span>
                </span>
              </a>
            )}
          </div>

          {first && (
            <button
              type="button"
              onClick={() => requestBooking({ serviceId: first.id })}
              className="group mt-8 flex w-full max-w-[30rem] items-center gap-4 rounded-lg border border-line border-l-[4px] border-l-accent bg-white px-4 py-3 text-left transition-colors hover:border-primary hover:border-l-accent"
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] text-ink">
                  <strong className="font-bold">First visit?</strong> Start with an initial assessment
                </span>
                <span className="tnum mt-0.5 block text-[14px] text-ink-muted">
                  {first.name} · {formatDuration(first.duration_minutes)}
                  {price ? ` · ${price}` : ''}
                </span>
              </span>
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
              />
            </button>
          )}
        </div>

        <figure className="relative min-w-0 bg-band lg:h-full">
          <picture>
            <source media="(min-width: 1024px)" srcSet={images.hero.srcSet} sizes="50vw" />
            <img
              src={images.hero.phone}
              alt={images.hero.alt}
              width={900}
              height={739}
              fetchPriority="high"
              className="aspect-[900/739] w-full object-cover lg:absolute lg:inset-0 lg:aspect-auto lg:h-full lg:object-[50%_30%]"
            />
          </picture>
          {status && (
            <figcaption className="absolute bottom-4 left-4 right-4 sm:right-auto lg:bottom-8 lg:left-8">
              <span className="inline-flex max-w-full items-center gap-2 rounded-lg bg-white px-3.5 py-2 text-[14px] font-medium text-ink shadow-soft">
                <Clock size={15} aria-hidden="true" className="shrink-0 text-primary" />
                <span className="tnum truncate">{status}</span>
              </span>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
