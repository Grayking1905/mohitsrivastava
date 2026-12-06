import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Project } from './content'
import { ProjectArt } from './ProjectDeck'

gsap.registerPlugin(ScrollTrigger)

type Props = { projects: Project[]; reduced: boolean; onStory: (id: Project['id']) => void }

export default function Workbench({ projects, reduced, onStory }: Props) {
  const root = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const node = root.current
    if (!node || reduced) return
    const context = gsap.context(() => { gsap.from('.bench-card', { y: 46, opacity: 0, duration: .8, stagger: .14, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: node, start: 'top 88%', once: true } }) }, node)
    return () => context.revert()
  }, [reduced])
  return <ol className="bench" ref={root}>
    {projects.map((project, i) => <li className="bench-card" data-project={project.id} key={project.id}>
      <span className="bench-index">0{i + 1}</span>
      <div className="bench-main">
        <div className="bench-title"><h3>{project.name}</h3><span className="bench-kind">{project.kicker}</span><span className="bench-status"><i className="live-dot"/>LIVE</span></div>
        <p>{project.blurb}</p>
        <ul className="bench-tags">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="bench-actions">
          <a className="line-link" href={`#${project.section}`}>Jump to the preview <ArrowDown size={16}/></a>
          <button className="line-link" onClick={() => onStory(project.id)}>Read the story <ArrowRight size={16}/></button>
          <a className="line-link" href={project.live} target="_blank" rel="noreferrer">Launch {project.name} <ArrowUpRight size={16}/></a>
        </div>
      </div>
      <ProjectArt kind={project.id} compact/>
    </li>)}
    <li className="bench-card future">
      <span className="bench-index">0{projects.length + 1}</span>
      <div className="bench-main">
        <div className="bench-title"><h3>The next experiment<span className="caret" aria-hidden="true"/></h3><span className="bench-kind">SPACE RESERVED</span></div>
        <p>Something half-sketched, a little odd, and worth building. The slot stays open until it earns a name.</p>
        <a className="line-link" href="#contact">Pitch me an idea <ArrowRight size={16}/></a>
      </div>
      <span className="bench-plus" aria-hidden="true">+</span>
    </li>
  </ol>
}
