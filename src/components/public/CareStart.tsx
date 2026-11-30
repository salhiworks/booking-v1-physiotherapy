import { ShieldCheck } from 'lucide-react'
import { images } from '@/data/images'

const STEPS = [
  {
    title: 'Initial assessment',
    body: 'You talk through what brings you in and how you move day to day. Your physiotherapist looks at your movement and explains what they see.',
  },
  {
    title: 'A plan you understand',
    body: 'Together you agree on the next steps — exercises, hands-on sessions or both — and how often it makes sense to come in.',
  },
  {
    title: 'Follow-up sessions',
    body: 'Each session checks how things are going and adjusts the plan with you. Ask questions at any point.',
  },
]

/** The "About" section: how care starts, told plainly. No promises, credentials or numbers. */
export function CareStart() {
  return (
    <section id="care" aria-labelledby="care-title" className="scroll-mt-24 bg-page">
      <div className="wrap py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <img
            src={images.care.src}
            srcSet={images.care.srcSet}
            sizes="(min-width: 1024px) 40vw, 100vw"
            alt={images.care.alt}
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <p className="eyebrow">How your care starts</p>
            <h2 id="care-title" className="mt-3 text-[32px] sm:text-[42px]">
              Assessment, then a plan, then sessions
            </h2>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-muted">
              Every patient starts in the same place: a conversation and a look at how you move. What happens
              next is decided with you, one appointment at a time.
            </p>
          </div>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10 lg:mt-16">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative border-t-2 border-line pt-6">
              <span
                className={`absolute -top-[2px] left-0 h-[2px] ${i === 0 ? 'w-full' : 'w-14'} bg-primary`}
                aria-hidden="true"
              />
              <span className="tnum font-display text-[15px] font-bold text-primary" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-2 text-[21px]">{s.title}</h3>
              <p className="mt-2 text-[16px] leading-relaxed text-ink-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <p className="mt-12 flex max-w-3xl gap-3 rounded-lg bg-band px-5 py-4 text-[15px] leading-relaxed text-ink">
          <ShieldCheck size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
          <span>
            The booking form only asks for your name and how to reach you. Please don’t include health or injury
            details in your message — your history is discussed in person.
          </span>
        </p>
      </div>
    </section>
  )
}
