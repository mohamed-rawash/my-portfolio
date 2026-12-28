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
            'At KUN, I’m responsible for the Flutter app sellers use to run their stores. A single order can touch stock, shipping, refunds and earnings. My job is to keep those steps connected, in Arabic and English.',
            'أتولّى تطوير تطبيق البائع في KUN. الطلب الواحد قد يغيّر المخزون، ويتطلّب شحنًا أو استرجاعًا، ويؤثر في أرباح المتجر. مهمتي أن يتمكّن البائع من متابعة كل خطوة بوضوح، بالعربية والإنجليزية.',
          )}
        </p>
        <p>
          {t(
            'I work with designers and backend engineers from the first Figma screens through release. After launch, I trace crashes in Firebase, write tests for the failures I find and ship fixes through TestFlight and Google Play.',
            'أعمل مع فريقَي التصميم والخدمات الخلفية من أول شاشة في Figma حتى النشر. وبعد الإطلاق، أتتبّع الأعطال في Firebase وأكتب اختبارات للحالات التي تسببت فيها، ثم أجهّز الإصلاحات للاختبار والإصدار.',
          )}
        </p>
        <div className="downloads">
          <a className="button dark" href={flutter} download="Mohamed_Rawash_Flutter.pdf">
            <Download size={17} />
            {t('Download Flutter CV', 'تحميل السيرة الذاتية')} <small>PDF</small>
          </a>
        </div>
      </div>
      <dl className="expertise">
        <dt>{t('Mobile engineering', 'هندسة تطبيقات الموبايل')}</dt>
        <dd dir="ltr">Flutter, Dart, BLoC, Cubit, Riverpod, SwiftUI, Jetpack Compose</dd>
        <dt>{t('Payments & live sessions', 'الدفع والجلسات المباشرة')}</dt>
        <dd dir="ltr">Stripe, In-App Purchases, Agora, LiveKit, WebRTC</dd>
        <dt>{t('Data & integrations', 'البيانات والربط بالأنظمة')}</dt>
        <dd dir="ltr">GraphQL, REST, Firebase, Odoo, Hive, SQLite</dd>
        <dt>{t('Testing & releases', 'الاختبارات والإصدارات')}</dt>
        <dd dir="ltr">
          BLoC testing, GitHub Actions, Crashlytics, TestFlight, App Store Connect, Google Play
          Console
        </dd>
        <dt>{t('Web & dashboards', 'الويب ولوحات التحكم')}</dt>
        <dd dir="ltr">React, Vue.js, JavaScript, Node.js, Express</dd>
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
      <h2>
        {t('Experience', 'الخبرة المهنية')}
        <span className="accent">.</span>
      </h2>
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
            'Starting a Flutter app, adding payments or getting a release ready for the stores? Tell me what’s working, what’s missing and when you want to launch.',
            'هل تبدأ تطبيق Flutter جديدًا، أم تحتاج إلى دمج الدفع أو تجهيز إصدار للنشر؟ أرسل لي ما أنجزته حتى الآن، وما تحتاجه، وموعد الإطلاق المستهدف.',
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
