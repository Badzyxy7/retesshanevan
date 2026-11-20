import { useEffect, useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import gsap from 'gsap'

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Props = {
  // id of the element inside `children` that names the dialog
  labelledBy: string
  onClose: () => void
  children: ReactNode
}

// A dialog that fades and rises in. Render it with createPortal into
// document.body, because animated parents break position: fixed.
// Closes with the X, a click outside, or Escape.
export default function Modal({ labelledBy, onClose, children }: Props) {
  const backdrop = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const onCloseRef = useRef(onClose)
  const requestClose = useRef<() => void>(() => {})

  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Animate out, then tell the parent to unmount the dialog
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
    gsap.from(panel.current.querySelectorAll('.modal-row'), {
      y: 18,
      autoAlpha: 0,
      duration: 0.5,
      stagger: 0.06,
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
        aria-labelledby={labelledBy}
        data-lenis-prevent
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-3xl border border-line bg-surface p-7 text-fg md:p-10"
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={() => requestClose.current()}
          aria-label="Close"
          className="absolute top-5 right-5 grid size-10 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  )
}