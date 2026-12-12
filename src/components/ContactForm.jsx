import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'

// EmailJS browser credentials — these are designed to be public.
// Never put the EmailJS *private* key in frontend code.
const EMAILJS = {
  serviceId: 'service_b5dsld7',
  templateId: 'template_z35hx1h',
  publicKey: '3zWRqA_SADg-9yEkO',
}

const L = {
  en: {
    title: 'Send a message', name: 'Your name', email: 'Your email', subject: 'Subject (optional)', message: 'Message',
    send: 'Send message', sending: 'Sending…', ok: 'Thank you! Your message has been sent — I’ll reply soon.',
    fail: 'Something went wrong. Please try again or email me directly.', again: 'Send another',
    errName: 'Please enter your name', errEmail: 'Please enter a valid email', errMsg: 'Please write at least 10 characters',
  },
  mn: {
    title: 'Зурвас илгээх', name: 'Таны нэр', email: 'Таны имэйл', subject: 'Гарчиг (заавал биш)', message: 'Зурвас',
    send: 'Илгээх', sending: 'Илгээж байна…', ok: 'Баярлалаа! Таны зурвас амжилттай илгээгдлээ — удахгүй хариу өгнө.',
    fail: 'Алдаа гарлаа. Дахин оролдох эсвэл шууд имэйлээр холбогдоно уу.', again: 'Дахин илгээх',
    errName: 'Нэрээ оруулна уу', errEmail: 'Зөв имэйл хаяг оруулна уу', errMsg: 'Дор хаяж 10 тэмдэгт бичнэ үү',
  },
  ja: {
    title: 'メッセージを送る', name: 'お名前', email: 'メールアドレス', subject: '件名（任意）', message: 'メッセージ',
    send: '送信する', sending: '送信中…', ok: 'ありがとうございます！メッセージを送信しました。折り返しご連絡いたします。',
    fail: '送信に失敗しました。もう一度お試しいただくか、直接メールでご連絡ください。', again: 'もう一度送る',
    errName: 'お名前を入力してください', errEmail: '正しいメールアドレスを入力してください', errMsg: '10文字以上入力してください',
  },
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ContactForm({ lang }) {
  const s = L[lang] || L.en
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | ok | fail
  const [errors, setErrors] = useState({})

  const onSubmit = async (e) => {
    e.preventDefault()
    const f = new FormData(formRef.current)
    if (f.get('company')) return // honeypot: bots fill hidden fields
    const name = String(f.get('name') || '').trim()
    const email = String(f.get('email') || '').trim()
    const subject = String(f.get('subject') || '').trim()
    const message = String(f.get('message') || '').trim()

    const errs = {}
    if (!name) errs.name = s.errName
    if (!EMAIL_RE.test(email)) errs.email = s.errEmail
    if (message.length < 10) errs.message = s.errMsg
    setErrors(errs)
    if (Object.keys(errs).length) return

    setStatus('sending')
    const title = subject || `Portfolio message from ${name}`
    try {
      // Send common variable names so the template works whichever ones it uses.
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, {
        name, email, title, message,
        from_name: name, from_email: email, reply_to: email,
        subject: title, user_name: name, user_email: email,
        time: new Date().toLocaleString('ja-JP', { timeZone: 'Asia/Tokyo' }),
        site_lang: lang,
      }, { publicKey: EMAILJS.publicKey, limitRate: { id: 'portfolio', throttle: 10000 } })
      setStatus('ok')
      formRef.current?.reset()
    } catch (err) {
      console.error('EmailJS error', err)
      setStatus('fail')
    }
  }

  const field = 'w-full rounded-2xl border bg-white/5 px-4 py-3.5 text-white placeholder:text-zinc-500 outline-none transition focus:border-violet-400 focus:bg-white/10 focus:ring-4 focus:ring-violet-500/20'
  const border = (k) => (errors[k] ? 'border-pink-400/80' : 'border-white/10')
  const Err = ({ k }) => errors[k] ? <p className="mt-1.5 text-xs text-pink-300" role="alert">{errors[k]}</p> : null

  return (
    <div className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl sm:p-7">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'ok' ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex min-h-[22rem] flex-col items-center justify-center text-center">
            <motion.div initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', bounce: 0.5 }}>
              <CheckCircle2 size={56} className="text-emerald-400" />
            </motion.div>
            <p className="mt-5 max-w-xs text-lg text-pretty">{s.ok}</p>
            <button onClick={() => setStatus('idle')} className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm transition hover:border-white/40">{s.again}</button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
            <h3 className="mb-2 text-lg font-semibold">{s.title}</h3>
            <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="sr-only" htmlFor="cf-name">{s.name}</label>
                <input id="cf-name" name="name" autoComplete="name" placeholder={s.name} className={`${field} ${border('name')}`} />
                <Err k="name" />
              </div>
              <div>
                <label className="sr-only" htmlFor="cf-email">{s.email}</label>
                <input id="cf-email" name="email" type="email" autoComplete="email" placeholder={s.email} className={`${field} ${border('email')}`} />
                <Err k="email" />
              </div>
            </div>
            <div>
              <label className="sr-only" htmlFor="cf-subject">{s.subject}</label>
              <input id="cf-subject" name="subject" placeholder={s.subject} className={`${field} border-white/10`} />
            </div>
            <div>
              <label className="sr-only" htmlFor="cf-message">{s.message}</label>
              <textarea id="cf-message" name="message" rows={5} placeholder={s.message} className={`${field} ${border('message')} resize-none`} />
              <Err k="message" />
            </div>
            {status === 'fail' && (
              <p className="flex items-start gap-2 rounded-xl bg-pink-500/10 px-3 py-2.5 text-sm text-pink-200" role="alert">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />{s.fail}
              </p>
            )}
            <button type="submit" disabled={status === 'sending'} className="group inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 font-medium text-white shadow-lg shadow-pink-500/20 transition hover:-translate-y-0.5 hover:shadow-pink-500/40 disabled:translate-y-0 disabled:opacity-70">
              {status === 'sending'
                ? <><Loader2 size={18} className="animate-spin" />{s.sending}</>
                : <><Send size={17} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />{s.send}</>}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
