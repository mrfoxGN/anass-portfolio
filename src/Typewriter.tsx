import { useEffect, useState } from 'react'

const roles = [
  'Software Engineer',
  'Backend Developer',
  'Systems Programmer',
  'Full-Stack Developer',
]

export default function Typewriter() {
  const [text, setText] = useState('')

  useEffect(() => {
    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let index = 0
    let position = 0
    let deleting = false
    let timer: number

    function animate() {
      const current = roles[index]

      if (deleting) {
        position--
      } else {
        position++
      }

      setText(current.slice(0, position))

      let delay = deleting
        ? 20 + Math.random() * 15
        : 50 + Math.random() * 40

      if (!deleting && position === current.length) {
        deleting = true
        delay = 1800
      } else if (deleting && position === 0) {
        deleting = false
        index = (index + 1) % roles.length
        delay = 300
      }

      timer = window.setTimeout(animate, delay)
    }

    function start() {
      window.clearTimeout(timer)

      if (motion.matches) {
        setText(roles[0])
        return
      }

      index = 0
      position = 0
      deleting = false
      setText('')

      timer = window.setTimeout(animate, 600)
    }

    start()

    motion.addEventListener('change', start)

    return () => {
      window.clearTimeout(timer)
      motion.removeEventListener('change', start)
    }
  }, [])

  return (
    <div className="typewriter">
      <span className="sr-only">A Software Engineer</span>

      <span aria-hidden="true">
        A {text}
        <span className="typing-cursor">|</span>
      </span>
    </div>
  )
}
