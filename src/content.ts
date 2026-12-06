// Edit this file to update personal information and add future projects.
export const profile = {
  name: 'Mohit Srivastava',
  role: 'Software engineer',
  email: 'shrivastavamohit221@gmail.com',
  github: 'https://github.com/Grayking1905',
  linkedin: 'https://www.linkedin.com/in/mohit-srivastava-1a4667295/',
}

export type FeatureIcon = 'braces' | 'orbit' | 'gamepad' | 'flask' | 'book' | 'bot' | 'kanban' | 'inbox' | 'file' | 'search' | 'chart' | 'box'

export type Project = {
  id: 'qubitlab' | 'grace'
  name: string
  section: string
  kicker: string
  blurb: string
  repository: string
  live: string
  description: string
  tags: string[]
  meta: [string, string][]
  stats: { value: number; suffix?: string; label: string }[]
  features: { icon: FeatureIcon; title: string; text: string }[]
  layers: { name: string; role: string; items: string[] }[]
  stack: string[]
  story: {
    title: string
    accent: string
    columns: { title: string; text: string }[]
    path: { title: string; text: string }[]
  }
}

export const projects: Project[] = [{
  id: 'qubitlab', name: 'QubitLab', section: 'work', kicker: 'QUANTUM LEARNING',
  blurb: 'Build a circuit, watch the qubit move, and ask an AI tutor why.',
  repository: 'https://github.com/Grayking1905/qubit-lab',
  live: 'https://qubit-lab-gules.vercel.app',
  description: 'Quantum computing, made tangible. A hands-on learning platform where you build circuits, explore quantum states in 3D, and learn alongside an AI tutor.',
  tags: ['Next.js', 'TypeScript', 'Three.js', 'FastAPI', 'Qiskit'],
  meta: [['STATUS', 'Live'], ['TYPE', 'Learning platform'], ['FRONT END', 'Next.js 16 · React 19'], ['BACK END', 'FastAPI · Qiskit Aer']],
  stats: [
    { value: 10, suffix: '+', label: 'game levels' },
    { value: 10, suffix: '+', label: 'algorithm labs' },
    { value: 3, label: 'code dialects' },
    { value: 60, label: 'fps simulator' },
  ],
  features: [
    { icon: 'braces', title: 'Circuit Studio', text: 'Drag H, X, Y, Z, CNOT, Toffoli and measurement gates onto a multi-qubit wire grid and reorder them across time steps.' },
    { icon: 'orbit', title: '3D Bloch spheres', text: 'Inspect each qubit on a WebGL sphere with state-vector trails, latitude rings and rotation arcs that follow the circuit.' },
    { icon: 'gamepad', title: 'Games Arena', text: 'More than ten progressive levels where you steer a state vector onto a target, earning XP, badges and daily challenges.' },
    { icon: 'flask', title: 'Algorithm lab', text: 'Bell states, teleportation, Grover, QFT and BB84, each with a step scrubber that shows the math at every gate boundary.' },
    { icon: 'book', title: 'Interactive curriculum', text: 'Lessons from fundamentals to entanglement and hardware, with live circuit playgrounds and quizzes inside each step.' },
    { icon: 'bot', title: 'Qubit AI copilot', text: 'A tutor that reads your active circuit and can add gates for you, like building a Bell state on request.' },
  ],
  layers: [
    { name: 'Interface', role: 'What you touch', items: ['Next.js 16', 'React 19', 'Three.js', 'dnd-kit'] },
    { name: 'Simulation', role: 'What computes', items: ['In-browser statevector engine', 'FastAPI', 'Qiskit Aer'] },
    { name: 'Memory & AI', role: 'What remembers', items: ['PostgreSQL + Prisma', 'Groq-hosted LLM tutor'] },
  ],
  stack: ['Next.js', 'React', 'TypeScript', 'Three.js', 'FastAPI', 'Qiskit', 'PostgreSQL', 'Prisma', 'dnd-kit', 'Groq'],
  story: {
    title: 'Make the abstract',
    accent: 'click.',
    columns: [
      { title: 'The idea', text: 'Quantum states are hard to picture in equations alone. QubitLab gives learners a space to build circuits, inspect their effects, and ask questions as they go.' },
      { title: 'The experience', text: 'A visual circuit builder, 3D state exploration, and an AI learning companion connect experimentation with explanation.' },
      { title: 'The stack', text: 'A Next.js and TypeScript interface, Three.js for spatial visualization, and FastAPI with Qiskit for the quantum side.' },
    ],
    path: [
      { title: 'Start with the confusion', text: 'Most introductions begin with matrices. I wanted the first thing a learner sees to be a qubit they can push around.' },
      { title: 'Show one qubit first', text: 'A single qubit and three gates fit on a Bloch sphere. That small loop of apply, watch, read the odds is the demo above.' },
      { title: 'Keep feedback instant', text: 'A statevector simulator runs in the browser so every gate responds immediately. Qiskit Aer on the backend handles shots and measurement distributions.' },
      { title: 'Let the learner ask', text: 'The AI tutor sees the circuit you are working on, so questions get answers about your gates, not a generic lecture.' },
    ],
  },
}, {
  id: 'grace', name: 'Grace', section: 'grace', kicker: 'WORK MANAGEMENT',
  blurb: 'Boards, specs, queries and admin insight in one calm workspace.',
  repository: 'https://github.com/Grayking1905/grace',
  live: 'https://grace-ashy.vercel.app',
  description: 'An independent full-stack workspace for agile planning, requirements, personal priorities, team insights, and isolated experiments.',
  tags: ['React', 'TypeScript', 'Express', 'Socket.IO', 'MySQL', 'SQLite'],
  meta: [['STATUS', 'Live demo'], ['TYPE', 'Work management'], ['FRONT END', 'React 19 · TanStack Query'], ['BACK END', 'Express 5 · Socket.IO']],
  stats: [
    { value: 7, label: 'connected areas' },
    { value: 5, label: 'issue types' },
    { value: 4, label: 'access roles' },
    { value: 2, label: 'database engines' },
  ],
  features: [
    { icon: 'kanban', title: 'Boards with limits', text: 'Scrum and Kanban share one drag-and-drop board with fractional ranking, sprint planning and work-in-progress limits.' },
    { icon: 'inbox', title: 'My Work', text: 'Assignments from every project in one place, with overdue work and blockers surfaced and a standup brief ready to copy.' },
    { icon: 'file', title: 'Specs that link to delivery', text: 'A rich-text editor for requirement documents with review states, revision history, restore and export, linked to issues.' },
    { icon: 'search', title: 'Grace Query Language', text: 'Queries are tokenized into a syntax tree instead of spliced into SQL, then saved and shared as views or found with Ctrl+K.' },
    { icon: 'chart', title: 'Admin insights', text: 'Thirty-day feature adoption, idle members and two-step verification status, so admins know where to follow up.' },
    { icon: 'box', title: 'Safe sandboxes', text: 'Copy a workspace, test a change away from production, then discard the copy without touching real data.' },
  ],
  layers: [
    { name: 'Client', role: 'What you see', items: ['React 19', 'TanStack Query', 'Tiptap', 'dnd-kit', 'Recharts'] },
    { name: 'Server', role: 'What decides', items: ['Express 5', 'Zod validation', 'Socket.IO', 'JWT + CSRF'] },
    { name: 'Data', role: 'What lasts', items: ['MySQL 8 in production', 'SQLite in development', 'Encrypted backups'] },
  ],
  stack: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Tiptap', 'Express', 'Zod', 'Socket.IO', 'MySQL', 'SQLite'],
  story: {
    title: 'Less juggling.',
    accent: 'More flow.',
    columns: [
      { title: 'The idea', text: 'Teams often keep planning in one tool, specifications in another, and personal priorities in someone’s head. Grace puts them in one workspace so the work and the reasoning stay together.' },
      { title: 'The experience', text: 'Plan a sprint, link a requirement to the issues that deliver it, check My Work for what needs attention, and try risky changes in a sandbox first.' },
      { title: 'The stack', text: 'A React and TypeScript client, an Express API with Socket.IO for live updates, and one query layer that runs on MySQL in production and SQLite in development.' },
    ],
    path: [
      { title: 'Start with the scatter', text: 'Boards, documents, filters and admin numbers usually live apart. I started by asking what would change if they shared a single model of the work.' },
      { title: 'Build independently', text: 'Grace is its own product, not a Jira add-on. That meant designing issue types, ranking, sprints, permissions and live updates from the ground up.' },
      { title: 'Protect the data', text: 'Every query is scoped by workspace and role. Sessions use HttpOnly cookies, writes need CSRF tokens, and GQL never builds raw SQL from user input.' },
      { title: 'Make it safe to explore', text: 'The demo workspace comes with sample projects, and sandboxes let a real team test configuration changes before they reach production.' },
    ],
  },
}]
