import { useRef, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react'
import { useLanguage } from './language'
import projects from './projects.json'
import './Projects.css'

const covers = {
  kun: [0, 1],
  bebo: [2, 3],
  taaly: [1, 0],
  fakkarni: [0, 1],
  ella: [0],
  chini: [1, 0],
  locale: [0],
  bookly: [0],
}

export default function Projects() {
  const { ar, t, index } = useLanguage()
  const [filter, setFilter] = useState('all')
  const [project, setProject] = useState(null)
  const [slide, setSlide] = useState(0)
  const dialog = useRef(null)
  const visible = projects.filter((p) => filter === 'all' || p.platforms.includes(filter))
  const filters = {
    all: t('All', 'الكل'),
    mobile: t('Mobile apps', 'تطبيقات الموبايل'),
    web: t('Front-end', 'واجهات الويب'),
  }
  const image = project?.images[slide]
  const count = project?.images.length
  const move = (offset) => setSlide((current) => (current + count + offset) % count)
  function show(item) {
    setProject(item)
    setSlide(ar && item.id === 'bebo' ? 0 : covers[item.id][0])
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }
  return (
    <section id="work" className="wrap section">
      <div className="work-title">
        <h2>
          {t('Selected work', 'مختارات من أعمالي')}
          <span className="accent">.</span>
        </h2>
        <div className="filters" role="group" aria-label={t('Filter work', 'تصفية الأعمال')}>
          {Object.entries(filters).map(([id, label]) => (
            <button key={id} aria-pressed={filter === id} onClick={() => setFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid" key={filter}>
        {visible.map((p) => (
          <button key={p.id} className="project" onClick={() => show(p)} aria-haspopup="dialog">
            <span className={'cover ' + p.id} aria-hidden="true" dir="ltr">
              {covers[p.id].map((i) => (
                <span className="shot" key={i}>
                  <img
                    src={p.images[ar && p.id === 'bebo' ? i - 2 : i].src}
                    alt=""
                    loading="lazy"
                  />
                </span>
              ))}
            </span>
            <span className="caption">
              <span>
                <bdi>{p.name}</bdi>
                <span>{p.sub[index]}</span>
              </span>
              <span className="round">
                <ArrowUpRight />
              </span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-name"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(ar ? -1 : 1)
          if (e.key === 'ArrowLeft') move(ar ? 1 : -1)
        }}
      >
        <div className="detail">
          <button
            className="round close"
            onClick={() => dialog.current.close()}
            aria-label={t('Close', 'إغلاق')}
          >
            <X />
          </button>
          {project && (
            <>
              <div className={'gallery ' + project.id}>
                <a
                  className="enlarge"
                  href={image.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t('Open full image', 'فتح الصورة بالحجم الكامل')}
                >
                  <img key={image.src} src={image.src} alt={image.alt[index]} />
                  <Expand size={19} />
                </a>
                <div className="controls">
                  {count > 1 && (
                    <button
                      className="round"
                      onClick={() => move(-1)}
                      aria-label={t('Previous image', 'الصورة السابقة')}
                    >
                      <ChevronLeft />
                    </button>
                  )}
                  <span aria-live="polite">
                    {image.alt[index]}{' '}
                    {count > 1 && (
                      <bdi dir="ltr">
                        {slide + 1} / {count}
                      </bdi>
                    )}
                  </span>
                  {count > 1 && (
                    <button
                      className="round"
                      onClick={() => move(1)}
                      aria-label={t('Next image', 'الصورة التالية')}
                    >
                      <ChevronRight />
                    </button>
                  )}
                </div>
              </div>
              <div className="story">
                <h2 id="project-name">{project.name}</h2>
                <h3>{project.sub[index]}</h3>
                <p>{project.role[index]}</p>
                <p>{project.desc[index]}</p>
                <p>{project.solution[index]}</p>
                <ul>
                  {project.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
                {project.links && (
                  <div className="project-links">
                    {Object.entries(project.links).map(([label, href]) => (
                      <a key={label} className="repo" target="_blank" rel="noreferrer" href={href}>
                        {label} <ArrowUpRight size={17} />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </dialog>
    </section>
  )
}
