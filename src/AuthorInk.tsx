
import {
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react'

const TEXT =
  'I’m Anass. Drawn to the intricate logic of software, the architecture of systems, and the craftsmanship behind technology.'

type Glyph = [number, string[]]

// Ordered handwritten strokes.
// Each path describes an actual movement of the nib.

const alphabet: Record<string, Glyph> = {

  a: [13, [
    'M10 12 C5 8 1 15 2 20 C3 26 9 23 11 16',
    'M11 11 L10 21 Q10 25 14 20'
  ]],

  b: [13, [
    'M3 4 L2 22',
    'M2 15 C7 8 13 10 12 17 C11 24 5 25 2 21'
  ]],

  c: [11, [
    'M10 12 C5 8 1 14 2 19 C3 25 8 24 12 20'
  ]],

  d: [14, [
    'M11 12 C5 8 1 14 2 20 C3 25 9 24 11 17',
    'M13 3 L11 21 Q11 25 15 20'
  ]],

  e: [12, [
    'M2 16 C8 17 13 12 8 11 C3 9 0 17 3 21 Q7 26 13 20'
  ]],

  f: [10, [
    'M3 30 L7 8 C8 3 12 1 14 5',
    'M1 13 L12 12'
  ]],

  g: [13, [
    'M11 12 C5 8 1 15 2 20 C4 25 9 23 11 17',
    'M12 11 L10 27 C8 34 0 32 2 28'
  ]],

  h: [14, [
    'M3 4 L2 23',
    'M3 18 C7 10 13 8 12 16 L11 21 Q12 25 15 21'
  ]],

  i: [7, [
    'M4 12 L3 21 Q4 25 8 21',
    'M5 6 L5.4 5.4'
  ]],

  j: [8, [
    'M6 12 L4 28 Q1 34 -3 29',
    'M7 6 L7.4 5.4'
  ]],

  k: [13, [
    'M3 4 L2 23',
    'M12 11 L3 18 L12 24'
  ]],

  l: [7, [
    'M5 4 L3 20 Q3 25 8 21'
  ]],

  m: [21, [
    'M2 12 L1 23',
    'M2 18 Q9 5 10 15 L9 23',
    'M10 17 Q18 6 19 15 L18 22 Q19 25 22 21'
  ]],

  n: [14, [
    'M2 12 L1 23',
    'M2 18 Q10 6 12 15 L11 22 Q12 25 15 21'
  ]],

  o: [13, [
    'M9 11 C3 8 0 17 3 22 C7 27 14 21 12 15 Q11 11 9 11'
  ]],

  p: [14, [
    'M3 12 L1 31',
    'M3 16 C9 7 15 12 12 20 Q8 26 3 22'
  ]],

  q: [13, [
    'M11 12 C5 8 0 16 3 22 Q7 26 11 18',
    'M12 11 L10 31'
  ]],

  r: [10, [
    'M2 12 L1 23',
    'M2 17 Q7 8 11 12'
  ]],

  s: [11, [
    'M10 12 Q4 8 3 14 C3 17 12 18 8 22 Q4 26 0 22'
  ]],

  t: [9, [
    'M6 5 L3 20 Q3 26 10 21',
    'M0 12 L11 11'
  ]],

  u: [14, [
    'M3 11 L2 20 C2 26 8 24 11 17',
    'M12 11 L11 21 Q11 25 15 21'
  ]],

  v: [13, [
    'M1 11 Q2 19 6 23 L13 11'
  ]],

  w: [19, [
    'M1 11 Q2 20 5 23 L10 13 L13 23 L20 11'
  ]],

  x: [12, [
    'M2 11 L12 24',
    'M12 11 L1 24'
  ]],

  y: [13, [
    'M2 11 L2 19 Q3 26 11 17',
    'M12 11 L9 27 Q6 35 0 30'
  ]],

  z: [12, [
    'M1 12 L12 11 L1 23 Q7 21 13 24'
  ]],

  I: [10, [
    'M2 4 Q7 3 13 4',
    'M8 4 L4 23',
    'M0 23 L10 22'
  ]],

  A: [20, [
    'M0 24 L11 3 L18 23',
    'M5 15 L15 15'
  ]],

  D: [20, [
    'M4 4 L1 23',
    'M3 4 C23 0 25 25 1 23'
  ]],

  '.': [6, [
    'M3 23 L3.4 22.6'
  ]],

  ',': [6, [
    'M4 22 Q4 25 1 27'
  ]],

  '’': [6, [
    'M5 4 Q5 7 2 9'
  ]]

}

type Stroke = {
  d: string
  x: number
  y: number
  weight: number
  signature?: boolean
}

const SLANT = Math.tan(10 * Math.PI / 180)

function makeLayout(width: number) {

  const strokes: Stroke[] = []

  let x = 4
  let y = 5

  const words = TEXT.split(' ')

  for (const word of words) {

    const wordWidth = [...word].reduce(
      (total, char) =>
        total + (alphabet[char]?.[0] ?? 10),
      0
    )

    if (x + wordWidth > width - 8 && x > 4) {
      x = 4
      y += 36
    }

    for (const char of word) {

      const glyph = alphabet[char]

      if (!glyph) {
        x += 10
        continue
      }

      glyph[1].forEach((d, index) => {

        strokes.push({
          d,
          x: x + 4,
          y,
          weight: index === 0 ? 1.65 : 1.25
        })

      })

      x += glyph[0]
    }

    x += 8
  }

  // ANASS PERSONAL SIGNATURE

  y += 42
  x = Math.max(12, width - 205)

  const signaturePaths = [

    // Large, sweeping opening loop.
    {
      d: `M43 8
          C30 -5 8 1 3 17
          C-4 37 19 46 40 39
          C59 33 77 11 65 1
          C54 -8 30 2 13 16
          C1 26 8 39 26 39`,
      weight: 1.45
    },

    // Confident handwritten capital A.
    {
      d: `M19 44
          C29 31 46 7 59 0
          C65 -4 62 6 59 17
          L55 33
          Q53 41 62 34`,
      weight: 1.65
    },

    // Flowing crossbar of the A.
    {
      d: `M13 26
          C28 22 49 23 66 28`,
      weight: 1.15
    },

    // Naturally connected cursive "nass".
    {
      d: `M62 34
          Q67 29 72 20
          Q76 17 72 30
          C77 20 85 15 85 23
          L82 30
          Q82 36 90 29

          C85 22 96 15 101 20
          C108 26 93 37 90 30
          C87 24 96 16 103 20
          L100 30
          Q100 36 109 27

          Q116 14 120 17
          C125 20 114 24 115 27
          C116 30 126 29 121 34
          Q113 39 108 32
          Q121 35 130 25

          Q137 12 141 16
          C146 20 135 23 136 27
          C137 30 147 28 142 34
          Q134 39 129 32
          C143 36 151 27 158 25`,
      weight: 1.45
    },

    // Personal finishing flourish.
    // First descending loop.
    {
      d: `M158 25
          C168 18 164 38 153 51
          C141 67 137 55 145 45
          C157 32 178 35 183 47
          C193 65 179 70 174 57
          C169 45 180 33 185 28`,
      weight: 1.25
    },

    // Delicate final signature stroke.
    {
      d: `M42 46
          C78 39 119 40 153 43
          Q169 44 180 40`,
      weight: 1.0
    }

  ]
signaturePaths.forEach(stroke => {
    strokes.push({
      d: stroke.d,
      x,
      y,
      weight: stroke.weight,
      signature: true
    })
  })

  return {
    strokes,
    height: y + 76
  }
}

export default function AuthorInk() {

  const root = useRef<HTMLSpanElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const penRef = useRef<SVGImageElement>(null)

  const [width, setWidth] = useState(680)

  useLayoutEffect(() => {

    const element = root.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {

      const w = entry.contentRect.width

      // Smaller writing on mobile.
      const scale = w < 480 ? .82 : 1

      setWidth(
        Math.max(220, Math.round(w / scale))
      )

    })

    observer.observe(element)

    return () => observer.disconnect()

  }, [])

  const layout = useMemo(
    () => makeLayout(width),
    [width]
  )

  useLayoutEffect(() => {

    const svg = svgRef.current
    const pen = penRef.current

    if (!svg || !pen) return

    const instrument: SVGImageElement = pen

    const paths = Array.from(
      svg.querySelectorAll<SVGPathElement>(
        '[data-calligraphy-stroke]'
      )
    )

    if (!paths.length) return

    const lengths = paths.map(
      path => path.getTotalLength()
    )

    const reduced = matchMedia(
      '(prefers-reduced-motion: reduce)'
    )

    const staticMode = new URLSearchParams(
      location.search
    ).has('about-static')

    let visible = false
    let frame = 0
    let last = 0
    let elapsed = 0
    let index = 0

    let phase:
      'lift' | 'write' | 'signoff' | 'hold' | 'erase' | 'rest'
      = 'lift'

    type Point = { x: number; y: number }

    let from: Point = { x: 0, y: 0 }


    // INDEPENDENT PEN MOTION V4

    function penGuide(i: number, progress: number): Point {

      const stroke = layout.strokes[i]

      let first = i
      let end = i + 1

      // Group strokes belonging to the same letter.

      while (
        first > 0 &&
        layout.strokes[first - 1].x === stroke.x &&
        layout.strokes[first - 1].y === stroke.y
      ) {
        first--
      }

      while (
        end < layout.strokes.length &&
        layout.strokes[end].x === stroke.x &&
        layout.strokes[end].y === stroke.y
      ) {
        end++
      }

      const next = layout.strokes[end]

      const advance =
        next && next.y === stroke.y
          ? Math.min(24, next.x - stroke.x)
          : 12

      const t =
        (i - first + progress) / (end - first)

      // Smooth horizontal movement instead of
      // following every microscopic stroke.

      // Smooth overall handwriting trajectory.
      const guideX =
        stroke.x - SLANT * 22 + advance * t

      const guideY =
        stroke.y + 22 -
        Math.sin(t * Math.PI) * .8

      // Actual physical position of the writing nib.
      const nib = paths[i].getPointAtLength(
        lengths[i] * progress
      )

      const actualX =
        stroke.x + nib.x - SLANT * nib.y

      const actualY =
        stroke.y + nib.y

      // Blend real handwriting with controlled motion.
      return {
        x: guideX + (actualX - guideX) * .80,
        y: guideY + (actualY - guideY) * .70
      }
    }

    let visualPen: Point | null = null
    let lastPenTime = 0

    function placePen(p: Point, opacity = 1) {

      const now = performance.now()
      const dt = now - lastPenTime

      lastPenTime = now

      if (
        !visualPen ||
        dt > 200 ||
        instrument.style.opacity === '0'
      ) {
        visualPen = { ...p }
      } else {

        // Independent, frame-rate-aware damping.
        const smoothing = 1 - Math.exp(-dt / 24)

        visualPen.x +=
          (p.x - visualPen.x) * smoothing

        visualPen.y +=
          (p.y - visualPen.y) * smoothing
      }

      instrument.setAttribute(
        'transform',
        `translate(${visualPen.x} ${visualPen.y})`
      )

      instrument.style.opacity = String(opacity)
    }




    // Exact physical nib coordinates for signatures.

    function signaturePoint(
      i: number,
      progress: number
    ): Point {

      const stroke = layout.strokes[i]

      const nib = paths[i].getPointAtLength(
        lengths[i] * progress
      )

      return {
        x: stroke.x + nib.x - SLANT * nib.y,
        y: stroke.y + nib.y
      }
    }

    function placeSignaturePen(
      p: Point,
      opacity = 1
    ) {

      instrument.setAttribute(
        'transform',
        `translate(${p.x} ${p.y})`
      )

      instrument.style.opacity = String(opacity)
    }

    function reveal(i: number, amount: number) {

      const path = paths[i]
      const length = lengths[i]

      path.style.strokeDasharray =
        `${length} ${length + 2}`

      path.style.strokeDashoffset =
        String(length * (1 - amount))

      path.style.opacity =
        amount > 0 ? '1' : '0'
    }

    function showFullText() {

      paths.forEach((path) => {
        path.style.strokeDasharray = 'none'
        path.style.strokeDashoffset = '0'
        path.style.opacity = '1'
      })

      instrument.style.opacity = '0'
    }

    function reset() {

      paths.forEach((_, i) => reveal(i, 0))

      index = 0
      elapsed = 0
      phase = 'lift'

      from = penGuide(0, 0)

      instrument.style.opacity = '0'
    }

    const active = () =>
      visible &&
      !document.hidden &&
      !reduced.matches &&
      !staticMode

    // Draw the stroke and move the pen
    // using exactly the same path coordinates.

    function animate(now: number) {

      frame = 0

      if (!active()) {
        last = 0
        return
      }

      const dt = last
        ? Math.min(now - last, 45)
        : 0

      last = now
      elapsed += dt

      if (phase === 'lift') {

        const signing = Boolean(
          layout.strokes[index].signature
        )

        const target = signing
          ? signaturePoint(index, 0)
          : penGuide(index, 0)

        const dx = target.x - from.x
        const dy = target.y - from.y

        const distance = Math.hypot(dx, dy)

        const lineChange =
          index > 0 &&
          layout.strokes[index].y !==
          layout.strokes[index - 1].y

        const duration = signing
          ? Math.min(1100, 300 + distance * 3)
          : lineChange
            ? Math.min(650, 350 + distance * .4)
            : Math.min(100, 30 + distance * 1.5)

        const t = Math.min(
          elapsed / duration,
          1
        )

        const smooth =
          t * t * (3 - 2 * t)

        const position = {
          x: from.x + dx * smooth,

          y: from.y + dy * smooth -
             Math.sin(Math.PI * t) *
             (signing ? 5 : lineChange ? 7 : .4)
        }

        if (signing) {
          placeSignaturePen(position)
        } else {
          placePen(position)
        }

        if (t >= 1) {
          phase = 'write'
          elapsed = 0
        }

      } else if (phase === 'write') {

        const signing = Boolean(
          layout.strokes[index].signature
        )

        const length = lengths[index]

        // Medium-fast paragraph.
        // Slow and expressive signature.

        const duration = signing
          ? Math.max(450, length * 20)
          : Math.max(35, length * 1.9)

        const t = Math.min(
          elapsed / duration,
          1
        )

        const progress = signing
          ? t * t * (3 - 2 * t)
          : t

        reveal(index, progress)

        if (signing) {

          placeSignaturePen(
            signaturePoint(index, progress)
          )

        } else {

          placePen(penGuide(index, progress))

        }

        if (t >= 1) {

          from = signing
            ? signaturePoint(index, 1)
            : penGuide(index, 1)

          index++
          elapsed = 0

          if (index >= paths.length) {
            phase = 'signoff'
          } else {
            phase = 'lift'
          }
        }

      } else if (phase === 'signoff') {

        // Lift the pen gradually after signing.

        const t = Math.min(elapsed / 1200, 1)
        const smooth = t * t * (3 - 2 * t)

        placeSignaturePen({
          x: from.x + 28 * smooth,
          y: from.y - 22 * smooth
        }, 1 - smooth)

        if (t >= 1) {
          phase = 'hold'
          elapsed = 0
        }

      } else if (phase === 'hold') {

        // Reading pause.
        if (elapsed >= 10000) {

          index = paths.length - 1
          phase = 'erase'
          elapsed = 0
        }

      } else if (phase === 'erase') {

        const duration = Math.max(
          12,
          lengths[index] * .4
        )

        const t = Math.min(
          elapsed / duration,
          1
        )

        reveal(index, 1 - t)

        if (t >= 1) {

          index--
          elapsed = 0

          if (index < 0) {
            phase = 'rest'
          }

        }

      } else if (phase === 'rest') {

        if (elapsed >= 500) {
          reset()
        }

      }

      frame = requestAnimationFrame(animate)

    }

    function sync() {

      cancelAnimationFrame(frame)
      frame = 0
      last = 0

      if (reduced.matches || staticMode) {

        showFullText()
        return
      }

      if (active()) {
        frame = requestAnimationFrame(animate)
      } else {
        instrument.style.opacity = '0'
      }
    }

    function motionChanged() {
      reset()
      sync()
    }

    const observer = new IntersectionObserver(
      ([entry]) => {

        visible = entry.isIntersecting
        sync()

      },
      { threshold: 0 }
    )

    observer.observe(svg)

    reduced.addEventListener(
      'change',
      motionChanged
    )

    document.addEventListener(
      'visibilitychange',
      sync
    )


    reset()

    const signatureStart = layout.strokes.findIndex(
      stroke => stroke.signature === true
    )

    if (signatureStart >= 0) {

      // Complete the paragraph for the first cycle.

      for (let i = 0; i < signatureStart; i++) {
        reveal(i, 1)
      }

      index = signatureStart
      elapsed = 0
      phase = 'lift'

      const start = signaturePoint(index, 0)

      from = {
        x: start.x + 35,
        y: start.y - 20
      }
    }

    sync()


    return () => {

      cancelAnimationFrame(frame)
      observer.disconnect()

      reduced.removeEventListener(
        'change',
        motionChanged
      )

      document.removeEventListener(
        'visibilitychange',
        sync
      )

      showFullText()
    }

  }, [layout])

  return (

    <span
      ref={root}
      className="ag-calligraphy"
    >

      <span className="ag-author-sr">
        {TEXT}
      </span>

      <svg
        ref={svgRef}
        className="ag-calligraphy-svg"
        viewBox={`0 0 ${width} ${layout.height}`}
        width={width}
        height={layout.height}
        aria-hidden="true"
      >

        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >

          {layout.strokes.map((stroke, index) => (

            <path
              key={index}
              data-calligraphy-stroke=""
              d={stroke.d}
              strokeWidth={stroke.weight}
              transform={
                `translate(${stroke.x} ${stroke.y}) skewX(-10)`
              }
            />

          ))}

        </g>

        <image
          ref={penRef}
          href="/manuscript-v2/engraved-qalam.webp"
          x={-1.35}
          y={-69.45}
          width={64}
          height={70.73}
          preserveAspectRatio="xMidYMid meet"
          opacity={0}
        />

      </svg>

    </span>

  )
}
