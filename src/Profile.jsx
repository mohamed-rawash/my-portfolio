import { useState } from 'react'
import { ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { useLanguage } from './language'
import flutter from './assets/Mohamed-Rawash-Flutter.pdf'
import portrait from './assets/about.jpg'

const email = 'rawashmohamed36@gmail.com'

export function Socials() {
  return (
    <div className="socials">
      <a
        aria-label="GitHub"
        href="https://github.com/mohamed-rawash"
        target="_blank"
        rel="noreferrer"
      >
        <Github />
      </a>
      <a
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/mohamed-rawash-61b30a217/"
        target="_blank"
        rel="noreferrer"
      >
        <Linkedin />
      </a>
      <a aria-label="Email Mohamed" href={'mailto:' + email}>
        <Mail />
      </a>
    </div>
  )
}

export function About() {
  const { t } = useLanguage()
  return (
    <section className="wrap section about" id="about">
      <div>
        <img
          src={portrait}
          width="88"
          height="88"
          alt={t('Mohamed Rawash', 'محمد رواش')}
          loading="lazy"
        />
        <h2>
          {t('About me', 'عنّي')}
          <span className="accent">.</span>
        </h2>
        <p>
          {t(
            'I build mobile apps in Flutter, SwiftUI and Jetpack Compose. At KUN, I’m responsible for the seller app, where merchants manage stock, ship orders and review refunds in Arabic or English.',
            'أطوّر تطبيقات الموبايل باستخدام Flutter وSwiftUI وJetpack Compose. في KUN أتولّى تطوير تطبيق البائع الذي يتيح للتجّار إدارة المخزون وشحن الطلبات ومراجعة المرتجعات بالعربية والإنجليزية.',
          )}
        </p>
        <p>
          {t(
            'For Bebo, I connected three interfaces around a single appointment. A customer books on mobile, staff check them in through a Vue dashboard, and the owner updates services and prices on the React website.',
            'في Bebo ربطت تطبيق الموبايل بواجهتَين للويب. يحجز العميل موعدًا من هاتفه، ويسجّل الفريق حضوره من لوحة تحكّم بنيتها بـVue، ويحدّث صاحب الصالون الخدمات والأسعار على الموقع الذي طوّرته بـReact.',
          )}
        </p>
        <div className="downloads">
          <a className="button dark" href={flutter} download="Mohamed_Rawash_Flutter.pdf">
            <Download size={17} />
            {t('Download Flutter CV', 'تحميل السيرة الذاتية')} <small>PDF</small>
          </a>
        </div>
      </div>
      <dl className="expertise" id="skills">
        <dt>{t('Mobile app development', 'تطوير تطبيقات الموبايل')}</dt>
        <dd dir="ltr">Flutter, Dart, BLoC, Cubit, Riverpod, SwiftUI, Jetpack Compose</dd>
        <dt>{t('Front-end development', 'تطوير واجهات الويب')}</dt>
        <dd dir="ltr">React, Vue.js, JavaScript, HTML, CSS, Pinia, Vuetify</dd>
        <dt>{t('Payments & live sessions', 'الدفع والجلسات المباشرة')}</dt>
        <dd dir="ltr">Stripe, In-App Purchases, Agora, LiveKit, WebRTC</dd>
        <dt>{t('Data & integrations', 'البيانات والربط بالأنظمة')}</dt>
        <dd dir="ltr">GraphQL, REST, Node.js, Express, Firebase, Odoo, Hive, SQLite</dd>
        <dt>{t('Testing & releases', 'الاختبارات والإصدارات')}</dt>
        <dd dir="ltr">
          BLoC testing, GitHub Actions, Crashlytics, TestFlight, App Store Connect, Google Play
          Console
        </dd>
      </dl>
    </section>
  )
}

export function Experience() {
  const { t } = useLanguage()
  const jobs = [
    {
      company: 'KUN Arabian Portal',
      location: t('Dubai, UAE', 'دبي، الإمارات'),
      dates: t('Jun 2026 – Present', 'يونيو ٢٠٢٦ – الآن'),
      details: t(
        'I lead the migration from MVI to Clean Architecture one feature at a time, so the team can keep shipping. I set up the first GitHub Actions pipeline to check architecture rules and introduced unit, BLoC and repository tests.',
        'أقود الانتقال من MVI إلى Clean Architecture تدريجيًا، ميزة تلو الأخرى، مع استمرار إطلاق التحديثات. أنشأت أول مسار فحص آلي للمشروع باستخدام GitHub Actions، وأضفت اختبارات للوحدات وإدارة الحالة وطبقة البيانات.',
      ),
    },
    {
      company: 'Taaly',
      location: t('Amsterdam, Netherlands', 'أمستردام، هولندا'),
      dates: t('Apr 2024 – Jun 2026', 'أبريل ٢٠٢٤ – يونيو ٢٠٢٦'),
      details: t(
        'I built live coaching rooms, AI-led practice sessions and wallet top-ups. I also managed the mobile repository, set code review standards and automated builds and releases for both platforms.',
        'طوّرت غرف التدريب المباشر وجلسات المحادثة مع مدرّب بالذكاء الاصطناعي وشحن المحفظة. تولّيت إدارة مستودع التطبيق، ووضعت معايير مراجعة الكود وأعددت مسارًا آليًا لبناء الإصدارات ونشرها على المنصتين.',
      ),
    },
    {
      company: 'Gulf Programming',
      location: t('Sadat City, Egypt', 'مدينة السادات، مصر'),
      dates: t('Oct 2023 – Apr 2024', 'أكتوبر ٢٠٢٣ – أبريل ٢٠٢٤'),
      details: t(
        'I connected a mobile point-of-sale app to Odoo so staff could record sales from a phone. I also built an attendance app that used face recognition to record clock-ins and clock-outs in the same ERP system.',
        'ربطت تطبيق نقاط بيع بنظام Odoo ليتمكن الموظفون من تسجيل المبيعات من الهاتف. وطوّرت تطبيق حضور يستخدم التعرّف على الوجه لتسجيل أوقات الدخول والخروج ومزامنتها مع النظام نفسه.',
      ),
    },
  ]
  return (
    <section className="wrap section experience" id="experience">
      <div className="career-intro">
        <h2>
          {t('Experience', 'الخبرة المهنية')}
          <span className="accent">.</span>
        </h2>
        <div className="career-art">
          <img src="/images/development.webp" width="920" height="1150" loading="lazy" alt="" />
        </div>
      </div>
      <ol>
        {jobs.map((job) => (
          <li key={job.company}>
            <div className="period">{job.dates}</div>
            <div>
              <h3>
                <bdi>{job.company}</bdi>
              </h3>
              <div className="position">
                {t('Flutter Developer', 'مطوّر Flutter')} · {job.location}
              </div>
              <p>{job.details}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function Contact() {
  const { t } = useLanguage()
  const [state, setState] = useState('idle')
  async function send(e) {
    e.preventDefault()
    if (state === 'sending') return
    const form = e.currentTarget
    setState('sending')
    try {
      if (location.protocol === 'file:') {
        const draft = new FormData(form)
        const subject = encodeURIComponent('Portfolio inquiry — ' + draft.get('name'))
        const body = encodeURIComponent(draft.get('project') + '\n\n' + draft.get('email'))
        location.href = 'mailto:' + email + '?subject=' + subject + '&body=' + body
        setState('draft')
        return
      }
      await emailjs.sendForm('service_2j6efbi', 'template_zq1ex1e', form, 'u1ONGDDU3_wYg1HKT')
      form.reset()
      setState('done')
    } catch {
      setState('error')
    }
  }
  return (
    <section className="wrap section contact" id="contact">
      <div>
        <h2>
          {t('Have a project in mind', 'لديك مشروع')}
          <span className="accent">{t('?', '؟')}</span>
        </h2>
        <p>
          {t(
            'Need a mobile app, a storefront or a dashboard for your team? Tell me who will use it, what they need to do and when you want to launch.',
            'هل تحتاج إلى تطبيق موبايل أو واجهة متجر أو لوحة تحكّم لفريقك؟ احكِ لي عن المستخدمين، وما يحتاجون إلى إنجازه، وموعد الإطلاق المستهدف.',
          )}
        </p>
        <a className="email" href={'mailto:' + email}>
          {email}
          <ArrowUpRight size={19} />
        </a>
        <div className="channels">
          <a href="https://mostaql.com/u/rawash_mohamed" target="_blank" rel="noreferrer">
            {t('Mostaql', 'مستقل')}
            <ArrowUpRight size={16} />
          </a>
          <a href="https://wa.me/201033939689" target="_blank" rel="noreferrer">
            {t('WhatsApp', 'واتساب')}
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <form
        onSubmit={send}
        onChange={() => {
          if (state !== 'sending') setState('idle')
        }}
      >
        <label>
          {t('Name', 'الاسم')}
          <input
            autoComplete="name"
            dir="auto"
            name="name"
            required
            maxLength={100}
            pattern=".*\S.*"
          />
        </label>
        <label>
          {t('Email', 'البريد الإلكتروني')}
          <input
            autoComplete="email"
            dir="ltr"
            type="email"
            name="email"
            required
            maxLength={254}
          />
        </label>
        <label>
          {t('What do you need help with?', 'كيف يمكنني مساعدتك؟')}
          <textarea
            dir="auto"
            rows="4"
            name="project"
            required
            maxLength={3000}
            onChange={(e) =>
              e.target.setCustomValidity(
                e.target.value.trim() ? '' : t('Enter your message', 'اكتب رسالتك'),
              )
            }
          />
        </label>
        <button className="button dark" disabled={state === 'sending'}>
          {state === 'sending'
            ? t('Sending…', 'جارٍ الإرسال…')
            : location.protocol === 'file:'
              ? t('Open email app', 'فتح تطبيق البريد')
              : t('Send message', 'إرسال الرسالة')}
          <Send size={17} />
        </button>
        <div role="status">
          {state === 'draft' &&
            t(
              'Finish sending in your email app, or email me directly.',
              'أكمل الإرسال من تطبيق البريد أو راسلني مباشرة.',
            )}
          {state === 'done' && t('Thanks! Your message was sent.', 'شكرًا، تم إرسال رسالتك.')}
          {state === 'error' &&
            t(
              'Couldn’t send. Your message is still here. Please try again or email me directly.',
              'تعذّر الإرسال. رسالتك ما زالت هنا، حاول مجددًا أو راسلني بالبريد مباشرة.',
            )}
        </div>
      </form>
    </section>
  )
}
