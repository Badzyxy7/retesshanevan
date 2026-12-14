import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { certifications } from '../data/certifications'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function Certifications() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap.from('.cert-line', {
        yPercent: 110,
        duration: 1.1,
        stagger: 0.12,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: '.cert-title',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.cert-card', {
        y: 80,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cert-cards',
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      })

      gsap.from('.cert-group', {
        y: 40,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.cert-groups',
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      })
    },
    { scope: root },
  )

  return (
    <section
      id="certifications"
      ref={root}
      className="relative overflow-x-clip border-t border-line py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <h2 className="cert-title font-display text-7xl leading-[0.9] font-black md:text-9xl lg:col-span-7">
            {certifications.title.map((line) => (
              <span key={line} className="block overflow-hidden py-[0.04em]">
                <span className="cert-line block">{line}</span>
              </span>
            ))}
          </h2>
          <p className="max-w-[48ch] self-end text-muted lg:col-span-5">
            {certifications.intro}
          </p>
        </div>

        {/* Certificates */}
        <div className="cert-cards mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certifications.certificates.map((c) => (
            <article
              key={c.id}
              className="cert-card flex flex-col rounded-3xl border border-line bg-surface p-4"
            >
              <a
                href={c.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the ${c.title} certificate (PDF, opens in a new tab)`}
                className="group block overflow-hidden rounded-2xl border border-line bg-white"
              >
                <img
                  src={c.image}
                  alt={c.alt}
                  width={1600}
                  height={1237}
                  loading="lazy"
                  className="aspect-[1600/1237] h-auto w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                />
              </a>

              <div className="flex flex-1 flex-col px-4 pt-6 pb-4">
                <p className="text-xs text-muted">{c.date}</p>
                <h3 className="mt-1 font-display text-3xl leading-tight font-black">
                  {c.title}
                </h3>
                <p className="mt-1 text-sm font-medium">{c.issuer}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {c.detail}
                </p>
                <a
                  href={c.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium underline-offset-4 hover:underline"
                >
                  View certificate
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Academic achievements */}
        <div className="mt-24">
          <h3 className="font-display text-4xl font-black md:text-5xl">
            {certifications.achievementsTitle}
          </h3>
          <p className="mt-2 max-w-[56ch] text-sm text-muted">
            {certifications.achievementsIntro}
          </p>

          <div className="cert-groups mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {certifications.achievements.map((g) => (
              <div
                key={g.category}
                className="cert-group rounded-3xl border border-line bg-surface p-6"
              >
                <p className="font-medium">{g.category}</p>
                {g.items.length > 0 ? (
                  <ul className="mt-4 space-y-3 text-sm">
                    {g.items.map((item) => (
                      <li key={item.title}>
                        <span className="block">{item.title}</span>
                        {item.detail && (
                          <span className="block text-muted">{item.detail}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 rounded-2xl border border-dashed border-line px-4 py-6 text-sm text-muted">
                    More coming soon
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
