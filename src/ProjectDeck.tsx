import { useEffect, useRef, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BarChart3, BookOpen, Bot, Box, Braces, FileText, FlaskConical, Gamepad2, Inbox, Orbit, Search, SquareKanban } from 'lucide-react'
import type { FeatureIcon, Project } from './content'
import './projects.css'

gsap.registerPlugin(ScrollTrigger)
const icons: Record<FeatureIcon, typeof Box> = { braces: Braces, orbit: Orbit, gamepad: Gamepad2, flask: FlaskConical, book: BookOpen, bot: Bot, kanban: SquareKanban, inbox: Inbox, file: FileText, search: Search, chart: BarChart3, box: Box }

export function ProjectArt({ kind, compact = false }: { kind: Project['id']; compact?: boolean }) {
  return <div className={`project-art art-${kind}${compact ? ' compact' : ''}`} aria-hidden="true"><div className="art-inner">
    {kind === 'qubitlab' ? <>
      <i className="nucleus"/>
      {[0, 60, 120].map((angle, i) => <div className="ring" style={{ '--r': `${angle}deg`, '--n': i } as CSSProperties} key={angle}><svg viewBox="0 0 120 120"><ellipse cx="60" cy="60" rx="54" ry="20"/></svg><i className="electron"/></div>)}
    </> : <>
      {[0, 1, 2].map(i => <span className="col" key={i}/>)}
      <i className="chip a"/><i className="chip b"/><i className="chip hop"/>
      <b className="wip">WIP 1 / 1</b>
    </>}
  </div></div>
}

type HeadingProps = { id?: string; eyebrow: string; project: Project; reduced: boolean; children: ReactNode }

export function ProjectHeading({ id, eyebrow, project, reduced, children }: HeadingProps) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node || reduced) return
    const context = gsap.context(() => {
      const scrollTrigger = { trigger: node, start: 'top 90%', once: true }
      gsap.from('.char', { yPercent: 115, rotate: 7, opacity: 0, duration: .9, stagger: .05, ease: 'power3.out', clearProps: 'all', scrollTrigger })
      gsap.from('.project-art', { scale: .55, opacity: 0, rotate: -14, duration: 1.1, ease: 'power3.out', clearProps: 'all', scrollTrigger })
    }, node)
    return () => context.revert()
  }, [reduced])
  return <div className="work-heading project-heading" ref={root}>
    <div><span className="small-label">{eyebrow}</span><h2 id={id} aria-label={project.name}><span className="chars" aria-hidden="true">{[...project.name].map((letter, i) => <span className="char" key={i}>{letter}</span>)}</span><span className="arrow" aria-hidden="true">↗</span></h2></div>
    <ProjectArt kind={project.id}/>
    <div className="heading-actions">{children}</div>
  </div>
}

export function ProjectMeta({ project }: { project: Project }) {
  return <dl className="project-meta" data-project={project.id}>{project.meta.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{key === 'STATUS' && <i className="live-dot"/>}{value}</dd></div>)}</dl>
}

function Stat({ value, suffix, label, reduced }: { value: number; suffix?: string; label: string; reduced: boolean }) {
  const number = useRef<HTMLElement>(null)
  useEffect(() => {
    const node = number.current
    if (!node) return
    node.textContent = String(value)
    if (reduced) return
    const counter = { n: 0 }
    node.textContent = '0'
    const tween = gsap.to(counter, { n: value, duration: 1.6, ease: 'power3.out', onUpdate: () => { node.textContent = String(Math.round(counter.n)) }, scrollTrigger: { trigger: node, start: 'top 94%', once: true } })
    return () => { tween.scrollTrigger?.kill(); tween.kill(); node.textContent = String(value) }
  }, [value, reduced])
  return <div className="stat"><span className="stat-number"><b ref={number}/>{suffix && <small>{suffix}</small>}</span><span className="stat-label">{label}</span></div>
}

export function ProjectStats({ project, reduced }: { project: Project; reduced: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node || reduced) return
    const context = gsap.context(() => { gsap.from('.stat', { y: 26, opacity: 0, duration: .7, stagger: .09, ease: 'power2.out', clearProps: 'all', scrollTrigger: { trigger: node, start: 'top 94%', once: true } }) }, node)
    return () => context.revert()
  }, [reduced])
  return <div className="project-stats" data-project={project.id} ref={root}>{project.stats.map(stat => <Stat key={stat.label} {...stat} reduced={reduced}/>)}</div>
}

function spotlight(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - box.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - box.top}px`)
}

export function ProjectDetails({ project, reduced }: { project: Project; reduced: boolean }) {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node || reduced) return
    const once = (selector: string, start: string) => ({ trigger: node.querySelector<HTMLElement>(selector), start, once: true })
    const context = gsap.context(() => {
      gsap.from('.feature-card', { y: 40, opacity: 0, duration: .7, stagger: .08, ease: 'power2.out', clearProps: 'all', scrollTrigger: once('.feature-grid', 'top 90%') })
      gsap.from('.layer', { x: -44, opacity: 0, duration: .8, stagger: .14, ease: 'power3.out', clearProps: 'all', scrollTrigger: once('.layers', 'top 90%') })
      gsap.from('.ticker', { opacity: 0, y: 20, duration: .8, clearProps: 'all', scrollTrigger: once('.ticker', 'top 98%') })
    }, node)
    return () => context.revert()
  }, [reduced])
  return <div className="deck" data-project={project.id} ref={root}>
    <h3 className="deck-label">WHAT’S INSIDE</h3>
    <div className="feature-grid">{project.features.map((feature, i) => {
      const Icon = icons[feature.icon]
      return <article className="feature-card" key={feature.title} onPointerMove={reduced ? undefined : spotlight}>
        <span className="feature-no">0{i + 1}</span>
        <span className="feature-icon"><Icon size={20}/></span>
        <h4>{feature.title}</h4>
        <p>{feature.text}</p>
      </article>
    })}</div>
    <h3 className="deck-label">HOW IT FITS TOGETHER</h3>
    <ol className="layers">{project.layers.map((layer, i) => <li className="layer" key={layer.name}>
      <div className="layer-head"><span>0{i + 1}</span><strong>{layer.name}</strong><small>{layer.role}</small></div>
      <ul>{layer.items.map(item => <li key={item}>{item}</li>)}</ul>
    </li>)}</ol>
    <div className="ticker" aria-hidden="true"><div className="ticker-track">{[0, 1].map(copy => <ul className="ticker-set" key={copy}>{project.stack.map(item => <li key={item}>{item}<span>✳</span></li>)}</ul>)}</div></div>
  </div>
}
