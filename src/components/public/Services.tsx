import { ArrowRight } from 'lucide-react'
import { firstVisitService, useBusiness } from '@/hooks/useBusiness'
import { useBookingIntent } from '@/hooks/useBookingIntent'
import { images } from '@/data/images'
import { formatDuration, formatPrice } from '@/lib/time'
import type { Service } from '@/types/database'

/** "60 min · $120", in tabular numerals. */
function Meta({ s, className = '' }: { s: Service; className?: string }) {
  const price = formatPrice(s.price)
  return (
    <p className={`tnum text-ink ${className}`}>
      {formatDuration(s.duration_minutes)}
      {price && (
        <>
          <span className="mx-2 text-ink-soft" aria-hidden="true">
            ·
          </span>
          <span className="font-bold">{price}</span>
        </>
      )}
    </p>
  )
}

/**
 * Services as a clear list led by the initial assessment: a featured first row (the
 * section's one photo), then the follow-up treatments in a clean two-column list.
 */
export function Services() {
  const { setup, services } = useBusiness()
  const { requestBooking } = useBookingIntent()
  const lead = services[0] && firstVisitService(services)?.id === services[0].id ? services[0] : null
  const rest = lead ? services.slice(1) : services
  const ItemHeading = lead ? 'h4' : 'h3'

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-24 bg-band">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow">Services</p>
          <h2 id="services-title" className="mt-3 text-[32px] sm:text-[42px]">
            Appointments and sessions
          </h2>
          <p className="mt-4 text-[17px] text-ink-muted">
            Each service shows its length and price before you book. New to the practice? Start with the
            initial assessment.
          </p>
        </div>

        {setup === 'loading' ? (
          <div className="mt-10" aria-label="Loading services">
            <div className="skeleton h-[260px] w-full rounded-xl" />
            <div className="mt-8 grid grid-cols-1 gap-x-12 lg:grid-cols-2">
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="space-y-2.5 border-t border-[#D3E2DD] py-6">
                  <div className="skeleton h-5 w-1/2" />
                  <div className="skeleton h-4 w-full" />
                  <div className="skeleton h-4 w-1/3" />
                </div>
              ))}
            </div>
          </div>
        ) : setup !== 'ready' && !services.length ? (
          <p className="mt-10 rounded-xl bg-white px-6 py-5 text-ink-muted">
            Our list of services will appear here soon. In the meantime, please call us to book.
          </p>
        ) : services.length === 0 ? (
          <p className="mt-10 rounded-xl bg-white px-6 py-5 text-ink-muted">
            No services are open for online booking right now. Please call us and we’ll help you find a time.
          </p>
        ) : (
          <>
            {lead && (
              <article className="mt-10 grid grid-cols-1 overflow-hidden rounded-xl border border-line bg-white md:grid-cols-12">
                <img
                  src={images.assessment.src}
                  srcSet={images.assessment.srcSet}
                  sizes="(min-width: 768px) 40vw, 100vw"
                  alt={images.assessment.alt}
                  width={1200}
                  height={979}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover md:col-span-5 md:aspect-auto"
                />
                <div className="flex flex-col p-6 sm:p-8 md:col-span-7 lg:p-10">
                  <p className="inline-flex items-center gap-2 self-start rounded-md bg-accent-soft px-2.5 py-1 text-[13px] font-bold uppercase tracking-[0.08em] text-accent-ink">
                    Start here
                  </p>
                  <h3 className="mt-4 text-[26px] sm:text-[30px]">{lead.name}</h3>
                  {lead.description && (
                    <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-muted">{lead.description}</p>
                  )}
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                    <Meta s={lead} className="text-[18px]" />
                    <button
                      type="button"
                      onClick={() => requestBooking({ serviceId: lead.id })}
                      className="btn-primary h-[50px] px-6"
                      aria-label={`Book ${lead.name}`}
                    >
                      Book this assessment
                      <ArrowRight size={17} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {rest.length > 0 && (
              <>
                {lead && (
                  <h3 className="mt-14 font-display text-[14px] font-bold uppercase tracking-[0.12em] text-ink-muted">
                    Follow-up care and treatments
                  </h3>
                )}
                <ul className={`${lead ? 'mt-4' : 'mt-10'} grid grid-cols-1 gap-x-12 lg:grid-cols-2`}>
                  {rest.map((s) => (
                    <li key={s.id} className="group flex flex-col border-t border-[#D3E2DD] py-6">
                      <ItemHeading className="font-display text-[20px] font-bold">{s.name}</ItemHeading>
                      {s.description && (
                        <p className="mt-1.5 text-[16px] leading-relaxed text-ink-muted">{s.description}</p>
                      )}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <Meta s={s} className="text-[16px]" />
                        <button
                          type="button"
                          onClick={() => requestBooking({ serviceId: s.id })}
                          className="btn-quiet -mr-3"
                          aria-label={`Book ${s.name}`}
                        >
                          Book
                          <ArrowRight
                            size={16}
                            aria-hidden="true"
                            className="transition-transform group-hover:translate-x-0.5"
                          />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </>
        )}
      </div>
    </section>
  )
}
