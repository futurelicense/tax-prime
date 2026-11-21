import { Link } from '@tanstack/react-router'
import { useMemo, useState, type CSSProperties, type ReactNode } from 'react'
import type { WorkspaceId } from '~/lib/types'
import { MACRO_PHASES, tourStopsForSpace, type TourStop } from '~/lib/system-tour'

function MiniVisual({ kind, accent }: { kind: TourStop['visual']; accent: string }) {
  const stroke = accent
  const common = { stroke, strokeWidth: 2, fill: 'none' as const }
  switch (kind) {
    case 'workspace':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <rect x="8" y="12" width="44" height="48" rx="6" fill={`${accent}22`} stroke={stroke} />
          <rect x="68" y="12" width="44" height="48" rx="6" fill="white" stroke={stroke} strokeDasharray="4 3" />
          <text x="30" y="42" textAnchor="middle" fill={stroke} fontSize="10" fontWeight="700">
            DEMO
          </text>
          <text x="90" y="42" textAnchor="middle" fill={stroke} fontSize="8" fontWeight="600">
            RESEARCH
          </text>
        </svg>
      )
    case 'ingest':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <circle cx="28" cy="36" r="14" {...common} />
          <circle cx="60" cy="36" r="14" {...common} />
          <circle cx="92" cy="36" r="14" {...common} />
          <path d="M42 36 H48 M72 36 H78" stroke={stroke} strokeWidth="2" />
          <text x="28" y="40" textAnchor="middle" fill={stroke} fontSize="8">
            T
          </text>
          <text x="60" y="40" textAnchor="middle" fill={stroke} fontSize="8">
            F
          </text>
          <text x="92" y="40" textAnchor="middle" fill={stroke} fontSize="7">
            CSV
          </text>
        </svg>
      )
    case 'series':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <polyline
            points="12,52 28,44 44,48 60,28 76,32 92,18 108,22"
            fill="none"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="12" y1="58" x2="108" y2="58" stroke="#94a3b8" strokeWidth="1" />
        </svg>
      )
    case 'spec':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          {[0, 1, 2].map((i) => (
            <rect key={i} x="20" y={14 + i * 18} width="80" height="12" rx="3" fill={`${accent}${i === 0 ? '44' : '18'}`} stroke={stroke} />
          ))}
          <text x="100" y="26" fill={stroke} fontSize="9" fontWeight="700">
            v+
          </text>
        </svg>
      )
    case 'forecast':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <polyline points="8,50 40,50" stroke={stroke} strokeWidth="2" fill="none" />
          <polyline points="40,50 40,38 108,18" stroke={stroke} strokeWidth="2.5" fill="none" />
          <path d="M40 38 Q70 48 108 28" stroke={stroke} strokeWidth="1" opacity="0.35" fill="none" />
          <path d="M40 48 Q70 22 108 8" stroke={stroke} strokeWidth="1" opacity="0.35" fill="none" />
          <line x1="40" y1="8" x2="40" y2="62" stroke="#94a3b8" strokeDasharray="3 2" />
        </svg>
      )
    case 'stress':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <polyline points="12,30 108,30" stroke={stroke} strokeWidth="2" opacity="0.4" fill="none" />
          <polyline points="12,48 108,56" stroke={stroke} strokeWidth="2.5" fill="none" />
          <text x="60" y="22" textAnchor="middle" fill={stroke} fontSize="8">
            baseline
          </text>
          <text x="60" y="68" textAnchor="middle" fill={stroke} fontSize="8" fontWeight="600">
            stressed
          </text>
        </svg>
      )
    case 'cases':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          {[48, 36, 24].map((h, i) => (
            <rect key={i} x={24 + i * 28} y={58 - h} width="20" height={h} rx="2" fill={`${accent}${['66', '44', '22'][i]}`} stroke={stroke} />
          ))}
        </svg>
      )
    case 'holdout':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <rect x="8" y="16" width="64" height="40" rx="4" fill={`${accent}22`} stroke={stroke} />
          <rect x="76" y="16" width="36" height="40" rx="4" fill="white" stroke={stroke} strokeDasharray="4 2" />
          <text x="40" y="40" textAnchor="middle" fill={stroke} fontSize="8">
            train
          </text>
          <text x="94" y="40" textAnchor="middle" fill={stroke} fontSize="8">
            test
          </text>
        </svg>
      )
    case 'ai':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <rect x="16" y="20" width="56" height="32" rx="6" fill={`${accent}33`} stroke={stroke} />
          <text x="44" y="40" textAnchor="middle" fill={stroke} fontSize="8" fontWeight="600">
            forecast #
          </text>
          <path d="M72 36 H86" stroke={stroke} strokeWidth="2" />
          <polygon points="86,32 92,36 86,40" fill={stroke} />
          <rect x="94" y="22" width="22" height="28" rx="11" fill="white" stroke={stroke} strokeDasharray="3 2" />
        </svg>
      )
    case 'review':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <circle cx="36" cy="36" r="18" fill={`${accent}22`} stroke={stroke} />
          <circle cx="84" cy="36" r="18" fill="white" stroke={stroke} />
          <path d="M54 36 H66" stroke={stroke} strokeWidth="2" />
          <text x="36" y="40" textAnchor="middle" fill={stroke} fontSize="8">
            A
          </text>
          <text x="84" y="40" textAnchor="middle" fill={stroke} fontSize="8">
            R
          </text>
        </svg>
      )
    case 'brief':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <rect x="32" y="10" width="56" height="52" rx="4" fill="white" stroke={stroke} />
          {[22, 32, 42, 52].map((y) => (
            <line key={y} x1="42" y1={y} x2="78" y2={y} stroke={`${accent}88`} strokeWidth="2" />
          ))}
        </svg>
      )
    case 'ops':
      return (
        <svg viewBox="0 0 120 72" className="w-full h-full" aria-hidden>
          <ellipse cx="60" cy="36" rx="48" ry="22" fill={`${accent}18`} stroke={stroke} />
          <text x="60" y="40" textAnchor="middle" fill={stroke} fontSize="9" fontWeight="700">
            API ✓
          </text>
        </svg>
      )
    default:
      return null
  }
}

function PipelineDiagram({
  space,
  stops,
  activeId,
  onSelect,
}: {
  space: WorkspaceId
  stops: TourStop[]
  activeId: string
  onSelect: (id: string) => void
}) {
  const phases = MACRO_PHASES.filter((p) => !(p.demoOnly && space === 'research'))
  return (
    <TourBox className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0a1a28] via-[#122d43] to-[#0f2436] p-5 sm:p-8 shadow-xl shadow-[#122d43]/20">
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="tp-flow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#62d4c7" />
            <stop offset="100%" stopColor="#087f80" />
          </linearGradient>
        </defs>
        <path
          d="M 40 80 Q 200 40 400 80 T 760 80"
          fill="none"
          stroke="url(#tp-flow)"
          strokeWidth="3"
          strokeDasharray="8 6"
        />
      </svg>
      <p className="relative z-10 text-[#62d4c7] text-[10px] font-bold tracking-[0.35em] uppercase mb-4">
        End-to-end intelligence pipeline
      </p>
      <div className="relative z-10 flex flex-wrap justify-center gap-2 sm:gap-3 mb-6">
        {phases.map((p, i) => (
          <div key={p.key} className="flex items-center gap-2">
            <span
              className="px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide text-white shadow-sm"
              style={{ backgroundColor: p.color }}
            >
              {p.label}
            </span>
            {i < phases.length - 1 ? <span className="text-[#62d4c7] text-lg hidden sm:inline">→</span> : null}
          </div>
        ))}
      </div>
      <TourBox className="relative z-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2">
        {stops.map((s) => {
          const on = s.id === activeId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelect(s.id)}
              className={`w-full rounded-xl border-2 p-3 text-left transition-all duration-200 ${
                on
                  ? 'border-[#62d4c7] bg-white/15 shadow-lg shadow-[#62d4c7]/25 scale-[1.02]'
                  : 'border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30'
              }`}
            >
              <span className="text-lg" aria-hidden>
                {s.icon}
              </span>
              <p className="text-white text-xs font-semibold mt-1 leading-tight">{s.title}</p>
              <p className="text-[#8eb4c9] text-[10px] mt-0.5 line-clamp-2">{s.subtitle}</p>
            </button>
          )
        })}
      </TourBox>
    </TourBox>
  )
}

type DivProps = { children: ReactNode; className?: string; style?: CSSProperties }
function TourBox({ children, className, style }: DivProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  )
}

function LayerStack() {
  const layers = [
    { h: 'Modules & charts', sub: 'Predict · Scenario · Governance · Reports', color: '#e8f4f2', border: '#087f80' },
    { h: 'Workspace state', sub: 'localStorage + optional server snapshot', color: '#eaf1f7', border: '#3d5a80' },
    { h: 'Deterministic engines', sub: 'forecast.ts · evaluation.ts · optimization', color: '#fff2dc', border: '#a96515' },
    {
      h: 'Groq advisory',
      sub: 'Narrative only — authoritative_forecast in CONTEXT',
      color: '#f3e8ff',
      border: '#6b21a8',
      dashed: true,
    },
    { h: 'External data', sub: 'Treasury RCM · FRED · CSV import', color: '#e8f2f2', border: '#16706d' },
  ]
  return (
    <div className="space-y-2">
      {layers.map((l, i) => (
        <TourBox
          key={l.h}
          className={`rounded-xl border-l-4 px-4 py-3 flex items-center gap-4 ${l.dashed ? 'border-dashed' : ''}`}
          style={{ backgroundColor: l.color, borderLeftColor: l.border }}
        >
          <span className="text-[#64778a] font-mono text-xs w-5">{5 - i}</span>
          <div>
            <p className="font-semibold text-[#122d43] text-sm">{l.h}</p>
            <p className="text-xs text-[#53677a]">{l.sub}</p>
          </div>
        </TourBox>
      ))}
      <p className="text-[11px] text-[#64778a] pt-2">
        Numbers flow upward from engines; Groq never writes back into <code className="text-[10px]">runs[]</code>.
      </p>
    </div>
  )
}

function DataLineageStrip() {
  const nodes = ['Source API', 'Snapshot ID', 'obs[]', 'Forecast run', 'Scenario', 'Decision', 'Report']
  return (
    <div className="flex flex-wrap items-center gap-1 sm:gap-2 justify-center py-4 px-2 rounded-xl bg-[#f0f4f8] border border-[#e0e6ed]">
      {nodes.map((n, i) => (
        <span key={n} className="contents">
          <span className="px-2 py-1.5 rounded-lg bg-white border border-[#d5dfe8] text-[11px] font-medium text-[#122d43] shadow-sm">
            {n}
          </span>
          {i < nodes.length - 1 ? <span className="text-[#087f80] font-bold">→</span> : null}
        </span>
      ))}
    </div>
  )
}

function LoopDiagram() {
  return (
    <svg viewBox="0 0 400 140" className="w-full max-w-lg mx-auto" role="img" aria-label="Continuous learning loop">
      <defs>
        <marker id="loop-arr" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="#087f80" />
        </marker>
      </defs>
      <rect x="20" y="50" width="90" height="40" rx="8" fill="#e8f2f2" stroke="#16706d" strokeWidth="2" />
      <text x="65" y="75" textAnchor="middle" fill="#16706d" fontSize="11" fontWeight="600">
        MEASURE
      </text>
      <rect x="155" y="50" width="90" height="40" rx="8" fill="#f3e8ff" stroke="#6b21a8" strokeWidth="2" />
      <text x="200" y="75" textAnchor="middle" fill="#6b21a8" fontSize="11" fontWeight="600">
        VALIDATE
      </text>
      <rect x="290" y="50" width="90" height="40" rx="8" fill="#f0f4ff" stroke="#3d5a80" strokeWidth="2" />
      <text x="335" y="75" textAnchor="middle" fill="#3d5a80" fontSize="11" fontWeight="600">
        REFINE
      </text>
      <path
        d="M 110 70 C 130 20, 270 20, 290 70"
        fill="none"
        stroke="#087f80"
        strokeWidth="2"
        markerEnd="url(#loop-arr)"
        opacity="0.5"
      />
      <text x="200" y="28" textAnchor="middle" fill="#64778a" fontSize="10">
        model version bump · new forecast run
      </text>
    </svg>
  )
}

export function SystemTourGuide({ space }: { space: WorkspaceId }) {
  const stops = useMemo(() => tourStopsForSpace(space), [space])
  const [activeId, setActiveId] = useState(stops[0]?.id ?? 'start')
  const [tourIndex, setTourIndex] = useState(0)

  const active = stops.find((s) => s.id === activeId) ?? stops[0]
  const guided = stops[tourIndex] ?? stops[0]

  const goTour = (dir: -1 | 1) => {
    const next = Math.max(0, Math.min(stops.length - 1, tourIndex + dir))
    setTourIndex(next)
    setActiveId(stops[next].id)
  }

  return (
    <div className="space-y-8 tp-tour">
      <header className="rounded-2xl border border-[#cbe4dc] bg-gradient-to-r from-[#e5f3ef] to-white p-6 sm:p-8">
        <p className="text-[#087f80] text-xs font-bold tracking-[0.3em] uppercase">Visual system tour</p>
        <h2 className="text-2xl sm:text-3xl font-semibold text-[#122d43] mt-2 tracking-tight">
          How TAX-PRIME works — from evidence to reviewed brief
        </h2>
        <p className="text-[#53677a] mt-3 max-w-2xl leading-relaxed">
          Click any stage in the pipeline, or use the guided walkthrough. Every box maps to a real module in the
          sidebar.{' '}
          {space === 'research'
            ? 'Assessment modules are omitted in public research mode.'
            : 'Simulation mode includes synthetic case assess modules.'}
        </p>
      </header>

      <PipelineDiagram space={space} stops={stops} activeId={activeId} onSelect={setActiveId} />

      <TourBox className="grid lg:grid-cols-2 gap-6">
        <article className="rounded-2xl border border-[#e0e6ed] bg-white overflow-hidden shadow-sm">
          <div
            className="h-36 sm:h-44 p-6 flex items-center justify-center"
            style={{ backgroundColor: `${active.accent}12` }}
          >
            <div className="w-48 h-20">
              <MiniVisual kind={active.visual} accent={active.accent} />
            </div>
          </div>
          <div className="p-6">
            <span
              className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded text-white"
              style={{ backgroundColor: active.accent }}
            >
              {active.phase}
            </span>
            <h3 className="text-xl font-semibold text-[#122d43] mt-2">{active.title}</h3>
            <p className="text-[#64778a] text-sm">{active.subtitle}</p>
            <ul className="mt-4 space-y-1.5 text-sm text-[#53677a] list-disc pl-4">
              {active.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-mono text-[#087f80] bg-[#e8f4f2] rounded-lg px-3 py-2">
              Stores: {active.artifact}
            </p>
            <Link
              to="/$space/$module"
              params={{ space, module: active.module }}
              className="inline-flex mt-4 items-center gap-1 text-[#087f80] font-semibold text-sm hover:underline"
            >
              Open {active.module} module →
            </Link>
          </div>
        </article>

        <div className="space-y-6">
          <section className="rounded-2xl border border-[#e0e6ed] bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-[#122d43]">Guided walkthrough</h3>
            <p className="text-xs text-[#64778a] mt-1">
              Step {tourIndex + 1} of {stops.length}
            </p>
            <div className="flex gap-1 mt-3 flex-wrap">
              {stops.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Step ${i + 1}: ${s.title}`}
                  onClick={() => {
                    setTourIndex(i)
                    setActiveId(s.id)
                  }}
                  className={`h-2 rounded-full transition-all ${
                    i === tourIndex ? 'w-8 bg-[#087f80]' : 'w-2 bg-[#d5dfe8] hover:bg-[#94a3b8]'
                  }`}
                />
              ))}
            </div>
            <TourBox
              className="mt-4 rounded-xl border-2 p-4 flex gap-4 items-center"
              style={{ borderColor: guided.ring, backgroundColor: `${guided.accent}0a` }}
            >
              <span className="text-3xl">{guided.icon}</span>
              <div>
                <p className="font-semibold text-[#122d43]">{guided.title}</p>
                <p className="text-sm text-[#53677a]">{guided.bullets[0]}</p>
              </div>
            </TourBox>
            <div className="flex gap-2 mt-4">
              <button
                type="button"
                disabled={tourIndex === 0}
                onClick={() => goTour(-1)}
                className="px-4 py-2 rounded-lg border border-[#d5dfe8] text-sm font-medium disabled:opacity-40 hover:bg-[#f5f7fa]"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={tourIndex === stops.length - 1}
                onClick={() => goTour(1)}
                className="px-4 py-2 rounded-lg bg-[#087f80] text-white text-sm font-medium disabled:opacity-40 hover:bg-[#0a9495]"
              >
                Next step
              </button>
            </div>
          </section>

          <section className="rounded-2xl border border-[#e0e6ed] bg-white p-6 shadow-sm">
            <h3 className="font-semibold text-[#122d43] mb-3">Provenance chain</h3>
            <DataLineageStrip />
          </section>
        </div>
      </TourBox>

      <div className="grid lg:grid-cols-2 gap-6">
        <section className="rounded-2xl border border-[#e0e6ed] bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-[#122d43] mb-4">Platform layers</h3>
          <LayerStack />
        </section>
        <section className="rounded-2xl border border-[#e0e6ed] bg-white p-6 shadow-sm flex flex-col">
          <h3 className="font-semibold text-[#122d43] mb-2">Continuous learning loop</h3>
          <p className="text-xs text-[#64778a] mb-4">Validation feeds the next model version and forecast run.</p>
          <LoopDiagram />
        </section>
      </div>

      <aside className="rounded-xl border border-[#24516a] bg-[#122d43] text-[#d5e5ee] px-5 py-4 text-sm leading-relaxed">
        <strong className="text-[#62d4c7]">Trust model:</strong> Deterministic code owns every dollar on charts. Groq
        explains with <code className="text-[#7ee8dc] text-xs">buildPredictionAlignedContext()</code>. Human reviewers
        gate publication. Not for operational tax enforcement.
      </aside>
    </div>
  )
}