import { useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring, AnimatePresence } from 'motion/react'
import { ArrowUp } from 'lucide-react'
import { content } from './content'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Contact, Education, Journey, Marquee, Skills, Work } from './components/Sections'

const store = {
  get: (k) => { try { return localStorage.getItem(k) } catch { return null } },
  set: (k, v) => { try { localStorage.setItem(k, v) } catch { /* ignore */ } },
}

function initialLang() {
  const saved = store.get('lang')
  if (saved && content[saved]) return saved
  const nav = (navigator.language || 'en').slice(0, 2)
  return content[nav] ? nav : 'en'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [showTop, setShowTop] = useState(false)
  const t = content[lang]

  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    document.documentElement.lang = lang
    store.set('lang', lang)
  }, [lang])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    store.set('theme', dark ? 'dark' : 'light')
  }, [dark])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 900)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="noise">
        <motion.div style={{ scaleX: bar }} className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400" />
        <Nav t={t} lang={lang} setLang={setLang} dark={dark} toggleDark={() => setDark((d) => !d)} />
        <main>
          <Hero t={t} />
          <Marquee />
          <About t={t} />
          <Journey t={t} />
          <Work t={t} lang={lang} />
          <Education t={t} />
          <Skills t={t} />
          <Contact t={t} lang={lang} />
        </main>
        <AnimatePresence>
          {showTop && (
            <motion.a
              href="#top" aria-label="Back to top"
              initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
              className="fixed right-5 bottom-5 z-40 grid size-12 place-items-center rounded-full bg-zinc-900 text-white shadow-xl transition hover:-translate-y-1 dark:bg-white dark:text-zinc-900"
            >
              <ArrowUp size={18} />
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  )
}
