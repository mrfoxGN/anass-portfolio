import { useEffect, useState, useRef } from 'react'
import './title-flight.css'

const roles = [
  'Software Engineer',
  'Backend Developer',
  'Systems Programmer',
  'Full-Stack Developer',
]

export default function TitleFlight() {
  const label=useRef<HTMLDivElement>(null)
  const [text, setText] = useState('')
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    let index = 0
    let position = 0
    let deleting = false
    let timer: number
    let visible=false

    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    function animate() {
      if(!visible || document.hidden || motion.matches)return
      const word = roles[index]

      position += deleting ? -1 : 1

      setText(word.slice(0, position))
      setTyping(true)

      let delay = deleting
        ? 22 + Math.random() * 12
        : 48 + Math.random() * 30

      if (!deleting && position === word.length) {
        deleting = true
        setTyping(false)
        delay = 1900
      } else if (deleting && position === 0) {
        deleting = false
        index = (index + 1) % roles.length
        setTyping(false)
        delay = 300
      }

      timer = window.setTimeout(animate, delay)
    }

    function start() {
      window.clearTimeout(timer)

      if (motion.matches) {
        setText(roles[0])
        setTyping(false)
        return
      }

      index = 0
      position = 0
      deleting = false
      setText('')
      timer = window.setTimeout(animate, 350)
    }

    function sync(){
      window.clearTimeout(timer)
      if(visible && !document.hidden && !motion.matches)
        timer=window.setTimeout(animate,position===0?350:deleting && position===roles[index].length?1900:60)
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting && entry.intersectionRatio>.9
      sync()
    },{threshold:[0,.9,1]})
    observer.observe(label.current!)
    document.addEventListener('visibilitychange',sync)
    start()
    motion.addEventListener('change', start)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange',sync)
      motion.removeEventListener('change', start)
    }
  }, [])

  return (
    <div className="clean-title" ref={label}>
      <span className="clean-accessible">
        A Software Engineer
      </span>

      <div aria-hidden="true">
        A {text}<span
          className={typing
            ? 'clean-cursor writing'
            : 'clean-cursor'}
        />
      </div>
    </div>
  )
}
