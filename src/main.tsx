import ContactClose from './ContactClose'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import About from './About'
import TitleFlight from './TitleFlight'
import InkFlight from './InkFlight'
import {createRoot} from 'react-dom/client'
import {useEffect} from 'react'
import {gsap} from 'gsap'

import './style.css'
import './work.css'
import WorkShowcase from './WorkShowcase'




function App(){

 // Resolve direct section links after React mounts the Vite page.
 useEffect(() => {
   const id = window.location.hash.slice(1)
   if (id) document.getElementById(id === "projects" ? "work" : id)?.scrollIntoView()
 }, [])

 // FLUID SCROLL V2
 useEffect(() => {

   // Native scrolling comparison mode.
   if (
     new URLSearchParams(window.location.search)
       .has('native-scroll')
   ) return

   const motion = window.matchMedia(
     '(prefers-reduced-motion: reduce)'
   )

   let engine: Lenis | null = null

   // Reuse GSAP's ticker.
   // No competing requestAnimationFrame loop.
   const tick = () => {
     engine?.raf(performance.now())
   }

   const destroy = () => {
     gsap.ticker.remove(tick)
     engine?.destroy()
     engine = null
   }

   const synchronize = () => {

     if (motion.matches) {
       destroy()
       return
     }

     if (engine) return

     engine = new Lenis({

       // Use the actual browser scroll position.
       wrapper: window,
       content: document.documentElement,

       // GSAP controls the animation clock.
       autoRaf: false,
       autoResize: true,

       // Fluid momentum scrolling.
       smoothWheel: !(/Firefox\//i.test(navigator.userAgent) &&
         new URLSearchParams(window.location.search).get('wheel') !== 'lenis'),
       lerp: 0.085,
       wheelMultiplier: 1,

       orientation: 'vertical',
       gestureOrientation: 'vertical',

       // Keep natural mobile touch scrolling.
       syncTouch: false,
       touchMultiplier: 1,

       infinite: false,

       // Smooth internal navigation.
       anchors: true,

       // Preserve interactive native scroll areas.
       prevent: (node) =>
         node.matches(
           'textarea, select, ' +
           '[contenteditable="true"], ' +
           '[data-native-scroll]'
         ),

     })

     gsap.ticker.add(tick)
   }

   synchronize()

   motion.addEventListener(
     'change',
     synchronize
   )

   return () => {
     motion.removeEventListener(
       'change',
       synchronize
     )

     destroy()
   }

 }, [])

 useEffect(()=>{
 const hero=document.getElementById('home')!
 const mm=gsap.matchMedia()
 mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const loop=gsap.to('.track',{xPercent:-50,duration:23,repeat:-1,ease:'none',paused:true})
   let active=false
   const sync=()=>{
     const on=active && !document.hidden
     loop.paused(!on)
     hero.classList.toggle('scene-away',!on)
   }
   const io=new IntersectionObserver(entries=>{
     const e=entries[entries.length-1]
     active=e.isIntersecting
     sync()
   },{threshold:0})
   io.observe(hero)
   document.addEventListener('visibilitychange',sync)
   return ()=>{io.disconnect();document.removeEventListener('visibilitychange',sync);hero.classList.remove('scene-away')}
 })
  return ()=>mm.revert()
 },[])
 return <>
 <header id="home">
 <InkFlight />
 <img className="photo" src="/portrait.png" alt="Anass Guendaoui" fetchPriority="high"/>
 <nav><a href="#home" className="brand">© Code by Anass</a><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
 <div className="location">Based in<br/>Morocco<svg viewBox="0 0 42 42" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="21" cy="21" r="19"/><ellipse cx="21" cy="21" rx="9" ry="19"/><path d="M2 21h38M6 10q15 7 30 0M6 32q15-7 30 0"/></svg></div>
 <div className="role">
   <TitleFlight />
   <small>Backend · Systems · Full-Stack</small>
 </div>
 <h1 aria-label="Anass Guendaoui"><span className="track" aria-hidden="true"><span>Anass Guendaoui —&nbsp;</span><span>Anass Guendaoui —&nbsp;</span></span></h1>
 <a className="scroll" href="#about">Explore the notebook ↓</a>
 </header>
 <main className="paper">
 <About />
 <WorkShowcase />
 </main>
 <ContactClose />
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
