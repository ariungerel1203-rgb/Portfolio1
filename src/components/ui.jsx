import { useEffect, useRef, useState } from 'react'
import { motion, useInView, animate } from 'motion/react'

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }) {
  return (
    <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/60 px-3 py-1 text-xs font-medium tracking-wide text-zinc-600 uppercase dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
      <span className="size-1.5 rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />
      {children}
    </p>
  )
}

export function SectionTitle({ eyebrow, children }) {
  return (
    <Reveal className="mb-10 sm:mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
        {children}
      </h2>
    </Reveal>
  )
}

/** Card with a soft radial glow that follows the cursor. */
export function SpotlightCard({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    ref.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <Tag ref={ref} onMouseMove={onMove} className={`card group overflow-hidden ${className}`} {...rest}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgba(139,92,246,.14), transparent 60%)' }}
      />
      <div className="relative">{children}</div>
    </Tag>
  )
}

export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [val, setVal] = useState(to)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setVal(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{val}{suffix}</span>
}
