import { addons } from '../content'
import { SectionHeading } from './SectionHeading'

export function Addons() {
  return (
    <section
      id="lisapalvelut"
      className="scroll-mt-24 border-t border-white/10 py-20 text-paper md:py-28"
      aria-labelledby="lisapalvelut-otsikko"
    >
      <div className="mx-auto w-full max-w-6xl px-5 md:px-8">
        <SectionHeading id="lisapalvelut-otsikko" eyebrow="Lisäpalvelut" title="Näkyvyys ja ylläpito.">
          Hinnat sis. ALV:n. Lisäpalvelut eivät sisälly −50 % -kampanjaan.
        </SectionHeading>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {addons.map((item) => (
            <article
              key={item.name}
              className="flex h-full flex-col rounded-3xl border border-white/15 bg-black/45 p-6"
            >
              <p className="w-fit rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-lime">
                Hinnat sis. ALV:n.
              </p>
              <h3 className="mt-4 font-display text-[1.7rem] leading-tight font-medium tracking-[-0.02em]">
                {item.name}
              </h3>
              <p className="mt-4 font-display text-[3rem] leading-none font-medium tracking-[-0.03em] text-lime [font-variant-numeric:lining-nums]">
                {item.price}
              </p>
              {item.priceNote ? (
                <p className="mt-2 text-xs font-semibold tracking-wide text-paper/60">{item.priceNote}</p>
              ) : null}
              <ul className="mt-6 space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed">
                    <CheckIcon />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-paper/75">{item.note}</p>
              <a
                href="#yhteys"
                className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-lime px-4 text-sm font-semibold text-ink hover:bg-lime-deep"
              >
                Ota rohkeasti yhteyttä
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-lime" aria-hidden="true">
      <path
        d="M3 8.2 6.2 11.5 13 4.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
