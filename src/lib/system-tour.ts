import type { ModuleSlug } from '~/lib/modules'

export type TourPhase =
  | 'START'
  | 'DATA'
  | 'MODEL'
  | 'PREDICT'
  | 'ASSESS'
  | 'LEARN'
  | 'DELIVER'
  | 'GOVERN'
  | 'OPS'

export type TourStop = {
  id: string
  phase: TourPhase
  title: string
  subtitle: string
  module: ModuleSlug
  icon: string
  accent: string
  ring: string
  visual: 'workspace' | 'ingest' | 'series' | 'spec' | 'forecast' | 'stress' | 'cases' | 'holdout' | 'ai' | 'review' | 'brief' | 'ops'
  bullets: string[]
  artifact: string
}

export const TOUR_STOPS: TourStop[] = [
  {
    id: 'start',
    phase: 'START',
    title: 'Enter the workspace',
    subtitle: 'Simulation vs public research',
    module: 'dashboard',
    icon: '◎',
    accent: '#24516a',
    ring: '#9ec5d8',
    visual: 'workspace',
    bullets: ['Pick demo (synthetic cases) or research (aggregate-only)', 'Role: Analyst builds · Reviewer approves'],
    artifact: 'Workspace boundary + role',
  },
  {
    id: 'ingest',
    phase: 'DATA',
    title: 'Ingest evidence',
    subtitle: 'Treasury · FRED · CSV',
    module: 'data-hub',
    icon: '▤',
    accent: '#16706d',
    ring: '#7ec4c0',
    visual: 'ingest',
    bullets: ['Each import gets snapshot ID + checksum', 'Server calls Treasury/FRED with keys in .env'],
    artifact: 'source[] snapshots',
  },
  {
    id: 'explorer',
    phase: 'DATA',
    title: 'Verify the series',
    subtitle: 'Active monthly receipts',
    module: 'explorer',
    icon: '⌕',
    accent: '#16706d',
    ring: '#7ec4c0',
    visual: 'series',
    bullets: ['Inspect months, provenance, trend', '≥12 months required before forecast'],
    artifact: 'obs[] time series',
  },
  {
    id: 'model',
    phase: 'MODEL',
    title: 'Version the model spec',
    subtitle: 'Features & exclusions',
    module: 'model',
    icon: '◇',
    accent: '#3d5a80',
    ring: '#a8b8d8',
    visual: 'spec',
    bullets: ['Bump version when assumptions change', 'Forecasts store model.version at run time'],
    artifact: 'model { version, notes }',
  },
  {
    id: 'predict',
    phase: 'PREDICT',
    title: 'Run deterministic forecast',
    subtitle: 'authoritative_forecast',
    module: 'predict',
    icon: '↗',
    accent: '#a96515',
    ring: '#f5c76a',
    visual: 'forecast',
    bullets: ['Seasonal naïve · moving average · last value', 'Illustrative ±1.96σ bands on chart'],
    artifact: 'runs[] with values[], low[], high[]',
  },
  {
    id: 'scenario',
    phase: 'PREDICT',
    title: 'Stress scenarios',
    subtitle: 'Shock + growth on latest run',
    module: 'scenario',
    icon: '◉',
    accent: '#a96515',
    ring: '#f5c76a',
    visual: 'stress',
    bullets: ['Hypothetical only — not enforcement', 'Linked to forecast run ID'],
    artifact: 'scenarios[] stressed_values',
  },
  {
    id: 'prioritize',
    phase: 'ASSESS',
    title: 'Rank synthetic cases',
    subtitle: 'Demo workspace only',
    module: 'prioritize',
    icon: '≡',
    accent: '#8b3a62',
    ring: '#e8a0bc',
    visual: 'cases',
    bullets: ['Fictional taxpayers — transparent scores', 'Hidden in research workspace'],
    artifact: 'cases[] net scores',
  },
  {
    id: 'validate',
    phase: 'LEARN',
    title: 'Holdout validation',
    subtitle: 'Measure → compare methods',
    module: 'validation',
    icon: '⟳',
    accent: '#6b21a8',
    ring: '#c9a0e8',
    visual: 'holdout',
    bullets: ['Last 12 months holdout when ≥24 obs', 'MAE / RMSE / sMAPE in evaluation.ts'],
    artifact: 'evaluations[] metrics',
  },
  {
    id: 'copilot',
    phase: 'DELIVER',
    title: 'Groq narrative layer',
    subtitle: 'Explains · never recalculates',
    module: 'copilot',
    icon: '✧',
    accent: '#206459',
    ring: '#7ec4b0',
    visual: 'ai',
    bullets: ['Same prediction CONTEXT on Predict/Scenario', 'Numbers must match authoritative_forecast'],
    artifact: 'narrative · chat[] advisory',
  },
  {
    id: 'governance',
    phase: 'GOVERN',
    title: 'Human decision gate',
    subtitle: 'Analyst → Reviewer',
    module: 'governance',
    icon: '✓',
    accent: '#4a5568',
    ring: '#b0b8c4',
    visual: 'review',
    bullets: ['Submit rationale tied to run/scenario', 'Reviewer approves or requests changes'],
    artifact: 'decisions[] + audit log',
  },
  {
    id: 'reports',
    phase: 'DELIVER',
    title: 'Publish brief',
    subtitle: 'Evidence-linked output',
    module: 'reports',
    icon: '▧',
    accent: '#206459',
    ring: '#7ec4b0',
    visual: 'brief',
    bullets: ['Only after approved decision', 'Links source IDs and method'],
    artifact: 'reports[] text brief',
  },
  {
    id: 'ops',
    phase: 'OPS',
    title: 'Persist & probe',
    subtitle: 'Integration test lab',
    module: 'live-test',
    icon: '⚡',
    accent: '#ae3c3c',
    ring: '#e8a0a0',
    visual: 'ops',
    bullets: ['Save/load workspace JSON on server', 'E2E checklist + API probes'],
    artifact: '.data/workspaces/',
  },
]

export type MacroPhase = {
  key: string
  label: string
  color: string
  demoOnly?: boolean
}

export const MACRO_PHASES: MacroPhase[] = [
  { key: 'DATA', label: 'Data foundation', color: '#16706d' },
  { key: 'MODEL', label: 'Model', color: '#3d5a80' },
  { key: 'PREDICT', label: 'Predict', color: '#a96515' },
  { key: 'ASSESS', label: 'Assess', color: '#8b3a62', demoOnly: true },
  { key: 'LEARN', label: 'Validate', color: '#6b21a8' },
  { key: 'DELIVER', label: 'Deliver', color: '#206459' },
  { key: 'GOVERN', label: 'Govern', color: '#4a5568' },
]

export function tourStopsForSpace(space: 'demo' | 'research') {
  if (space === 'research') {
    return TOUR_STOPS.filter((s) => s.id !== 'prioritize')
  }
  return TOUR_STOPS
}