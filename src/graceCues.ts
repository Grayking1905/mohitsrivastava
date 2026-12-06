import type { Cue } from './characterTypes'

export const graceIntro: Cue = {
  pose: 'explain',
  line: "Grace is my independently built work management platform, separate from Jira. I designed it to connect planning, specifications, personal priorities, team insights, and safe experiments in one workspace.",
}

export const graceStops = [
  { id: 'board', title: 'Plan work', pose: 'explain', line: "Grace brings Scrum and Kanban into the same workspace. Move an issue through the board, see the work in progress limit, or switch to the backlog to plan a sprint." },
  { id: 'mywork', title: 'My Work', pose: 'think', line: "My Work brings assignments from different projects into one view. It surfaces overdue work and blockers, then turns your recent progress and current focus into a standup brief." },
  { id: 'docs', title: 'Link specs', pose: 'read', line: "In Grace, a requirements document can link directly to the issues that deliver it. The editor supports review states, revision history, restoration, and export." },
  { id: 'search', title: 'Query & views', pose: 'explore', line: "Grace Query Language lets you filter work across projects and reuse the result as a saved view. Grace parses the query into a structured expression before applying it." },
  { id: 'insights', title: 'Admin insights', pose: 'explain', line: "The admin dashboard shows feature adoption, workspace activity, and two-step verification status. It helps administrators see where to follow up." },
  { id: 'sandbox', title: 'Sandbox', pose: 'explore', line: "A Grace sandbox lets teams try workspace changes away from production. Make a change in the sandbox and compare it with the untouched production example." },
  { id: 'teams', title: 'Teams & live updates', pose: 'explain', line: "Grace scopes access by workspace and project, with distinct roles for owners, admins, members, and viewers. Socket I O keeps open views current and delivers collaboration notifications." },
] as const satisfies (Cue & { id: string; title: string })[]
