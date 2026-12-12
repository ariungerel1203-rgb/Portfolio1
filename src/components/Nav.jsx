import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { LANGS } from '../content'

const IDS = ['about', 'journey', 'work', 'skills', 'contact']

export default function Nav({ t, lang, setLang, dark, toggleDark }) {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    IDS.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect() }
  }, [])

  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  const langSwitch = (className, key) => (
    <div className={`flex rounded-full bg-zinc-100 p-0.5 dark:bg-white/5 ${className}`} role="group" aria-label="Language">
      {LANGS.map((l) => (
        <button
          key={l.code}
          onClick={() => setLang(l.code)}
          aria-pressed={lang === l.code}
          className={`relative rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${lang === l.code ? 'text-white' : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-white'}`}
        >
          {lang === l.code && (
            <motion.span layoutId={`lang-pill-${key}`} className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-pink-500" transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }} />
          )}
          <span className="relative">{l.label}</span>
        </button>
      ))}
    </div>
  )

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-3 z-50 flex justify-center px-4 sm:top-5"
      >
        <nav
          className={`flex w-full max-w-5xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 sm:pl-5 ${
            scrolled
              ? 'border-zinc-200/80 bg-white/75 shadow-lg shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/60 dark:shadow-black/30'
              : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#top" className="flex items-center gap-2 pl-1 font-serif text-2xl italic leading-none">
            <span className="grad-text">A.</span>
            <span className="hidden text-base font-sans not-italic font-semibold tracking-tight sm:inline">Ariungerel</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === id ? 'text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'}`}>
                  {active === id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-zinc-900/5 dark:bg-white/10" transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />
                  )}
                  <span className="relative">{t.nav[id]}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            {langSwitch("hidden sm:flex", "nav")}
            <button onClick={toggleDark} aria-label="Toggle theme" className="grid size-9 place-items-center rounded-full text-zinc-600 transition hover:bg-zinc-900/5 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/10 dark:hover:text-white">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={dark ? 'm' : 's'} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  {dark ? <Moon size={17} /> : <Sun size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>
            <button onClick={() => setOpen(true)} aria-label="Open menu" className="grid size-9 place-items-center rounded-full bg-zinc-900 text-white md:hidden dark:bg-white dark:text-zinc-900">
              <Menu size={17} />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col bg-zinc-50/95 px-6 pt-5 pb-10 backdrop-blur-2xl md:hidden dark:bg-[#0b0b10]/95"
          >
            <div className="flex items-center justify-between">
              {langSwitch("", "menu")}
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-10 place-items-center rounded-full bg-zinc-900/5 dark:bg-white/10"><X size={18} /></button>
            </div>
            <ul className="mt-14 space-y-2">
              {IDS.map((id, i) => (
                <motion.li key={id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i + 0.1 }}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tight">
                    <span className="font-serif text-base text-zinc-400 italic">0{i + 1}</span>
                    {t.nav[id]}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
