import { useEffect, useLayoutEffect, useState } from 'react'
import { ArrowDown, ArrowUp, ArrowUpRight, Globe2, Menu, X } from 'lucide-react'
import { Language, useLanguage } from './language'
import Projects from './Projects'
import { About, Contact, Experience, Socials } from './Profile'
import { useMotion } from './Motion'
import './App.css'

const sections = [
  ['home', 'Home', 'الرئيسية'],
  ['work', 'Work', 'الأعمال'],
  ['about', 'About', 'عنّي'],
  ['experience', 'Experience', 'الخبرة'],
  ['contact', 'Contact', 'تواصل'],
]

function Header() {
  const { ar, setAr, t } = useLanguage()
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const anchors = sections.map(([id]) => document.getElementById(id))
    function update() {
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3
      const current = anchors
        .filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.32)
        .pop()
      setActive(bottom ? 'contact' : current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') setOpen(false)
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a
          className="brand"
          href="#home"
          aria-label={t('Mohamed Rawash, home', 'محمد رواش، الرئيسية')}
          onClick={() => setOpen(false)}
        >
          <img src="/rawash.svg?v=19b" width="147" height="32" alt="Rawash" />
        </a>
        <nav id="links" className={open ? 'open' : ''} aria-label={t('Main', 'الرئيسية')}>
          {sections.map(([id, en, arabic]) => (
            <a
              href={'#' + id}
              key={id}
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {t(en, arabic)}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="lang"
            lang={ar ? 'en' : 'ar'}
            onClick={() => {
              setAr(!ar)
              setOpen(false)
            }}
          >
            <Globe2 size={17} />
            {t('العربية', 'English')}
          </button>
          <a className="button dark" href="#contact" onClick={() => setOpen(false)}>
            {t('Let’s talk', 'تواصل معي')}
            <ArrowUpRight size={18} />
          </a>
          <button
            className="menu"
            aria-expanded={open}
            aria-controls="links"
            aria-label={t('Menu', 'القائمة')}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}

function Portrait() {
  return (
    <div className="portrait" aria-hidden="true" dir="ltr">
      <img src="/images/mohamed.webp" width="1280" height="1280" alt="" />
      <svg className="rays" viewBox="0 0 82 78">
        <path d="M8 54Q24 54 35 59M20 22Q34 34 46 46M57 6Q58 18 63 33" />
      </svg>
      <svg className="code" viewBox="0 0 84 56">
        <path d="M21 11 4 26l16 13M51 4 33 51M64 13l16 14-16 15" />
      </svg>
      <svg className="loop" viewBox="0 0 145 130">
        <path
          pathLength="1"
          d="M5 119c42 7 86-24 79-53-7-26-45 7-12 16 26 7 58-23 58-73m-18 23 18-25 11 28"
        />
      </svg>
      <svg className="twinkle" viewBox="0 0 52 58">
        <path d="M24 4q2 22 23 24-20 2-23 25-2-23-20-25Q22 26 24 4Z" />
      </svg>
    </div>
  )
}

function CairoTime() {
  const { ar, t } = useLanguage()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(timer)
  }, [])
  return (
    <div className="status">
      <span />
      {t('Cairo, Egypt', 'القاهرة، مصر')}
      <time dateTime={now.toISOString()}>
        {now.toLocaleTimeString(ar ? 'ar-EG' : 'en-US', {
          timeZone: 'Africa/Cairo',
          hour: 'numeric',
          minute: '2-digit',
        })}
      </time>
    </div>
  )
}

function Hero() {
  const { t } = useLanguage()
  return (
    <section id="home" className="wrap hero">
      <div className="intro">
        <CairoTime />
        <h1>
          <span className="name-line">{t('Mohamed', 'محمد')}</span>{' '}
          <span className="name-line">
            {t('Rawash', 'رواش')}
            <span className="accent">.</span>
          </span>
        </h1>
        <p>
          <strong>
            {t('Mobile App & Front-End Developer', 'مطوّر تطبيقات موبايل وواجهات ويب')}
          </strong>{' '}
          {t(
            'I’ve spent over three years shipping iOS and Android apps. I also build storefronts and dashboards with React and Vue.',
            'أطوّر تطبيقات iOS وAndroid وأنشرها منذ أكثر من ٣ سنوات. وأبني واجهات المتاجر ولوحات التحكم باستخدام React وVue.',
          )}
        </p>
        <div className="hero-links">
          <a href="#work" className="button primary">
            {t('View my work', 'استعرض أعمالي')}
            <ArrowDown size={19} />
          </a>
          <Socials />
        </div>
      </div>
      <Portrait />
    </section>
  )
}

export default function App() {
  useMotion()
  const [ar, setAr] = useState(() => {
    try {
      return localStorage.getItem('language') === 'ar'
    } catch {
      return false
    }
  })
  useLayoutEffect(() => {
    const lang = ar ? 'ar' : 'en'
    document.documentElement.lang = lang
    document.documentElement.dir = ar ? 'rtl' : 'ltr'
    document.title = ar
      ? 'محمد رواش — مطوّر تطبيقات موبايل وواجهات ويب'
      : 'Mohamed Rawash — Mobile App & Front-End Developer'
    try {
      localStorage.setItem('language', lang)
    } catch {
      /* Storage is optional in local previews. */
    }
  }, [ar])
  return (
    <Language.Provider value={{ ar, setAr }}>
      <Header />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
      <footer className="wrap">
        <span>
          © {new Date().getFullYear()} {ar ? 'محمد رواش' : 'Mohamed Rawash'}
        </span>
        <a href="#home">
          {ar ? 'للأعلى' : 'Back to top'}
          <ArrowUp size={16} />
        </a>
      </footer>
    </Language.Provider>
  )
}
