import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, MapPin, Plus, Star, X } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { companies, criteria, hte, total } from '../data/hte'
import type { Company } from '../data/hte'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const badgeText = { pick: 'My choice', top: 'Highest score' } as const

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Full evaluation in a dialog. It is rendered in document.body (see the card),
// because the cards are animated with transforms, which break position: fixed.
function CompanyModal({
  c,
  index,
  onClose,
}: {
  c: Company
  index: number
  onClose: () => void
}) {
  const backdrop = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const onCloseRef = useRef(onClose)
  const requestClose = useRef<() => void>(() => {})

  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Animate out, then tell the card to unmount the dialog
  requestClose.current = () => {
    if (closing.current) return
    closing.current = true
    if (prefersReducedMotion()) {
      onCloseRef.current()
      return
    }
    gsap.to(panel.current, {
      y: 40,
      scale: 0.96,
      autoAlpha: 0,
      duration: 0.3,
      ease: 'power2.in',
    })
    gsap.to(backdrop.current, {
      autoAlpha: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => onCloseRef.current(),
    })
  }

  // Animate in before the first paint, so it never flashes
  useLayoutEffect(() => {
    if (prefersReducedMotion() || !panel.current || !backdrop.current) return
    gsap.fromTo(
      backdrop.current,
      { autoAlpha: 0 },
      { autoAlpha: 1, duration: 0.35, ease: 'power2.out' },
    )
    gsap.fromTo(
      panel.current,
      { y: 70, scale: 0.94, autoAlpha: 0 },
      { y: 0, scale: 1, autoAlpha: 1, duration: 0.65, ease: 'power4.out' },
    )
    gsap.from(panel.current.querySelectorAll('.hte-modal-row'), {
      y: 18,
      autoAlpha: 0,
      duration: 0.5,
      stagger: 0.05,
      delay: 0.25,
      ease: 'power2.out',
    })
  }, [])

  // Lock page scroll, close on Escape, keep focus inside the dialog
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') requestClose.current()
      if (e.key === 'Tab') {
        e.preventDefault()
        closeBtn.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  const titleId = `hte-modal-title-${c.id}`

  return (
    <div
      ref={backdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose.current()
      }}
      className="fixed inset-0 z-[60] grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-line bg-surface p-7 text-fg md:p-10"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={() => requestClose.current()}
          aria-label="Close evaluation"
          className="absolute top-5 right-5 grid size-10 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg"
        >
          <X size={18} />
        </button>

        <div className="hte-modal-row flex items-end gap-5 pr-12">
          <p className="font-display text-7xl leading-none font-black">
            {String(index + 1).padStart(2, '0')}
          </p>
          <div className="pb-1">
            <p className="font-display text-4xl leading-none font-black">
              {total(c)}
              <span className="text-lg text-muted">/{hte.maxScore}</span>
            </p>
            {c.badge && (
              <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-fg px-2.5 py-0.5 text-xs font-medium">
                {c.badge === 'pick' ? <Check size={12} /> : <Star size={12} />}
                {badgeText[c.badge]}
              </span>
            )}
          </div>
        </div>

        <h3
          id={titleId}
          className="hte-modal-row mt-6 font-display text-4xl leading-tight font-black md:text-5xl"
        >
          {c.name}
        </h3>
        <p className="hte-modal-row mt-1 text-sm text-muted">{c.industry}</p>
        <p className="hte-modal-row mt-3 inline-flex items-center gap-1.5 text-sm">
          <MapPin size={14} aria-hidden="true" />
          {c.location}
        </p>

        <dl className="mt-8 space-y-5 text-sm leading-relaxed">
          <div className="hte-modal-row border-t border-line pt-5">
            <dt className="font-medium">Background</dt>
            <dd className="mt-1 text-muted">{c.background}</dd>
          </div>
          <div className="hte-modal-row border-t border-line pt-5">
            <dt className="font-medium">What I could learn</dt>
            <dd className="mt-1 text-muted">{c.learning}</dd>
          </div>
          <div className="hte-modal-row border-t border-line pt-5">
            <dt className="font-medium">Advantages</dt>
            <dd className="mt-1 text-muted">{c.advantages}</dd>
          </div>
          <div className="hte-modal-row border-t border-line pt-5">
            <dt className="font-medium">Disadvantages</dt>
            <dd className="mt-1 text-muted">{c.disadvantages}</dd>
          </div>
        </dl>

        <div className="hte-modal-row mt-8 border-t border-line pt-5">
          <p className="text-sm font-medium">Scores</p>
          <ul className="mt-3 divide-y divide-line text-sm">
            {criteria.map((cr, i) => (
              <li key={cr.name} className="flex items-baseline gap-4 py-2.5">
                <span className="font-display text-2xl leading-none font-black">
                  {c.scores[i].score}
                </span>
                <span className="flex-1">
                  {cr.name}
                  <span className="block text-xs text-muted">
                    {c.scores[i].note}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

// One company. The card is short; the full evaluation opens in a dialog.
function CompanyCard({ c, index }: { c: Company; index: number }) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)

  const handleClose = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  return (
    <article className="hte-card flex flex-col rounded-3xl border border-line bg-surface p-8">
      <div className="flex items-start justify-between gap-4">
        <p className="font-display text-7xl leading-none font-black">
          {String(index + 1).padStart(2, '0')}
        </p>
        <div className="text-right">
          <p className="font-display text-4xl leading-none font-black">
            {total(c)}
            <span className="text-lg text-muted">/{hte.maxScore}</span>
          </p>
          {c.badge && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full border border-fg px-2.5 py-0.5 text-xs font-medium">
              {c.badge === 'pick' ? <Check size={12} /> : <Star size={12} />}
              {badgeText[c.badge]}
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-8 font-display text-3xl leading-tight font-black">
        {c.name}
      </h3>
      <p className="mt-1 text-sm text-muted">{c.industry}</p>
      <p className="mt-3 inline-flex items-center gap-1.5 text-sm">
        <MapPin size={14} aria-hidden="true" />
        {c.location}
      </p>
      <p className="mt-4 text-sm leading-relaxed">{c.summary}</p>

      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label={`Read the full evaluation of ${c.name}`}
        className="group mt-auto flex w-full cursor-pointer items-center justify-between border-t border-line pt-5 text-left text-sm font-medium"
      >
        <span className="mt-0">Read the full evaluation</span>
        <span className="grid size-8 place-items-center rounded-full border border-line transition-colors group-hover:bg-fg group-hover:text-bg">
          <Plus size={16} />
        </span>
      </button>

      {open &&
        createPortal(
          <CompanyModal c={c} index={index} onClose={handleClose} />,
          document.body,
        )}
    </article>
  )
}

export default function HTE() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.hte-line', {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.hte-title',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.hte-card', {
        y: 80,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.hte-cards',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: root },
  )

  const top = Math.max(...companies.map(total))

  return (
    <section
      id="hte"
      ref={root}
      className="relative overflow-x-clip border-t border-line py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <h2 className="hte-title font-display text-7xl leading-[0.9] font-black md:text-9xl lg:col-span-7">
            {hte.title.map((line) => (
              <span key={line} className="block overflow-hidden py-[0.04em]">
                <span className="hte-line block">{line}</span>
              </span>
            ))}
          </h2>
          <div className="self-end lg:col-span-5">
            <p className="max-w-[48ch] text-muted">{hte.intro}</p>
            <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">
              {criteria.map((cr) => (
                <li key={cr.name} className="border-t border-line py-3 text-sm">
                  <span className="block font-medium">{cr.name}</span>
                  <span className="block text-muted">{cr.hint}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Company cards */}
        <div className="hte-cards mt-16 grid gap-5 lg:grid-cols-3">
          {companies.map((c, i) => (
            <CompanyCard key={c.id} c={c} index={i} />
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-20">
          <h3 className="font-display text-4xl font-black md:text-5xl">
            Side by side
          </h3>
          <p className="mt-2 text-sm text-muted">
            Scale: 1 (lowest) to 5 (highest) for each criterion.
          </p>

          <div className="mt-6 overflow-x-auto rounded-3xl border border-line">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Comparison of the three companies across six criteria
              </caption>
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th scope="col" className="p-4 font-medium">
                    Criteria
                  </th>
                  {companies.map((c) => (
                    <th key={c.id} scope="col" className="p-4 font-medium">
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {criteria.map((cr, row) => (
                  <tr key={cr.name} className="border-b border-line">
                    <th scope="row" className="p-4 align-top font-medium">
                      {cr.name}
                      <span className="block text-xs font-normal text-muted">
                        {cr.hint}
                      </span>
                    </th>
                    {companies.map((c) => (
                      <td key={c.id} className="p-4 align-top">
                        <span className="font-display text-2xl font-black">
                          {c.scores[row].score}
                        </span>
                        <span className="block text-xs text-muted">
                          {c.scores[row].note}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-surface">
                  <th scope="row" className="p-4 font-medium">
                    Total (out of {hte.maxScore})
                  </th>
                  {companies.map((c) => (
                    <td
                      key={c.id}
                      className={`p-4 font-display text-3xl font-black ${
                        total(c) === top ? '' : 'text-muted'
                      }`}
                    >
                      {total(c)}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Recommendation */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h3 className="font-display text-4xl font-black md:text-5xl">
              {hte.recommendation.heading}
            </h3>
            <p className="mt-6 leading-relaxed">{hte.recommendation.best}</p>
            <p className="mt-4 leading-relaxed text-muted">
              {hte.recommendation.choice}
            </p>
          </div>

          <dl className="space-y-6 lg:col-span-7">
            {hte.recommendation.questions.map((item) => (
              <div key={item.q} className="border-t border-line pt-5">
                <dt className="font-medium">{item.q}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Sources */}
        <div className="mt-16 border-t border-line pt-6 text-xs leading-relaxed text-muted">
          <p className="mb-2 font-medium text-fg">Sources</p>
          <ul className="space-y-1">
            {hte.sources.map((s) => (
              <li key={s.company}>
                <span className="text-fg">{s.company}:</span> {s.items}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}