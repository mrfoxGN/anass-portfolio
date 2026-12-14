import AuthorInk from './AuthorInk'
import '@fontsource/almendra/latin-400.css'
import '@fontsource/almendra/latin-400-italic.css'
import {useLayoutEffect, useRef} from 'react'
import './about.css'


const flock=[
  [1,62,10,-11],[5,57,17,7],[8,52,20,-12],[12,55,13,12],
  [15,47,23,-17],[20,44,16,-7],[23,46,11,4],[27,38,18,-4]
]

// The finial, lunar disc and eastern ridge share one set of construction lines.
function Filaments(){
  return <svg className="ag-path" viewBox="0 0 1000 500" preserveAspectRatio="none"
      fill="none" stroke="currentColor" strokeLinecap="round">
    {[-2,-1,0,1,2].map(k=><path key={k} strokeWidth={k===0?1:.62}
      opacity={k===0?.78:.5} d={`M80 146 C166 ${240+k*10} 325 ${172-k*11} 458 186
        S598 ${93+k*15} 720 126 Q809 ${150-k*14} 884 76 Q881 ${135+k*6} 804 186`}/>)}
    <path strokeWidth=".7" strokeDasharray="1 5" d="M80 146 Q210 275 458 186 L884 76 804 186 720 126"/>
    <g transform="translate(884 76)"><g className="ag-knot" strokeWidth=".9">
      {[0,45,90,135].map(a=><path key={a} transform={'rotate('+a+')'}
        d="M0 -29L10 -10 29 0 10 10 0 29 -10 10 -29 0 -10 -10Z M0 -19 L7 -7 19 0"/>)}
    </g></g>
  </svg>
}

export default function About(){
  const ref=useRef<HTMLElement>(null)






  // ABOUT TYPEWRITER MOTION
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    const output = host.querySelector<HTMLElement>(
      '.ag-type-text'
    )

    if (!output) return

    const phrases = [
      'Scalable systems.',
      'Resilient architectures.',
      'Elegant abstractions.',
      'Computational logic.',
      'Digital foundations.'
    ]

    const reduced = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const staticMode = new URLSearchParams(
      location.search
    ).has('about-static')

    let index = 0
    let position = phrases[0].length
    let deleting = true
    let visible = false
    let timer = 0
    let nextDelay = 1800

    const canAnimate = () =>
      visible &&
      !document.hidden &&
      !reduced.matches &&
      !staticMode

    function schedule(delay: number) {
      window.clearTimeout(timer)
      nextDelay = delay

      if (canAnimate()) {
        timer = window.setTimeout(tick, delay)
      }
    }

    function tick() {
      if (!canAnimate()) return

      const phrase = phrases[index]

      if (deleting) {
        position = Math.max(0, position - 1)

        output!.textContent = phrase.slice(0, position)

        if (position === 0) {
          deleting = false
          index = (index + 1) % phrases.length
          schedule(280)
          return
        }

        schedule(32 + Math.random() * 16)

      } else {

        position = Math.min(phrase.length, position + 1)

        output!.textContent = phrase.slice(0, position - 1)

        const ink = document.createElement('span')
        ink.className = 'ag-fresh-ink'
        ink.textContent = phrase.charAt(position - 1)

        output!.appendChild(ink)

        if (position === phrase.length) {
          deleting = true
          schedule(1800)
          return
        }

        schedule(65 + Math.random() * 35)
      }
    }

    function sync() {
      window.clearTimeout(timer)

      host?.classList.toggle(
        'ag-typing-active',
        canAnimate()
      )

      if (reduced.matches || staticMode) {
        index = 0
        position = phrases[0].length
        deleting = true
        nextDelay = 1800
        output!.textContent = phrases[0]
        return
      }

      if (canAnimate()) {
        schedule(nextDelay)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      {
        threshold: 0,
        rootMargin: '80px 0px'
      }
    )

    host.classList.add('ag-typewriter')

    observer.observe(host)

    reduced.addEventListener('change', sync)

    document.addEventListener(
      'visibilitychange',
      sync
    )

    sync()

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()

      reduced.removeEventListener('change', sync)

      document.removeEventListener(
        'visibilitychange',
        sync
      )

      host.classList.remove(
        'ag-typewriter',
        'ag-typing-active'
      )
    }
  }, [])



  // Independent continuous typography animation.
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    const reduced = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const staticMode = new URLSearchParams(
      location.search
    ).has('about-static')

    let visible = false

    const sync = () => {
      host.classList.toggle(
        'ag-heading-playing',
        visible &&
        !document.hidden &&
        !reduced.matches &&
        !staticMode
      )
    }

    host.classList.add('ag-heading-live')

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      {
        threshold: 0,
        rootMargin: '80px 0px'
      }
    )

    observer.observe(host)

    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)

    sync()

    return () => {
      observer.disconnect()

      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)

      host.classList.remove(
        'ag-heading-live',
        'ag-heading-playing'
      )
    }
  }, [])



  // Lightweight typography entrance.
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      new URLSearchParams(location.search).has('about-static')
    ) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        host.classList.add('ag-title-revealed')
        observer.disconnect()
      },
      {threshold: 0.20}
    )

    observer.observe(host)

    return () => {
      observer.disconnect()
      host.classList.remove('ag-title-revealed')
    }
  }, [])



  // CINEMATIC NIGHT SKY V1

  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    const motion = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const staticMode = new URLSearchParams(
      window.location.search
    ).has('about-static')

    let visible = false

    const syncSky = () => {
      host.classList.toggle(
        'ag-night-playing',
        visible &&
        !document.hidden &&
        !motion.matches &&
        !staticMode
      )
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncSky()
      },
      {
        threshold: 0
      }
    )

    observer.observe(host)

    motion.addEventListener('change', syncSky)
    document.addEventListener('visibilitychange', syncSky)

    syncSky()

    return () => {
      observer.disconnect()

      motion.removeEventListener('change', syncSky)

      document.removeEventListener(
        'visibilitychange',
        syncSky
      )

      host.classList.remove('ag-night-playing')
    }
  }, [])



  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    const reduced = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const staticMode = new URLSearchParams(
      window.location.search
    ).has('about-static')

    let visible = false

    const syncFlight = () => {
      host.classList.toggle(
        'ag-fluid-flight-playing',
        visible &&
        !document.hidden &&
        !reduced.matches &&
        !staticMode
      )
    }

    host.classList.add('ag-fluid-flight')

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncFlight()
      },
      {
        threshold: 0,
        rootMargin: '100px 0px'
      }
    )

    observer.observe(host)

    reduced.addEventListener('change', syncFlight)

    document.addEventListener(
      'visibilitychange',
      syncFlight
    )

    syncFlight()

    return () => {
      observer.disconnect()

      reduced.removeEventListener(
        'change',
        syncFlight
      )

      document.removeEventListener(
        'visibilitychange',
        syncFlight
      )

      host.classList.remove(
        'ag-fluid-flight',
        'ag-fluid-flight-playing'
      )
    }
  }, [])



  // REALISTIC BIRD FLIGHT V7
  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    const motion = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const staticMode = new URLSearchParams(
      window.location.search
    ).has('about-static')

    let visible = false

    const sync = () => {
      host.classList.toggle(
        'ag-birds-playing',
        visible &&
        !document.hidden &&
        !motion.matches &&
        !staticMode
      )
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      {
        threshold: 0,
        rootMargin: '80px 0px'
      }
    )

    host.classList.add('ag-real-birds')

    observer.observe(host)

    motion.addEventListener('change', sync)

    document.addEventListener(
      'visibilitychange',
      sync
    )

    sync()

    return () => {
      observer.disconnect()

      motion.removeEventListener(
        'change',
        sync
      )

      document.removeEventListener(
        'visibilitychange',
        sync
      )

      host.classList.remove(
        'ag-real-birds',
        'ag-birds-playing'
      )
    }
  }, [])



  useLayoutEffect(() => {
    const host = ref.current
    if (!host) return

    let visible = false

    const syncMoon = () => {
      host.classList.toggle(
        'ag-moon-playing',
        visible && !document.hidden
      )
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        syncMoon()
      },
      { threshold: 0 }
    )

    observer.observe(host)

    document.addEventListener(
      'visibilitychange',
      syncMoon
    )

    host.classList.add('ag-moon-enabled')

    return () => {
      observer.disconnect()

      document.removeEventListener(
        'visibilitychange',
        syncMoon
      )

      host.classList.remove(
        'ag-moon-enabled',
        'ag-moon-playing'
      )
    }
  }, [])


  useLayoutEffect(()=>{
    const host=ref.current!
    const bridge=document.createElement('div')
    bridge.className='ag-bridge'
    bridge.setAttribute('aria-hidden','true')
    document.getElementById('home')?.append(bridge)
    // Keep the small woven motif square when the sky changes proportions.
    const drawing=host.querySelector<SVGSVGElement>('.ag-path')!
    const knot=host.querySelector<SVGGElement>('.ag-knot')!
    const aspect=new ResizeObserver(([entry])=>{
      const {width,height}=entry.contentRect
      if(height) knot.setAttribute('transform','scale(1 '+width/(2*height)+')')
    })
    aspect.observe(drawing)
    // Decode existing images without blocking scrolling.
    const images = host.querySelectorAll('img')

    images.forEach(image => {
      void image.decode().catch(() => {})
    })


    // ABOUT LIGHT MOTION V4
    // Visibility management only.
    // No scroll listeners or animation loops.

    const staticMode = new URLSearchParams(
      window.location.search
    ).has('about-static')

    const motion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    let visible = false

    const sync = () => {
      const enabled = !staticMode && !motion.matches

      host.classList.toggle(
        'ag-light-motion',
        enabled
      )

      host.classList.toggle(
        'ag-light-playing',
        enabled && visible && !document.hidden
      )

      host.classList.toggle(
        'ag-static',
        staticMode || motion.matches
      )
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        sync()
      },
      {
        threshold: 0
      }
    )

    observer.observe(host)

    motion.addEventListener('change', sync)

    document.addEventListener(
      'visibilitychange',
      sync
    )

    sync()

    return () => {
      observer.disconnect()
      aspect.disconnect()
      bridge.remove()

      motion.removeEventListener(
        'change',
        sync
      )

      document.removeEventListener(
        'visibilitychange',
        sync
      )

      host.classList.remove(
        'ag-light-motion',
        'ag-light-playing',
        'ag-static'
      )
    }
  },[])
  return <section id="about" ref={ref} aria-label="About Anass Guendaoui">
    <div className="ag-stage">
      <div className="ag-world" aria-hidden="true">

        <div className="ag-night-meteors" aria-hidden="true">
          <span className="ag-meteor ag-meteor-one"/>
          <span className="ag-meteor ag-meteor-two"/>
        </div>


        <Filaments/>
        <div className="ag-rise"><div className="ag-axis"><div className="ag-compass">
          <img className="ag-lunar" width="640" height="640" src="/luna.webp" alt="" decoding="async"/>
        </div></div></div>
        <div className="ag-range"><img src="/atlas.webp" width="2172" height="724" decoding="async" alt=""/></div>
        <div className="ag-flock"><div className="ag-flight">
          {flock.map(([x,y,w,r],i) => (
  <svg
    key={i}
    className="ag-real-bird ag-bird-v9"
    viewBox="-32 -24 64 48"
    aria-hidden="true"
    style={{
      left: (x / .32) + '%',
      top: y + '%',
      width: (w / 8 / .32 * .72) + '%',
      transform: 'rotate(' + r * .35 + 'deg)'
    }}
  >
    <path
      className="ag-bird-silhouette"
      d="M0 -2 C-8 -9 -18 -12 -30 -10 C-19 -8 -11 -3 -5 2 Q-2 4 -1 3 L0 6 L1 3 Q2 4 5 2 C11 -3 19 -8 30 -10 C18 -12 8 -9 0 -2 Z"
    />
  </svg>
))}
        </div></div>
      </div>
      <div className="ag-words">
        <h2 aria-label="Engineering beyond the surface. Scalable systems, resilient architectures and elegant abstractions.">

  <span className="ag-type-fixed">
    Engineering beyond the surface
  </span>

  <span className="ag-type-row" aria-hidden="true">
    <span className="ag-type-text">Scalable systems.</span>
  </span>

</h2>
      </div>
      <div className="ag-note ag-preview">
    <div className="ag-author-layout">

    

        <div className="ag-author-copy">

            <div className="ag-author-eyebrow">

                <svg
                    className="ag-author-ornament"
                    viewBox="0 0 40 40"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden="true"
                >
                    <path d="M20 2L25 15L38 20L25 25L20 38L15 25L2 20L15 15Z"/>
                    <rect
                        x="9"
                        y="9"
                        width="22"
                        height="22"
                        transform="rotate(45 20 20)"
                    />
                    <circle cx="20" cy="20" r="3"/>
                </svg>

                <span className="ag-author-sr">
    A note from the author
</span>

<span
    className="ag-author-label-ink"
    aria-hidden="true"
>
    {Array.from('A note from the author').map(
        (letter, index) => (
            <span
                key={index}
                className="ag-author-glyph"
            >
                {letter}
            </span>
        )
    )}
</span>

            </div>

            <p className="ag-author-description"><AuthorInk /></p>

        </div>

        <a className="ag-author-link" href="/about">

            <span>Discover my story</span>

            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
            >
                <path d="M5 19L19 5M5 5H19V19"/>
            </svg>

        </a>

    </div>
</div>
    </div>
  </section>
}