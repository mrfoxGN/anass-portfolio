import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { createPortal } from 'react-dom'
import { gsap } from 'gsap'

const projects = [
  { name: 'Transcendence', discipline: 'Software Architecture & Backend',
    theme: 'Collaborative systems', stack: 'NestJS / TypeScript / MySQL',
    description: 'DevUP is a collaborative project management platform designed for software development teams, bringing project planning, task management, team collaboration and GitHub integration into a unified environment.',
    details: 'Modular monolithic architecture, RESTful APIs, OAuth 2.0 authorization, repository synchronization, commit analytics, role-based access control and relational database design.' },
  { name: 'Inception', discipline: 'Infrastructure & Containerization',
    theme: 'Container orchestration', stack: 'Docker / NGINX / MariaDB',
    description: 'Inception is a containerized web infrastructure built from scratch using Docker and Docker Compose. It brings together NGINX, WordPress and MariaDB within an isolated environment, where each service operates independently while communicating through a dedicated network.',
    details: 'A multi-container architecture built around service isolation, private networking, TLS encryption, persistent volumes and reproducible deployment through Docker Compose.' },
  { name: 'ft_irc', discipline: 'Network Programming',
    theme: 'Network communication', stack: 'C++ / TCP/IP / Sockets',
    description: 'A multi-client Internet Relay Chat server built from scratch in C++, implementing the IRC protocol over TCP/IP. The server enables users to connect, authenticate, join channels and exchange messages in real time through a shared communication infrastructure.',
    details: 'An event-driven client-server architecture based on non-blocking network I/O, connection lifecycle management, protocol parsing and shared channel state.' },
  { name: 'KernShell', discipline: 'Unix Systems Programming',
    theme: 'Process execution', stack: 'C / Unix / POSIX',
    description: 'KernShell is a Unix command-line interpreter built from scratch in C, designed to reproduce core Bash functionalities. It translates user commands into executable operations, handling command parsing, process execution and communication between processes.',
    details: 'The shell separates command parsing from execution, using process management, file descriptors and inter-process communication to execute commands and manage data flow between processes.' },
  { name: 'Bookstore', discipline: 'Full-Stack Engineering',
    theme: 'Application architecture', stack: 'Java / Spring Boot / Next.js',
    description: 'Bookstore is a full-stack e-commerce platform developed as part of my Bachelor’s final-year project. It provides a complete online shopping experience, from browsing the book catalog and managing shopping carts to checkout and order management.',
    details: 'A layered client-server architecture separating presentation, business logic and data persistence, with a Spring Boot backend communicating with a Next.js frontend through RESTful APIs.' },
]

const number = (index: number) => String(index + 1).padStart(2, '0')
const previewWidth = 400

const projectCovers: Record<number, string> = {
  0: '/projects/transcendence.webp',
  1: '/projects/inception.webp',
  2: '/projects/ft_irc.webp',
  3: '/projects/kernshell.webp',
  4: '/projects/bookstore.webp',
}

export default function WorkShowcase() {
  const [expanded, setExpanded] = useState<number | null>(null)
  const [preview, setPreview] = useState({ index: 0, visible: false })
  const active = useRef<number | null>(null)
  const floating = useRef<HTMLDivElement>(null)
  const motion = useRef<{ x: ReturnType<typeof gsap.quickTo>; y: ReturnType<typeof gsap.quickTo> } | null>(null)

  function hide() {
    if (active.current === null) return
    active.current = null
    setPreview(p => ({ ...p, visible: false }))
  }

  useEffect(() => {
    const el = floating.current
    if (!el) return
    const x = gsap.quickTo(el, 'x', { duration: .34, ease: 'power3.out' })
    const y = gsap.quickTo(el, 'y', { duration: .34, ease: 'power3.out' })
    motion.current = { x, y }
    const dismiss = () => hide()
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const visibility = () => { if (document.hidden) dismiss() }
    window.addEventListener('scroll', dismiss, { passive: true, capture: true })
    window.addEventListener('resize', dismiss)
    window.addEventListener('blur', dismiss)
    document.addEventListener('visibilitychange', visibility)
    media.addEventListener('change', dismiss)
    return () => {
      x.tween.kill(); y.tween.kill(); motion.current = null
      window.removeEventListener('scroll', dismiss, true)
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('blur', dismiss)
      document.removeEventListener('visibilitychange', visibility)
      media.removeEventListener('change', dismiss)
    }
  }, [])

  function follow(event: ReactPointerEvent<HTMLButtonElement>, index: number) {
    if (event.pointerType !== 'mouse' || expanded === index || !motion.current ||
        !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
    const w = Math.min(
      previewWidth,
      window.innerWidth - 32,
      (window.innerHeight - 32) * 4 / 3
    )
    const previewHeight = w * 3 / 4
    const right = event.clientX + 26
    const left = event.clientX - w - 26
    const x = Math.max(16, Math.min(right + w <= window.innerWidth - 16 ? right : left, window.innerWidth - w - 16))
    const y = Math.max(16, Math.min(event.clientY - previewHeight / 2, window.innerHeight - previewHeight - 16))
    const first = active.current === null
    if (first) { motion.current.x(x, x); motion.current.y(y, y) }
    else { motion.current.x(x); motion.current.y(y) }
    if (active.current !== index) {
      active.current = index
      setPreview({ index, visible: true })
    }
  }

  return (
    <section id="work" className="work-index" aria-labelledby="work-title">
      <div className="work-index-inner">
        <div className="work-intro">
          <h2 id="work-title">Systems I've built.</h2>
          <p>From low-level Unix programming to scalable backend architectures.</p>
        </div>
        <ul className="work-list" onPointerLeave={hide}>
          {projects.map((project, i) => (
            <li key={project.name} className="work-item" data-open={expanded === i}>
              <button type="button" className="work-row"
                aria-expanded={expanded === i} aria-controls={`work-detail-${i}`}
                onPointerEnter={event => follow(event, i)}
                onPointerMove={event => follow(event, i)}
                onPointerLeave={hide}
                onClick={() => { hide(); setExpanded(p => p === i ? null : i) }}>
                <span className="work-no">{number(i)}</span>
                <span className="work-name">{project.name}</span>
                <span className="work-category">{project.discipline}</span>
                <span className="work-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M5 19L19 5M5 5H19V19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
              </button>
              <div id={`work-detail-${i}`} className="work-detail" hidden={expanded !== i}>
                {i === 0 ? (
                  <>
                    <div className="work-devup-content">

                      <div className="work-devup-overview">
                        <span className="work-devup-label">
                          About DevUP
                        </span>

                        <h3>DevUP.</h3>

                        <p className="work-summary">
                          {project.description}
                        </p>
                      </div>

                      <div className="work-devup-contribution">
                        <span className="work-devup-label">
                          My role
                        </span>

                        <h4>Technical Lead &amp; Backend Developer</h4>

                        <p>
                          As Technical Lead and Backend Developer,
                          I contributed to the design of the system
                          architecture, coordinated technical
                          decisions within a five-member team,
                          and developed backend services and
                          GitHub integration.
                        </p>
                      </div>

                      <div className="work-devup-highlights">
                        <span className="work-devup-label">
                          Architecture
                        </span>

                        <p>{project.details}</p>
                      </div>

                    </div>

                    <div className="work-devup-stack">
                      <span className="work-devup-label">
                        Technologies
                      </span>

                      {[
                        ['Backend', 'NestJS · TypeScript · TypeORM'],
                        ['Frontend', 'React'],
                        ['Database', 'MySQL'],
                        ['Infrastructure', 'Docker'],
                        ['Integration', 'GitHub API · OAuth 2.0'],
                        ['Security & Realtime', 'JWT · Socket.IO']
                      ].map(([category, technology]) => (
                        <div
                          className="work-devup-stack-row"
                          key={category}
                        >
                          <span>{category}</span>
                          <p>{technology}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : i === 1 ? (
                  <>
                    <div className="work-devup-content">

                      <div className="work-devup-overview">
                        <span className="work-devup-label">
                          About Inception
                        </span>

                        <p className="work-summary">
                          {project.description}
                        </p>
                      </div>

                      <div className="work-devup-contribution">
                        <span className="work-devup-label">
                          My contributions
                        </span>

                        <p>
                          I designed custom Docker images, configured
                          communication between services, implemented
                          secure HTTPS access and managed persistent
                          storage to preserve application and database
                          data across container restarts.
                        </p>
                      </div>

                      <div className="work-devup-highlights">
                        <span className="work-devup-label">
                          Architecture
                        </span>

                        <p>{project.details}</p>
                      </div>

                    </div>

                    <div className="work-devup-stack">
                      <span className="work-devup-label">
                        Technologies
                      </span>

                      {[
                        ['Containerization', 'Docker · Docker Compose'],
                        ['Web server', 'NGINX'],
                        ['Application', 'WordPress'],
                        ['Database', 'MariaDB'],
                        ['Environment', 'Linux · Bash'],
                        ['Security', 'TLS / HTTPS']
                      ].map(([category, technology]) => (
                        <div
                          className="work-devup-stack-row"
                          key={category}
                        >
                          <span>{category}</span>
                          <p>{technology}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : i === 2 ? (
                  <>
                    <div className="work-devup-content">

                      <div className="work-devup-overview">
                        <span className="work-devup-label">
                          About ft_irc
                        </span>

                        <p className="work-summary">
                          {project.description}
                        </p>
                      </div>

                      <div className="work-devup-contribution">
                        <span className="work-devup-label">
                          My contributions
                        </span>

                        <p>
                          I worked on socket-based communication,
                          client connection management, IRC command
                          processing and message routing, ensuring
                          that multiple clients could interact
                          without blocking the server.
                        </p>
                      </div>

                      <div className="work-devup-highlights">
                        <span className="work-devup-label">
                          Architecture
                        </span>

                        <p>{project.details}</p>
                      </div>

                    </div>

                    <div className="work-devup-stack">
                      <span className="work-devup-label">
                        Technologies
                      </span>

                      {[
                        ['Language', 'C++98'],
                        ['Networking', 'TCP/IP · POSIX Sockets'],
                        ['Protocol', 'IRC'],
                        ['Architecture', 'Event-driven · Client-server'],
                        ['Communication', 'Non-blocking I/O'],
                        ['Environment', 'Linux · Unix']
                      ].map(([category, technology]) => (
                        <div
                          className="work-devup-stack-row"
                          key={category}
                        >
                          <span>{category}</span>
                          <p>{technology}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : i === 3 ? (
                  <>
                    <div className="work-devup-content">

                      <div className="work-devup-overview">
                        <span className="work-devup-label">
                          About KernShell
                        </span>

                        <p className="work-summary">
                          {project.description}
                        </p>
                      </div>

                      <div className="work-devup-contribution">
                        <span className="work-devup-label">
                          My contributions
                        </span>

                        <p>
                          I worked on command interpretation,
                          process creation, pipelines, input and
                          output redirections, environment variable
                          management and signal handling using
                          native Unix system calls.
                        </p>
                      </div>

                      <div className="work-devup-highlights">
                        <span className="work-devup-label">
                          Architecture
                        </span>

                        <p>{project.details}</p>
                      </div>

                    </div>

                    <div className="work-devup-stack">
                      <span className="work-devup-label">
                        Technologies
                      </span>

                      {[
                        ['Language', 'C'],
                        ['Environment', 'Linux · Unix'],
                        ['System interface', 'POSIX'],
                        ['Process management', 'fork() · execve() · waitpid()'],
                        ['Inter-process communication', 'pipe()'],
                        ['File descriptors', 'dup2() · open() · close()'],
                        ['Signal handling', 'signal() · sigaction()'],
                        ['Build automation', 'Makefile']
                      ].map(([category, technology]) => (
                        <div
                          className="work-devup-stack-row"
                          key={category}
                        >
                          <span>{category}</span>
                          <p>{technology}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : i === 4 ? (
                  <>
                    <div className="work-devup-content">

                      <div className="work-devup-overview">
                        <span className="work-devup-label">
                          About Bookstore
                        </span>

                        <p className="work-summary">
                          {project.description}
                        </p>
                      </div>

                      <div className="work-devup-contribution">
                        <span className="work-devup-label">
                          My contributions
                        </span>

                        <p>
                          I designed and developed backend services,
                          implemented RESTful APIs, structured the
                          relational database and integrated the
                          frontend with the backend. The platform
                          also includes an administration interface
                          for managing books and orders.
                        </p>
                      </div>

                      <div className="work-devup-highlights">
                        <span className="work-devup-label">
                          Architecture
                        </span>

                        <p>{project.details}</p>
                      </div>

                    </div>

                    <div className="work-devup-stack">
                      <span className="work-devup-label">
                        Technologies
                      </span>

                      {[
                        ['Language', 'Java · TypeScript'],
                        ['Backend', 'Spring Boot'],
                        ['Frontend', 'Next.js · React'],
                        ['Styling', 'Tailwind CSS'],
                        ['Database', 'PostgreSQL'],
                        ['Communication', 'REST APIs'],
                        ['Infrastructure', 'Docker']
                      ].map(([category, technology]) => (
                        <div
                          className="work-devup-stack-row"
                          key={category}
                        >
                          <span>{category}</span>
                          <p>{technology}</p>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="work-summary">
                        {project.description}
                      </p>
                      <p className="work-details-text">
                        {project.details}
                      </p>
                    </div>

                    <div className="work-detail-stack">
                      <span>Technology</span>
                      <p>{project.stack}</p>
                    </div>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
      {createPortal(
        <div ref={floating} className="ag-work-preview" data-visible={preview.visible} aria-hidden="true">
          <div className="ag-work-preview-card">
            <div className="ag-work-preview-track" style={{ transform: `translate3d(0,-${preview.index * 100}%,0)` }}>
              {projects.map((project, i) => (
                <div key={project.name} className="ag-work-preview-slide">
                  {projectCovers[i] ? (
                    <div className="ag-work-artwork">
                      <img
                        src={projectCovers[i]}
                        alt=""
                        draggable={false}
                        decoding="async"
                        width={1200}
                        height={900}
                      />
                    </div>
                  ) : (
                    <>
                      <span className="ag-work-preview-theme">
                        {project.theme}
                      </span>

                      <span className="ag-work-preview-no">
                        {number(i)}
                      </span>

                      <div className="ag-work-preview-caption">
                        <div>
                          <strong>{project.name}</strong>
                          <small>{project.stack}</small>
                        </div>
                        <span>↗</span>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>, document.body)}
    </section>
  )
}
