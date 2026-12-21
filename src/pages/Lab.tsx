import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'
import { Layout } from '@/components/Layout'
import { Section } from '@/components/Section'
import { PublicationCard } from '@/components/PublicationCard'
import { renderInline } from '@/lib/inline'
import { filterLabPublications, labPublications } from '@/lib/lab'
import { lab, labMembers } from '@/data/lab'
import { profile } from '@/data/profile'
import { publications } from '@/data/publications'
import { RESEARCH_FOUNDATIONS, type ResearchFoundation } from '@/data/research'
import type { LabMember } from '@/types'

const initials = (name: string) => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)
const plural = (count: number) => `${count} paper${count === 1 ? '' : 's'}`

// Placeholder tints, one per person so neighbours differ until photos arrive.
const TINTS = [
  { bg: '#F3E9E9', fg: '#7E5252' },
  { bg: '#E7EDF4', fg: '#4A6380' },
  { bg: '#E6F0EB', fg: '#4A6E5D' },
  { bg: '#EFEDF4', fg: '#5E5677' },
] as const
const tintFor = (id: string) => TINTS[[...id].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % TINTS.length]

function Portrait({ member, size, text = 'text-2xl' }: { member: LabMember; size: string; text?: string }) {
  if (member.avatar) {
    return <img src={member.avatar} alt="" loading="lazy" className={`${size} shrink-0 rounded-full object-cover object-[center_15%]`} />
  }
  const tint = tintFor(member.id)
  return (
    <span aria-hidden="true" className={`${size} ${text} flex shrink-0 items-center justify-center rounded-full font-semibold tracking-wide`} style={{ backgroundColor: tint.bg, color: tint.fg }}>
      {initials(member.name)}
    </span>
  )
}

function PersonName({ member }: { member: LabMember }) {
  if (!member.url) return <>{member.name}</>
  return (
    <a href={member.url} target="_blank" rel="noopener noreferrer" className="!text-brand-heading underline decoration-brand-border decoration-1 underline-offset-4 transition-colors hover:!text-brand-link hover:decoration-brand-link">
      {member.name}<span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}

export function Lab() {
  const [foundation, setFoundation] = useState<ResearchFoundation | null>(null)
  const papers = useMemo(() => labPublications(publications), [])
  const visible = filterLabPublications(papers, labMembers, foundation && { kind: 'foundation', id: foundation })
  const memberNames = useMemo(() => labMembers.map((member) => member.name), [])
  const foundationLabel = RESEARCH_FOUNDATIONS.find((item) => item.id === foundation)?.label

  useEffect(() => {
    window.scrollTo({ top: 0 })
    const previous = document.title
    document.title = `${lab.name} · ${profile.name}`
    return () => { document.title = previous }
  }, [])

  return (
    <Layout sidebar={false}>
      <section id="lab" tabIndex={-1} className="grid gap-12 pb-12 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:gap-16">
        <div>
          <h1 className="text-5xl font-semibold tracking-tight text-brand-heading sm:text-6xl">{lab.name}</h1>
          <p className="mt-3 text-lg text-brand-heading">{lab.fullName}</p>
          <p className="mt-1 text-sm text-brand-muted">{lab.affiliation}</p>
          <div className="mt-8 space-y-4 text-[17px] leading-relaxed">
            {lab.intro.map((paragraph, i) => <p key={i}>{renderInline(paragraph)}</p>)}
          </div>
        </div>
        <div className="border-t border-brand-border pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-2">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-brand-subtle">Research Directions</h2>
          <ul className="mt-5 space-y-6">
            {RESEARCH_FOUNDATIONS.map((item) => (
              <li key={item.id}>
                <span className="flex items-center gap-2.5 text-base font-semibold text-brand-heading">
                  <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.label}
                </span>
                <span className="mt-1.5 block text-sm leading-relaxed text-brand-muted">{item.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section id="lab-members" title="People">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
          <li className="flex flex-col items-center text-center">
            <img src={profile.avatar} alt="" className="h-28 w-28 shrink-0 rounded-full object-cover object-[center_15%]" />
            <h3 className="mt-4 font-semibold leading-snug text-brand-heading">
              <Link to="/" className="!text-brand-heading underline decoration-brand-border decoration-1 underline-offset-4 transition-colors hover:!text-brand-link hover:decoration-brand-link">{profile.name}</Link>
            </h3>
            <p className="mt-0.5 text-sm text-brand-muted">Principal Investigator</p>
          </li>
          {labMembers.map((member) => (
            <li key={member.id} className="flex flex-col items-center text-center">
              <Portrait member={member} size="h-28 w-28" />
              <h3 className="mt-4 font-semibold leading-snug text-brand-heading">
                <PersonName member={member} />
                {member.url && <FaArrowUpRightFromSquare aria-hidden className="ml-1.5 inline h-2.5 w-2.5 align-baseline text-brand-subtle" />}
              </h3>
              <p className="mt-0.5 text-sm text-brand-muted">{member.role}</p>
              {(member.program || member.institution) && (
                <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                  {[member.program, member.institution].filter(Boolean).join(', ')}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab-publications" title="Publications">
        <div className="mb-6 space-y-3">
          <div role="group" aria-labelledby="lab-direction-label" className="flex flex-wrap items-center gap-2">
            <span id="lab-direction-label" className="mr-1 text-xs font-semibold uppercase tracking-wide text-brand-subtle">
              Research direction
            </span>
            {[{ id: null, label: 'All' }, ...RESEARCH_FOUNDATIONS].map((item) => {
              const active = foundation === item.id
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setFoundation(item.id)}
                  aria-pressed={active}
                  className={`pill ${active ? 'pill-active' : 'pill-inactive'}`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
          <p className="text-sm text-brand-muted">
            <span aria-live="polite">{foundationLabel ? `${plural(visible.length)} in ${foundationLabel}` : plural(visible.length)}</span>
            {' · '}<span className="publication-lab-member">Underlined</span> names are junior researchers whom I advised. * indicates equal contributions, † indicates senior author.
          </p>
        </div>
        {visible.map((paper) => <PublicationCard key={paper.id} pub={paper} highlightNames={memberNames} />)}
      </Section>
    </Layout>
  )
}
