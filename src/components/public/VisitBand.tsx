import { Mail, MapPin, Phone } from 'lucide-react'
import { useBusiness, useBusinessIdentity } from '@/hooks/useBusiness'
import { businessToday } from '@/lib/businessTime'
import { mapsHref, telHref } from '@/lib/links'
import { formatDbTime, WEEK_ORDER, WEEKDAYS } from '@/lib/time'

/** Address, phone and opening hours in a mint-gray band, just above booking. All from the database. */
export function VisitBand() {
  const { setup, hours, timeZone } = useBusiness()
  const { address, phone, email } = useBusinessIdentity()
  const todayDow = timeZone ? businessToday(timeZone).getDay() : -1
  const loading = setup === 'loading'

  return (
    <section id="location" aria-labelledby="location-title" className="scroll-mt-24 bg-band">
      <div className="wrap grid grid-cols-1 gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow">Hours &amp; location</p>
          <h2 id="location-title" className="mt-3 text-[32px] sm:text-[38px]">
            Visit the practice
          </h2>
          <dl className="mt-8 space-y-6 text-[17px]">
            {loading ? (
              <>
                <div className="skeleton h-5 w-56" />
                <div className="skeleton h-5 w-40" />
              </>
            ) : (
              <>
                {address && (
                  <div className="flex gap-3">
                    <dt>
                      <span className="sr-only">Address</span>
                      <MapPin size={19} className="mt-0.5 text-primary" aria-hidden="true" />
                    </dt>
                    <dd>
                      <p className="text-ink">{address}</p>
                      <a
                        href={mapsHref(address)}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-flex min-h-[32px] items-center font-bold text-primary underline-offset-4 hover:underline"
                      >
                        Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
                      </a>
                    </dd>
                  </div>
                )}
                {phone && (
                  <div className="flex gap-3">
                    <dt>
                      <span className="sr-only">Phone</span>
                      <Phone size={19} className="mt-0.5 text-primary" aria-hidden="true" />
                    </dt>
                    <dd>
                      <a href={telHref(phone)} className="tnum font-bold text-ink hover:text-primary">
                        {phone}
                      </a>
                    </dd>
                  </div>
                )}
                {email && (
                  <div className="flex gap-3">
                    <dt>
                      <span className="sr-only">Email</span>
                      <Mail size={19} className="mt-0.5 text-primary" aria-hidden="true" />
                    </dt>
                    <dd className="min-w-0">
                      <a href={`mailto:${email}`} className="break-words text-ink hover:text-primary">
                        {email}
                      </a>
                    </dd>
                  </div>
                )}
              </>
            )}
          </dl>
        </div>

        <div className="rounded-xl bg-white p-5 sm:p-7 lg:col-span-7">
          <h3 className="text-[20px]">Opening hours</h3>
          {loading ? (
            <div className="mt-4 space-y-3" aria-hidden="true">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="skeleton h-5 w-full" />
              ))}
            </div>
          ) : hours.length === 0 ? (
            <p className="mt-4 text-ink-muted">Opening hours will be published soon.</p>
          ) : (
            <table className="mt-3 w-full text-[16px]">
              <caption className="sr-only">Opening hours, Monday to Sunday</caption>
              <tbody>
                {WEEK_ORDER.map((dow) => {
                  const h = hours.find((x) => x.weekday === dow)
                  const open = h?.is_open && h.start_time && h.end_time
                  const today = dow === todayDow
                  return (
                    <tr key={dow} className={`border-b border-line last:border-0 ${today ? 'font-bold' : ''}`}>
                      <th scope="row" className="py-2.5 pr-4 text-left font-[inherit]">
                        {WEEKDAYS[dow]}
                        {today && (
                          <span className="ml-2 rounded-md bg-accent-soft px-2 py-0.5 text-[12px] font-bold uppercase tracking-wide text-accent-ink">
                            Today
                          </span>
                        )}
                      </th>
                      <td className={`tnum py-2.5 text-right ${open ? 'text-ink' : 'text-ink-muted'}`}>
                        {open ? `${formatDbTime(h!.start_time)} – ${formatDbTime(h!.end_time)}` : 'Closed'}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </section>
  )
}
