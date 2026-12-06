import { useEffect, useRef, type CSSProperties } from 'react'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import type { Project } from './content'
import { ProjectArt } from './ProjectDeck'

export default function StoryDialog({ project, index, onClose }: { project: Project; index: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    dialog.current?.showModal()
    const saved = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = saved; previous?.focus() }
  }, [])
  const { story } = project
  return <dialog ref={dialog} className="case-dialog" data-project={project.id} aria-labelledby="case-title" onCancel={onClose} onClick={event => { if (event.target === event.currentTarget) onClose() }}>
    <div className="case-body">
      <button className="case-close round-tool" aria-label="Close project story" onClick={onClose}><X/></button>
      <div className="case-top"><span className="section-label">PROJECT 0{index + 1} / {project.name.toUpperCase()}</span><ProjectArt kind={project.id} compact/></div>
      <h2 id="case-title">{story.title}<br/><em>{story.accent}</em></h2>
      <p className="case-lead">{project.description}</p>
      <div className="case-columns">{story.columns.map(column => <div key={column.title}><h3>{column.title}</h3><p>{column.text}</p></div>)}</div>
      <span className="case-kicker">HOW IT CAME TOGETHER</span>
      <ol className="case-path">{story.path.map((item, i) => <li key={item.title} style={{ '--i': i } as CSSProperties}><span>0{i + 1}</span><div><h4>{item.title}</h4><p>{item.text}</p></div></li>)}</ol>
      <div className="case-stack">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <div className="case-links"><a className="pill" href={project.live} target="_blank" rel="noreferrer">Open {project.name} <ArrowUpRight size={18}/></a><a className="line-link" href={project.repository} target="_blank" rel="noreferrer">Explore the source <ArrowRight size={18}/></a></div>
    </div>
  </dialog>
}
