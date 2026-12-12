import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react'
import { Award, BarChart3, Briefcase, Check, ChevronDown, Copy, GraduationCap, Handshake, HeartHandshake, Mail, MapPin, Truck } from 'lucide-react'
import { EMAIL } from '../content'
import { Reveal, SectionTitle, SpotlightCard } from './ui'
import ContactForm from './ContactForm'

const wrap = 'mx-auto max-w-6xl px-4 sm:px-6'
const ease = [0.22, 1, 0.36, 1]

export function Marquee() {
  const items = ['Procurement', 'Vendor Management', 'Logistics', 'Tableau', 'Power BI', 'JLPT N2', 'MBA', 'Mongolia ⇄ Japan', 'Customs', 'Project Management', 'Customer Success', 'SQL']
  return (
    <div className="mask-fade-x overflow-hidden border-y border-zinc-200 py-5 dark:border-white/10" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 hover:[animation-play-state:paused]">
        {[...items, ...items].map((x, i) => (
          <span key={i} className="flex items-center gap-10 text-xl whitespace-nowrap text-zinc-400 sm:text-2xl dark:text-zinc-500">
            {x}<span className="font-serif text-violet-400 italic">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

const aboutIcons = [Handshake, Truck, BarChart3, HeartHandshake]

export function About({ t }) {
  const a = t.about
  return (
    <section id="about" className={`${wrap} scroll-mt-24 py-24 sm:py-32`}>
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <SectionTitle eyebrow={a.eyebrow}>
            {a.title[0]} <span className="font-serif font-normal italic grad-text">{a.title[1]}</span>
          </SectionTitle>
          <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
            {a.body.map((p, i) => <p key={i} className="text-pretty">{p}</p>)}
          </Reveal>
        </div>
        <div className="grid content-center gap-3 sm:grid-cols-2">
          {a.cards.map((c, i) => {
            const Icon = aboutIcons[i]
            return (
              <Reveal key={i} delay={0.08 * i} className={i % 2 ? 'sm:translate-y-8' : ''}>
                <SpotlightCard className="h-full p-6 transition duration-500 hover:-translate-y-1">
                  <div className="mb-10 grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/15 to-pink-500/15 text-violet-600 dark:text-violet-300">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{c.text}</p>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

const flags = ['🇲🇳', '🇹🇼', '🇯🇵']

export function Journey({ t }) {
  const j = t.journey
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 })
  return (
    <section id="journey" className="scroll-mt-24 bg-zinc-100/70 py-24 sm:py-32 dark:bg-white/[0.02]">
      <div className={wrap} ref={ref}>
        <SectionTitle eyebrow={j.eyebrow}>{j.title}</SectionTitle>
        <div className="relative">
          <div className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-zinc-300 md:block dark:bg-white/10">
            <motion.div style={{ scaleX: progress }} className="h-full origin-left bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400" />
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-6">
            {j.steps.map((s, i) => (
              <Reveal key={i} delay={0.12 * i}>
                <div className="flex flex-col md:items-center md:text-center">
                  <div className="relative z-10 mb-6 hidden size-14 place-items-center rounded-full border border-zinc-200 bg-white text-2xl shadow-lg md:grid dark:border-white/10 dark:bg-zinc-900">{flags[i]}</div>
                  <SpotlightCard className="w-full p-6 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl md:hidden">{flags[i]}</span>
                      <span className="font-mono text-xs text-zinc-500">{s.years}</span>
                    </div>
                    <h3 className="mt-4 text-3xl font-semibold tracking-tight">{s.place}</h3>
                    <p className="font-serif text-lg text-violet-600 italic dark:text-violet-300">{s.country}</p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{s.text}</p>
                  </SpotlightCard>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Job({ job, t, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <motion.li layout="position" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease }} className="relative pl-8 sm:pl-12">
      <span className={`absolute top-8 left-0 size-3 -translate-x-1/2 rounded-full ring-4 ring-zinc-50 dark:ring-[#0b0b10] ${job.tag === 'proc' ? 'bg-violet-500' : job.tag === 'japan' ? 'bg-pink-500' : 'bg-amber-400'}`} />
      <SpotlightCard className="transition-colors hover:border-violet-300 dark:hover:border-violet-500/40">
        <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full p-5 text-left sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <span className="font-mono text-xs text-zinc-500">{job.period}</span>
            <span className="inline-flex items-center gap-1 text-xs text-zinc-500"><MapPin size={12} />{job.location}</span>
          </div>
          <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{job.role}</h3>
          <p className="mt-1 font-medium text-violet-600 dark:text-violet-300">{job.company}</p>
          <p className="mt-3 text-pretty text-zinc-600 dark:text-zinc-400">{job.summary}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-zinc-900 dark:text-white">
            {open ? t.work.less : t.work.more}
            <ChevronDown size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease }} className="overflow-hidden">
              <ul className="space-y-2.5 border-t border-zinc-200 px-5 py-5 sm:px-7 dark:border-white/10">
                {job.points.map((p, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-300">
                    <Check size={16} className="mt-1 shrink-0 text-violet-500" />{p}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </SpotlightCard>
    </motion.li>
  )
}

export function Work({ t, lang }) {
  const w = t.work
  const [filter, setFilter] = useState('all')
  const items = w.items.filter((x) => filter === 'all' || x.tag === filter)
  return (
    <section id="work" className={`${wrap} scroll-mt-24 py-24 sm:py-32`}>
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionTitle eyebrow={w.eyebrow}>{w.title}</SectionTitle>
        <Reveal className="mb-10 sm:mb-14">
          <div className="inline-flex rounded-full border border-zinc-200 bg-white/70 p-1 dark:border-white/10 dark:bg-white/5" role="tablist">
            {Object.entries(w.filters).map(([k, label]) => (
              <button key={k} role="tab" aria-selected={filter === k} onClick={() => setFilter(k)} className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${filter === k ? 'text-white dark:text-zinc-900' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'}`}>
                {filter === k && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-white" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="relative">
        <div className="absolute top-2 bottom-2 left-0 w-px bg-gradient-to-b from-violet-500/60 via-pink-500/40 to-transparent" />
        <ul className="space-y-5">
          <AnimatePresence mode="popLayout">
            {items.map((job, i) => <Job key={`${lang}-${job.company}-${job.period}`} job={job} t={t} defaultOpen={i === 0} />)}
          </AnimatePresence>
        </ul>
      </div>
    </section>
  )
}

export function Education({ t }) {
  const e = t.edu
  return (
    <section className="scroll-mt-24 bg-zinc-100/70 py-24 sm:py-32 dark:bg-white/[0.02]">
      <div className={wrap}>
        <SectionTitle eyebrow={e.eyebrow}>{e.title}</SectionTitle>
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-3">
            {e.items.map((x, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <SpotlightCard className="flex gap-4 p-5 sm:gap-5 sm:p-6">
                  <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"><GraduationCap size={20} /></div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs text-zinc-500">{x.period} · {x.place}</p>
                    <h3 className="mt-1 text-lg font-semibold tracking-tight">{x.school}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400">{x.degree}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {e.certs.map((c, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <SpotlightCard className="flex h-full flex-col justify-between p-5 transition duration-500 hover:-translate-y-1">
                  <Award size={22} className="text-pink-500" />
                  <div className="mt-8">
                    <h3 className="text-lg leading-tight font-semibold tracking-tight">{c.name}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">{c.note}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Skills({ t }) {
  const s = t.skills
  return (
    <section id="skills" className={`${wrap} scroll-mt-24 py-24 sm:py-32`}>
      <SectionTitle eyebrow={s.eyebrow}>{s.title}</SectionTitle>
      <div className="grid gap-4 lg:grid-cols-3">
        {s.groups.map((g, i) => (
          <Reveal key={i} delay={0.08 * i}>
            <SpotlightCard className="h-full p-6">
              <div className="mb-5 flex items-center gap-2 text-sm font-medium text-zinc-500"><Briefcase size={15} />{g.name}</div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((x) => (
                  <motion.span key={x} whileHover={{ y: -3 }} className="cursor-default rounded-full border border-zinc-200 bg-white px-3.5 py-1.5 text-sm transition-colors hover:border-violet-400 hover:text-violet-700 dark:border-white/10 dark:bg-white/5 dark:hover:border-violet-400/60 dark:hover:text-violet-200">
                    {x}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1}>
        <SpotlightCard className="mt-4 p-6 sm:p-8">
          <h3 className="mb-6 text-xl font-semibold tracking-tight">{s.langTitle}</h3>
          <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {s.langs.map((l, i) => (
              <div key={l.name}>
                <div className="mb-2 flex items-baseline justify-between">
                  <span className="font-medium">{l.name}</span>
                  <span className="text-sm text-zinc-500">{l.level}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-zinc-200 dark:bg-white/10">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${l.pct}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.1 * i, ease }} className="h-full rounded-full bg-gradient-to-r from-violet-500 to-pink-500" />
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </Reveal>
    </section>
  )
}

export function Contact({ t, lang }) {
  const c = t.contact
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL) } catch { /* clipboard unavailable */ }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }
  return (
    <section id="contact" className={`${wrap} scroll-mt-24 pb-16`}>
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-zinc-900 px-6 py-16 text-white sm:px-14 sm:py-24 dark:bg-white/[0.04] dark:ring-1 dark:ring-white/10">
          <div aria-hidden className="absolute -top-32 -right-32 -z-10 size-[28rem] rounded-full bg-gradient-to-br from-violet-600/60 to-pink-500/50 blur-3xl animate-float" />
          <div aria-hidden className="absolute -bottom-40 -left-20 -z-10 size-[22rem] rounded-full bg-amber-400/20 blur-3xl" />
          <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
          <p className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400"><Mail size={15} />{c.eyebrow}</p>
          <h2 className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            {c.title[0]} <span className="font-serif font-normal italic grad-text">{c.title[1]}</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg text-pretty text-zinc-400">{c.text}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href={`mailto:${EMAIL}`} className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-white px-7 font-medium text-zinc-900 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-pink-500/30">
              <Mail size={18} />{c.send}
            </a>
            <button onClick={copy} className="inline-flex h-14 min-w-0 items-center justify-center gap-3 rounded-full border border-white/15 px-6 font-mono text-sm transition hover:border-white/40">
              <span className="truncate">{EMAIL}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={copied ? 'y' : 'n'} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.5, opacity: 0 }} className="inline-flex shrink-0 items-center gap-1.5 font-sans text-xs text-zinc-400">
                  {copied ? <><Check size={15} className="text-emerald-400" />{c.copied}</> : <><Copy size={15} />{c.copy}</>}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
          </div>
          <ContactForm lang={lang} />
          </div>
        </div>
      </Reveal>
      <footer className="mt-12 flex flex-col items-center justify-between gap-3 text-sm text-zinc-500 sm:flex-row">
        <span>© {new Date().getFullYear()} Ariungerel Otgonbayar</span>
        <span>{t.footer}</span>
      </footer>
    </section>
  )
}
