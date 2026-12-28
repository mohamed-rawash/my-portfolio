import { useEffect } from 'react'

export function useMotion() {
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)')
    const portrait = document.querySelector('.portrait')
    function reset() {
      portrait.style.removeProperty('--x')
      portrait.style.removeProperty('--y')
    }
    function follow(event) {
      if (!motion.matches || event.pointerType !== 'mouse') return
      const box = portrait.getBoundingClientRect()
      portrait.style.setProperty('--x', ((event.clientX - box.left) / box.width - 0.5) * 24 + 'px')
      portrait.style.setProperty('--y', ((event.clientY - box.top) / box.height - 0.5) * 24 + 'px')
    }
    portrait.addEventListener('pointermove', follow)
    portrait.addEventListener('pointerleave', reset)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('arrived')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -5% 0px' },
    )
    document
      .querySelectorAll(
        '.work-title, .about > div, .expertise, .career-intro, .experience li, .contact > div, form',
      )
      .forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      portrait.removeEventListener('pointermove', follow)
      portrait.removeEventListener('pointerleave', reset)
      reset()
    }
  }, [])
}
