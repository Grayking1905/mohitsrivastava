import { useState } from 'react'
import { ArrowLeft, ArrowRight, AudioLines, BarChart3, ClipboardList, FlaskConical, LayoutGrid, ListTodo, Search, Users } from 'lucide-react'
import type { Cue } from './characterTypes'
import { graceIntro, graceStops } from './graceCues'
import './grace.css'

const stopIcons = [LayoutGrid, ListTodo, ClipboardList, Search, BarChart3, FlaskConical, Users]
const columns = ['To do', 'In progress', 'Done'] as const
type Status = typeof columns[number]

const sampleIssues = [
  { id: 'GR-18', title: 'Validate the intake form', project: 'Platform', type: 'Story', status: 'To do', attention: 'Due today', sprint: true },
  { id: 'GR-21', title: 'Resolve duplicate assignment', project: 'Platform', type: 'Bug', status: 'In progress', attention: 'Blocked', sprint: true },
  { id: 'GR-22', title: 'Revise onboarding checklist', project: 'Operations', type: 'Task', status: 'To do', attention: 'Overdue', sprint: false },
  { id: 'GR-16', title: 'Publish intake requirements', project: 'Operations', type: 'Story', status: 'Done', attention: 'Completed', sprint: true },
] as const
const standupLines = [
  'Done · Published intake requirements',
  'Focus · Validate the intake form',
  'Blocker · Resolve duplicate assignment',
]

function Issue({ issue }: { issue: typeof sampleIssues[number] }) {
  return <div className="grace-issue">
    <span className="grace-mono">{issue.id} · {issue.type}</span>
    <strong>{issue.title}</strong>
    <small>{issue.project}</small>
  </div>
}

function Planning() {
  const [mode, setMode] = useState<'board' | 'backlog'>('board')
  const [statuses, setStatuses] = useState<Status[]>(sampleIssues.map(issue => issue.status))
  const [inSprint, setInSprint] = useState<boolean[]>(sampleIssues.map(issue => issue.sprint))
  const [swimlane, setSwimlane] = useState<'sprint' | 'all'>('sprint')
  const [message, setMessage] = useState('')
  const wip = statuses.filter((status, index) => status === 'In progress' && (swimlane === 'all' || inSprint[index])).length

  function move(index: number) {
    const next = columns[columns.indexOf(statuses[index]) + 1]
    if (!next) return
    if (next === 'In progress' && wip >= 1) {
      setMessage('The work in progress limit is 1. Finish the active issue first.')
      return
    }
    setStatuses(previous => previous.map((status, i) => i === index ? next : status))
    setMessage(sampleIssues[index].id + ' moved to ' + next + '.')
  }

  return <>
    <div className="grace-actions" role="group" aria-label="Planning view">
      <button type="button" aria-pressed={mode === 'board'} onClick={() => { setMode('board'); setMessage('') }}>Board</button>
      <button type="button" aria-pressed={mode === 'backlog'} onClick={() => { setMode('backlog'); setMessage('') }}>Backlog</button>
      {mode === 'board' && <label className="grace-select">Scope <select value={swimlane} onChange={event => { setSwimlane(event.target.value === 'all' ? 'all' : 'sprint'); setMessage('') }}><option value="sprint">Sprint 04</option><option value="all">All work</option></select></label>}
    </div>
    {mode === 'board' ? <div className="grace-board">
      {columns.map(status => <section className="grace-column" key={status}>
        <h4>{status}{status === 'In progress' && <small>{wip} / 1 WIP</small>}</h4>
        {sampleIssues.map((issue, index) => statuses[index] === status && (swimlane === 'all' || inSprint[index]) && <div className="grace-board-card" key={issue.id}>
          <Issue issue={issue}/>
          {status !== 'Done' && <button type="button" aria-label={status === 'To do' ? 'Start ' + issue.id : 'Complete ' + issue.id} onClick={() => move(index)}>{status === 'To do' ? 'Start' : 'Complete'} <ArrowRight size={13}/></button>}
        </div>)}
      </section>)}
    </div> : <div className="grace-list">
      <p>Epic · Improve request intake <small>{inSprint.filter(Boolean).length} issues in Sprint 04</small></p>
      {sampleIssues.map((issue, i) => <div className="grace-row" key={issue.id}><Issue issue={issue}/>
        <button type="button" aria-pressed={inSprint[i]} aria-label={'Include ' + issue.id + ' in Sprint 04'} onClick={() => setInSprint(previous => previous.map((value, index) => index === i ? !value : value))}>{inSprint[i] ? 'In sprint' : 'Add to sprint'}</button>
      </div>)}
    </div>}
    <p className="grace-feedback" role="status">{message || 'Try starting an issue, or use the backlog to change the sprint scope.'}</p>
  </>
}

function MyWork() {
  const [urgent, setUrgent] = useState(false)
  const [brief, setBrief] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')
  const items = urgent ? sampleIssues.filter(issue => issue.attention === 'Blocked' || issue.attention === 'Overdue') : sampleIssues

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(standupLines.join('\n'))
      setCopyStatus('Standup brief copied.')
    } catch {
      setCopyStatus('Select the lines above to copy the brief.')
    }
  }

  return <>
    <div className="grace-actions">
      <button type="button" aria-pressed={!urgent} onClick={() => setUrgent(false)}>All assignments</button>
      <button type="button" aria-pressed={urgent} onClick={() => setUrgent(true)}>Needs attention</button>
      <button type="button" aria-expanded={brief} onClick={() => setBrief(previous => !previous)}>{brief ? 'Hide standup brief' : 'Show standup brief'}</button>
    </div>
    <div className="grace-list">{items.map(issue => <div className="grace-row" key={issue.id}><Issue issue={issue}/><span className="grace-chip">{issue.attention}</span></div>)}</div>
    {brief && <div className="grace-note"><strong>Daily standup</strong>
      {standupLines.map(line => <span key={line}>{line}</span>)}
      <button type="button" onClick={copyBrief}>Copy brief</button>
      <span role="status">{copyStatus}</span>
    </div>}
  </>
}

function Docs() {
  const [version, setVersion] = useState(2)
  const [currentVersion, setCurrentVersion] = useState(2)
  const [review, setReview] = useState(false)
  const [feedback, setFeedback] = useState('')
  return <>
    <div className="grace-actions">
      <button type="button" aria-pressed={version === 2} onClick={() => { setVersion(2); setFeedback('') }}>Revision 2</button>
      <button type="button" aria-pressed={version === 1} onClick={() => { setVersion(1); setFeedback('') }}>Revision 1</button>
      <button type="button" aria-pressed={review} onClick={() => { setReview(value => !value); setFeedback('') }}>{review ? 'In review' : 'Mark for review'}</button>
    </div>
    <div className="grace-note">
      <span className="grace-mono">Business requirements · Revision {version}{version === currentVersion && ' · Current draft'}</span><strong>Reduce duplicate requests</strong>
      <span>{version === 2 ? 'Validate the form before submission and preserve an editable draft when validation fails.' : 'Capture incoming requests and show the owner in the workspace.'}</span>
      {version !== currentVersion && <button type="button" onClick={() => {
        setCurrentVersion(version)
        setFeedback('Revision ' + version + ' restored as the current draft in this preview.')
      }}>Restore this draft</button>}
      <div className="grace-attachment"><ClipboardList size={17}/><span>Linked delivery issue</span><Issue issue={sampleIssues[0]}/></div>
    </div>
    {feedback && <p className="grace-feedback" role="status">{feedback}</p>}
  </>
}

const filters = [
  { label: 'Platform work', expression: 'project = Platform', matches: sampleIssues.filter(issue => issue.project === 'Platform') },
  { label: 'Active work', expression: 'status = "In progress"', matches: sampleIssues.filter(issue => issue.status === 'In progress') },
  { label: 'Bug reports', expression: 'type = Bug', matches: sampleIssues.filter(issue => issue.type === 'Bug') },
]

function Queries() {
  const [selected, setSelected] = useState(0)
  const [saved, setSaved] = useState<number[]>([])
  const filter = filters[selected]
  return <>
    <div className="grace-actions" role="group" aria-label="Example queries">{filters.map((item, index) => <button type="button" key={item.label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{item.label}</button>)}</div>
    <div className="grace-query"><code>{filter.expression}</code><button type="button" aria-pressed={saved.includes(selected)} onClick={() => setSaved(previous => previous.includes(selected) ? previous.filter(i => i !== selected) : [...previous, selected])}>{saved.includes(selected) ? 'View saved' : 'Save view'}</button></div>
    <p className="grace-feedback" role="status">{filter.matches.length} matching {filter.matches.length === 1 ? 'issue' : 'issues'}{saved.length ? ' · Saved views: ' + saved.map(i => filters[i].label).join(', ') : ''}</p>
    <div className="grace-list">{filter.matches.map(issue => <Issue issue={issue} key={issue.id}/>)}</div>
  </>
}

const adoption = [
  { title: 'Boards', count: 9 },
  { title: 'Documents', count: 7 },
  { title: 'Saved views', count: 4 },
]
const access = [
  { title: 'Two-step verification enabled', count: 8 },
  { title: 'Two-step verification pending', count: 2 },
]

function Insights() {
  const [view, setView] = useState<'adoption' | 'access'>('adoption')
  return <>
    <div className="grace-actions" role="group" aria-label="Admin insight">
      <button type="button" aria-pressed={view === 'adoption'} onClick={() => setView('adoption')}>Feature adoption</button>
      <button type="button" aria-pressed={view === 'access'} onClick={() => setView('access')}>Access posture</button>
    </div>
    <div className="grace-note">
      <strong>{view === 'adoption' ? '30-day workspace activity' : 'Member verification status'}</strong>
      <span>Sample workspace · 10 members</span>
      {(view === 'adoption' ? adoption : access).map(metric => <div className="grace-metric" key={metric.title}><label>{metric.title} <span>{metric.count} / 10</span><meter min={0} max={10} value={metric.count}/></label></div>)}
    </div>
  </>
}

function Sandbox() {
  const [created, setCreated] = useState(false)
  const [changed, setChanged] = useState(false)
  function reset() {
    setCreated(false)
    setChanged(false)
  }
  return <>
    <div className="grace-actions">
      <button type="button" onClick={() => setCreated(true)} disabled={created}>Create sandbox</button>
      <button type="button" onClick={() => setChanged(true)} disabled={!created || changed}>Try a higher WIP limit</button>
      <button type="button" onClick={reset} disabled={!created}>Discard sandbox</button>
    </div>
    <div className="grace-split" aria-live="polite">
      <div className="grace-note"><span className="grace-mono">Production example</span><strong>WIP limit · 1</strong><small>Original workspace</small></div>
      <div className="grace-note"><span className="grace-mono">Sandbox example</span><strong>{created ? 'WIP limit · ' + (changed ? '3' : '1') : 'No sandbox yet'}</strong><small>{created ? 'Independent test copy' : 'Create a copy to test a change'}</small></div>
    </div>
  </>
}

const roles = {
  Owner: 'Control workspace ownership and administration.',
  Admin: 'Manage members and workspace settings.',
  Member: 'Collaborate in projects you can access.',
  Viewer: 'Read the work your role can access.',
}

function TeamUpdates() {
  const [role, setRole] = useState<keyof typeof roles>('Member')
  const [received, setReceived] = useState(false)
  return <>
    <div className="grace-actions">
      <label className="grace-select">Workspace role <select value={role} onChange={event => setRole(event.target.value as keyof typeof roles)}>{Object.keys(roles).map(name => <option key={name}>{name}</option>)}</select></label>
      <button type="button" onClick={() => setReceived(true)} disabled={received}>Simulate an assignment</button>
    </div>
    <div className="grace-split">
      <div className="grace-note"><span className="grace-mono">Access scope</span><strong>{role}</strong><span>{roles[role]}</span><small>Project privacy further limits access.</small></div>
      <div className="grace-note" role="status"><span className="grace-mono">Activity feed</span><strong>{received ? 'New assignment' : 'No new events'}</strong><span>{received ? 'GR-18 was assigned to the intake team. Open views refresh in the full application.' : 'Simulate an event to see a notification.'}</span></div>
    </div>
  </>
}

const panels = [Planning, MyWork, Docs, Queries, Insights, Sandbox, TeamUpdates]

type Props = {
  onCue: (cue: Cue) => void
  onListen: (cue: Cue) => void
}

export default function GraceTour({ onCue, onListen }: Props) {
  const [step, setStep] = useState(0)
  const selected = graceStops[step]

  function chooseStep(index: number) {
    setStep(index)
    onCue(graceStops[index])
  }

  return <div className="project-tour grace-tour">
    <div className="grace-tour-overview">
      <p>Follow a sample request from planning through delivery and administration.</p>
      <button type="button" onClick={() => onListen(graceIntro)}><AudioLines size={16}/> Hear the Grace introduction</button>
    </div>
    <div className="grace-tabs" role="group" aria-label="Grace walkthrough">{graceStops.map((stop, index) => {
      const Icon = stopIcons[index]
      return <button type="button" key={stop.id} aria-pressed={index === step} onClick={() => chooseStep(index)}><Icon size={16}/>{stop.title}</button>
    })}</div>
    <div className="tour-step grace-tour-step">
      <div><h3>{selected.title}</h3><p>{selected.line}</p></div>
      <button type="button" title="Play narration" aria-label={'Hear about ' + selected.title} onClick={() => onListen(selected)}><AudioLines size={17}/></button>
    </div>
    <div className="grace-preview" aria-label={selected.title + ' preview'}>
      <div className="grace-toolbar"><span><span className="grace-mark">g</span> Grace</span><span className="grace-mono">Sample workspace</span></div>
      {panels.map((Panel, index) => <div className="grace-panel" key={graceStops[index].id} hidden={step !== index}><Panel/></div>)}
    </div>
    <div className="tour-pagination">
      <button type="button" onClick={() => chooseStep(step - 1)} disabled={step === 0}><ArrowLeft size={16}/> Previous</button>
      <span>Step {step + 1} of {graceStops.length}</span>
      <button type="button" onClick={() => chooseStep(step + 1)} disabled={step === graceStops.length - 1}>Next <ArrowRight size={16}/></button>
    </div>
  </div>
}
