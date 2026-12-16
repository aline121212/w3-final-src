import gsap from 'gsap'

export function gsapAnimations() {
  const footer = document.querySelector('footer')

  if (!footer) return

  gsap.set('body', {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  })

  gsap.set('main', { flexGrow: 1 })
}

export { gsap }



