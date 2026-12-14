import {useEffect, useRef} from 'react'
import {gsap} from 'gsap'

export default function PaperPilot() {
  const plane = useRef<SVGGElement>(null)
  const line = useRef<SVGPathElement>(null)
  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const target = plane.current!
      const path = line.current!
      const length = path.getTotalLength()
      const progress = { distance: 0 }
      const flight = gsap.timeline({repeat: -1, repeatDelay: .15})
      flight.fromTo(plane.current, {opacity:0}, {opacity:1, duration:.25})
        .to(progress, {
          distance:length, duration:2.8, ease:'power1.inOut',
          onUpdate() {
            const point = path.getPointAtLength(progress.distance)
            const before = path.getPointAtLength(Math.max(0, progress.distance-1))
            const after = path.getPointAtLength(progress.distance+1)
            const heading = Math.atan2(after.y-before.y, after.x-before.x) * 180/Math.PI
            const scale = .48 + .52 * progress.distance/length
            plane.current?.setAttribute('transform',
              'translate(' + point.x + ' ' + point.y + ') rotate(' + (heading+42) +
              ') scale(' + scale + ') translate(-302 -23)')
          }
        }, 0)
        .to(plane.current, {opacity:0, duration:.35}, '+=3.8')
      return () => target.removeAttribute('transform')

    })
    return () => media.revert()
  }, [])
  return <svg className="pilot" viewBox="0 0 330 110" aria-hidden="true"
    fill="none" stroke="currentColor" strokeWidth="2.3"
    strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 87Q41 82 94 86L74 88"/>
    <g className="pilot-body">
      <path d="M56 48C35 44 43 14 60 15C83 17 76 51 56 48Z"/>
      <path d="M62 27v2m7-4v2m-8 10q4 1 7-4M55 48L49 84M53 59L32 71L23 84"/>
      <path className="toss" d="M53 57L74 65L96 46m-4 1 4-1 1-5"/>
    </g>
    <path d="M49 83L69 71L90 92L96 89M50 84L74 85L80 105L87 104"/>
    <path ref={line} className="flight-trace" d="M105 43C147 3 193 105 223 60C249 20 173 10 194 52C217 97 271 42 302 23"
      strokeWidth="1.6" strokeDasharray="4 6"/>
    <g ref={plane} className="plane">
      <path fill="currentColor" stroke="none" d="M282 15L327 2L308 43L300 26L316 10L295 23Z"/>
      <path d="M295 23L295 35L300 28" strokeWidth="1.7"/>
    </g>
  </svg>
}
