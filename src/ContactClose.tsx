import {useLayoutEffect,useRef,useState} from 'react'
import {gsap} from 'gsap'
import './contact-close.css'

const email='anass23guendaoui@gmail.com'
const cv:string='/cv.pdf'
const links=[['GitHub','https://github.com/mrfoxGN'],['LinkedIn','https://www.linkedin.com/in/anass-guendaoui-b42abb2b1/']]

function Arrow(){
 return <svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.55"><path d="M3 29 28 4M5 4H28V27"/></svg>
}

// Reveal paths use the original 2022 x 778 painting's coordinate system.
// They only control what is visible. All ink comes from the supplied PNG.
const brush:[string,number,number,number][]=[
 ['M1683 145 Q1619 219 1645 305 C1687 485 1622 555 1555 626',105,.91,0],
 ['M1698 33 Q1590 114 1644 122 Q1682 126 1732 82 L1574 191',67,.48,.12],
 ['M1564 296 Q1549 346 1551 410 C1557 454 1460 501 1383 462 Q1340 438 1353 332',97,.89,.14],
 ['M1355 335 Q1301 480 1270 404 L1291 350',73,.4,-.1],
 ['M1294 350 Q1244 468 1160 444 Q1128 438 1169 342',90,.49,-.09],
 ['M1163 354 Q1141 410 1135 469 C1090 551 997 582 861 569 S413 532 187 671',84,1.55,-.12],
 ['M1484 222 L1545 281',80,.25,.18]
]

export default function ContactClose(){
 const ref=useRef<HTMLElement>(null)
 const [status,setStatus]=useState('')
 const timer=useRef(0)
 async function copy(){
  try{await navigator.clipboard.writeText(email);setStatus('Copied')}
  catch{
   const range=document.createRange()
   range.selectNodeContents(ref.current!.querySelector('.ag-address')!)
   const selection=window.getSelection()
   selection?.removeAllRanges()
   selection?.addRange(range)
   setStatus('Select & copy')
  }
  clearTimeout(timer.current)
  timer.current=window.setTimeout(()=>setStatus(''),1800)
 }
 useLayoutEffect(()=>{
  const host=ref.current!
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const play=host.querySelector<HTMLButtonElement>('.ag-replay')!
   const art=host.querySelector<SVGImageElement>('.ag-ink image')!
   const lines=host.querySelectorAll<SVGPathElement>('.ag-ink mask path')
   play.disabled=false
   let active=false
   let ready=false
   let alive=true
   const tl=gsap.timeline({paused:true,onComplete:()=>art.removeAttribute('mask')})
   lines.forEach((path,i)=>{
    const [, ,duration,delay]=brush[i]
    const length=path.getTotalLength()
    path.style.strokeDasharray=length+' '+length
    tl.fromTo(path,{strokeDashoffset:length},{strokeDashoffset:0,duration,
      ease:i===5?'power1.out':'sine.inOut'},tl.duration()+delay)
   })
   function sync(){tl.paused(!active||document.hidden||!ready)}
   function clearInk(){
    tl.pause(0,true)
    art.setAttribute('mask','url(#ag-brush-mask)')
   }
   clearInk()
   const preload=new Image()
   preload.src='/riad/anas-brush.png'
   preload.decode().catch(()=>{}).then(()=>{
    if(alive){ready=true;sync()}
   })
   function replay(){
    if(active && !document.hidden && ready){clearInk();tl.play()}
   }
   const observer=new IntersectionObserver(entries=>{
    const e=entries[entries.length-1]
    active=e.isIntersecting && e.intersectionRatio>=.28
    if(!e.isIntersecting)clearInk()
    sync()
   },{threshold:[0,.28]})
   observer.observe(host)
   play.addEventListener('click',replay)
   document.addEventListener('visibilitychange',sync)
   return ()=>{
    observer.disconnect()
    play.disabled=true
    play.removeEventListener('click',replay)
    document.removeEventListener('visibilitychange',sync)
    lines.forEach(line=>line.removeAttribute('style'))
    alive=false
    art.removeAttribute('mask')
   }
  },host)
  return ()=>{clearTimeout(timer.current);mm.revert()}
 },[])
 return <footer id="contact" className="ag-riad" ref={ref} aria-label="Contact Anass Guendaoui">
  <picture aria-hidden="true">
   <source media="(max-aspect-ratio: 1/1)" srcSet="/riad/terrace.webp"/>
   <img src="/riad/atlas.webp" alt="" loading="lazy" decoding="async"/>
  </picture>
  <div className="ag-host">Anass Guendaoui <span>Morocco</span></div>
  <div className="ag-meet">
   <button disabled type="button" className="ag-replay" aria-label="Replay the calligraphy of أنس" title="Replay calligraphy">
    <svg className="ag-ink" viewBox="0 0 2022 778" aria-hidden="true">
     <defs>
      <mask id="ag-brush-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="2022" height="778">
       {brush.map(([d,width])=><path key={d} d={d} fill="none" stroke="white" strokeWidth={width}/>)}
      </mask>
     </defs>
     <image width="2022" height="778" href="/riad/anas-brush.png"/>
    </svg>
   </button>
   <h2>Have a seat.</h2>
   <p>Open to software engineering opportunities.</p>
   <div className="ag-mail">
    <a className="ag-address" href={'https://mail.google.com/mail/?view=cm&fs=1&to='+encodeURIComponent(email)} target="_blank" rel="noopener noreferrer" title="Compose in Gmail (new tab)">{email}</a>
    <button className="ag-copy" type="button" aria-label="Copy email address" title="Copy email" onClick={copy}>
     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      {status==='Copied'?<path d="M3 12l6 6L21 5"/>:<><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M5 16H4Q3 16 3 14V5Q3 3 5 3H14Q16 3 16 5V6"/></>}
     </svg>
     <span role="status">{status}</span>
    </button>
   </div>
  </div>
  <div className="ag-elsewhere">
   {links.map(([text,url])=><a key={text} href={url}>{text}<Arrow/></a>)}
   {cv && <a href={cv} download>Download CV<Arrow/></a>}
  </div>
  <small>© {new Date().getFullYear()} Anass Guendaoui</small>
  <a className="ag-return" href="#home">Back to top<Arrow/></a>
 </footer>
}
