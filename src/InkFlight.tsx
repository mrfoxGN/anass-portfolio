import {useLayoutEffect, useRef} from 'react'
import './flight.css'

const drawings = [
  "/drawings/Home-700x528.jpg",
  "/drawings/Neighbours-700x950.jpg",
  "/drawings/Nest-700x491.png",
  "/drawings/Oak_1024-700x917.png",
  "/drawings/Penne-700x942.png",
  "/drawings/Pinetree-700x919.jpg",
  "/drawings/Wood2-700x915.jpg",
  "/drawings/forteressedesalses-700x530.jpg",
  "/drawings/morning-700x516.jpg",
  "/drawings/penne-700x904.png",
  "/drawings/spicy-700x529.jpg",
  "/drawings/tree-roots.jpg",
  "/drawings/vinestock-700x947.jpg",
  "/drawings/volcanobeach_full-700x516.jpg",
  "/drawings/wall-700x519.jpg"
]
const tau = 2 * Math.PI
const smooth = (value: number) => {
  const t = Math.max(0,Math.min(1,value))
  return t*t*(3-2*t)
}

// INK RENDERING V3
// Textures are generated offline.

export default function InkFlight() {
  const host = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = host.current!
    const hero = root.closest('header')!
    const tiles = Array.from(root.querySelectorAll<HTMLImageElement>('.ink-tile'))
    const paths = Array.from(root.querySelectorAll('path'))
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let inView = false
    // CONTINUOUS INK V2
    let animations: Animation[] = []
    let phase = 0
    let previousWidth = 0
    let previousHeight = 0
    let raf = 0
    const duration = drawings.length * 2100

    function sync() {
      const shouldPlay =
        inView &&
        !document.hidden &&
        !reduced.matches

      for (const animation of animations) {
        if (shouldPlay) {
          animation.play()
        } else {
          animation.pause()
        }
      }

      if (reduced.matches) {
        root.style.transform = ''
      }
    }

    function layout() {
      const w = root.clientWidth, h = root.clientHeight
      if (!w || !h) return

      // Rebuild only when dimensions actually change.
      if (
        w === previousWidth &&
        h === previousHeight
      ) return

      previousWidth = w
      previousHeight = h
      phase = Number(animations[0]?.currentTime ?? phase) % duration
      animations.forEach(animation => animation.cancel())
      const mobile = w/h <= 1.2 || w <= 760
      const side = mobile ? Math.min(w*.33,h*.2) : Math.min(w*.16,h*.29)
      const points = Array.from({length:181}, (_,i) => {
        const t = i/180
        const angle = tau * (1.64*t - .46)
        const depth = Math.sin(angle)
        const x = Math.cos(angle)*(1-t)
        const px = .5 + x*(mobile ? .81 : .62)
        const py = (mobile ? .4 : .369) + (1-t)*depth*(mobile ? .26 : .306)
          - x*.103 + .024*Math.sin(2*angle)
        const guard = mobile ? smooth((py-.51)/.09) : smooth((px-.59)/.08)*smooth((py-.29)/.12)
        const fade = smooth(t/.057)*smooth((1-t)/.13)*smooth((py-.055)/.12)
        const scale = (1.14-t*.76)*(1+depth*.17)
        return {x:px*w, y:py*h, scale, turn:32*Math.cos(angle), bank:14*Math.sin(2*angle),
          opacity:fade*(.81-.3*t)*(1-.94*guard)*.88}
      })
      paths.forEach((path,index) => {
        path.setAttribute('d',points.map((p,i) => (i?'L':'M')+p.x.toFixed(1)+' '+
          (p.y+index*3*Math.sin(i*.18)).toFixed(1)).join(' '))
      })
      const frames = points.map(p => ({
        transform: 'translate3d('+(p.x-side/2)+'px,'+(p.y-side/2)+'px,0) perspective(700px) rotateZ('+
          p.bank+'deg) rotateY('+p.turn+'deg) scale('+p.scale+')',
        opacity:p.opacity
      }))
      animations = tiles.map((tile,index) => {
        tile.style.width = side+'px'
        const animation = tile.animate(frames,{duration,iterations:Infinity,easing:'linear'})
        animation.pause()
        animation.currentTime = phase + index*duration/tiles.length
        return animation
      })
      sync()
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse' || reduced.matches || !inView) return
      const x = event.clientX/innerWidth-.5
      const y = event.clientY/innerHeight-.5
      root.style.transform = 'translate3d('+x*28+'px,'+y*18+'px,0) rotate('+x*6+'deg)'
    }
    function reset() { root.style.transform = '' }
    function pulse(event: PointerEvent) {
      if (reduced.matches || (event.target as Element).closest('a,button,input')) return
      root.animate([{scale:'1'},{scale:'1.065',offset:.32},{scale:'1'}],
        {duration:900,easing:'ease-in-out'})
    }
    const resize = new ResizeObserver(() => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(layout)
    })
    const view = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      sync()
    },{threshold:0,rootMargin:'120px 0px'})
    // Keep background illustrations moving during scrolling.
    resize.observe(root)
    view.observe(hero)
    reduced.addEventListener('change',sync)
    document.addEventListener('visibilitychange',sync)
    hero.addEventListener('pointermove',move)
    hero.addEventListener('pointerleave',reset)
    hero.addEventListener('pointerdown',pulse)
    return () => {
      cancelAnimationFrame(raf)
      animations.forEach(animation => animation.cancel())
      resize.disconnect()
      view.disconnect()
      reduced.removeEventListener('change',sync)
      document.removeEventListener('visibilitychange',sync)
      hero.removeEventListener('pointermove',move)
      hero.removeEventListener('pointerleave',reset)
      hero.removeEventListener('pointerdown',pulse)
    }
  }, [])
  return <>
    <div className="ink-current" ref={host} aria-hidden="true">
      <svg width="100%" height="100%" fill="none" stroke="white">
        <path opacity=".23" strokeWidth=".85"/>
        <path opacity=".14" strokeWidth="1" strokeDasharray="2 8" strokeLinecap="round"/>
      </svg>
      {drawings.map(src => (
        <img
          key={src}
          className="ink-tile"
          src={
            '/ink-textures-v1/' +
            src.split('/').pop() +
            '.webp'
          }
          width={480}
          height={480}
          alt=""
          aria-hidden="true"
          draggable={false}
          decoding="async"
          loading="eager"
          fetchPriority="low"
        />
      ))}
    </div>
    <img className="photo foreground" src="/portrait.png" alt="" aria-hidden="true" />
  </>
}
