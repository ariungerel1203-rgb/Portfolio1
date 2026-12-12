import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { EMAIL } from '../content'
import { CountUp, SpotlightCard } from './ui'

const ease = [0.22, 1, 0.36, 1]

export default function Hero({ t }) {
  const [i, setI] = useState(0)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % t.hero.roles.length), 2600)
    return () => clearInterval(id)
  }, [t.hero.roles.length])

  const onMove = (e) => {
    ref.current.style.setProperty('--mx', `${e.clientX}px`)
    ref.current.style.setProperty('--my', `${e.clientY}px`)
  }

  const word = { hidden: { y: '110%' }, show: (d) => ({ y: 0, transition: { duration: 0.9, delay: d, ease } }) }

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      {/* ambient background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-violet-500/25 via-fuchsia-400/15 to-amber-300/20 blur-3xl animate-float dark:from-violet-600/25 dark:via-fuchsia-500/10 dark:to-amber-400/10" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(120,120,140,.09)_1px,transparent_1px),linear-gradient(to_bottom,rgba(120,120,140,.09)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,#000_25%,transparent_70%)]" />
        <div className="absolute inset-0 hidden sm:block" style={{ background: 'radial-gradient(500px circle at var(--mx,50%) var(--my,30%), rgba(236,72,153,.10), transparent 60%)' }} />
      </div>

      <motion.div style={{ y, opacity: fade }} className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mb-8 flex flex-wrap items-center gap-3">
          <div className="relative">
            <img src="/avatar.jpg" alt="Ariungerel Otgonbayar" width="64" height="64" className="size-14 rounded-full object-cover object-top ring-2 ring-white shadow-xl sm:size-16 dark:ring-zinc-900" />
            <span className="absolute -inset-1 -z-10 rounded-full bg-gradient-to-tr from-violet-500 to-pink-500 opacity-70 blur-[2px]" />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <span className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-500 opacity-60" /><span className="relative size-2 rounded-full bg-emerald-500" /></span>
            {t.hero.badge}
          </span>
        </motion.div>

        <h1 className="text-[clamp(2.6rem,9vw,7.5rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
          <span className="block overflow-hidden pb-1 text-zinc-500 text-[0.42em] font-normal tracking-tight dark:text-zinc-400">
            <motion.span className="inline-block" variants={word} initial="hidden" animate="show" custom={0.05}>{t.hero.hello}</motion.span>
          </span>
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.16em]">
            <motion.span className="inline-block font-serif font-normal italic grad-text pr-3" variants={word} initial="hidden" animate="show" custom={0.15}>{t.hero.first}</motion.span>
          </span>
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.16em]">
            <motion.span className="inline-block" variants={word} initial="hidden" animate="show" custom={0.25}>{t.hero.last}</motion.span>
          </span>
        </h1>

        <div className="mt-8 grid items-end gap-8 lg:grid-cols-[1.1fr_1fr]">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.45, ease }}>
            <div className="mb-5 flex h-9 items-center gap-3 overflow-hidden text-lg font-medium sm:text-xl">
              <span className="h-px w-10 bg-gradient-to-r from-violet-500 to-pink-500" />
              <AnimatePresence mode="wait">
                <motion.span key={t.hero.roles[i]} initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -24, opacity: 0 }} transition={{ duration: 0.4, ease }}>
                  {t.hero.roles[i]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="max-w-xl text-base leading-relaxed text-pretty text-zinc-600 sm:text-lg dark:text-zinc-400">{t.hero.lead}</p>
            <p className="mt-4 inline-flex items-center gap-1.5 text-sm text-zinc-500"><MapPin size={14} /> {t.journey.steps[2].place}, {t.journey.steps[2].country} · {t.journey.steps[0].place}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease }} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a href={`mailto:${EMAIL}`} className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-zinc-900 px-7 font-medium text-white shadow-xl shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/40 dark:bg-white dark:text-zinc-900">
              {t.hero.cta}
              <ArrowUpRight size={18} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href="#work" className="group inline-flex h-13 items-center justify-center gap-2 rounded-full border border-zinc-300 px-7 font-medium transition hover:-translate-y-0.5 hover:border-zinc-900 dark:border-white/15 dark:hover:border-white">
              {t.hero.cta2}
              <ArrowDown size={18} className="transition group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:mt-20 lg:grid-cols-4">
          {t.stats.map((s, k) => (
            <motion.div key={k} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.7 + k * 0.08, ease }}>
              <SpotlightCard className="h-full p-5 sm:p-6">
                <div className="font-serif text-5xl leading-none sm:text-6xl"><CountUp to={s.value} suffix={s.suffix} /></div>
                <div className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">{s.label}</div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
