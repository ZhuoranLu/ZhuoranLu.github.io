import { useEffect, useMemo, useState } from 'react'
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

// The PI leads the member grid; the sidebar keeps the contact details.
const director: LabMember = {
  id: 'director',
  name: profile.name,
  role: 'Principal Investigator',
  program: profile.title,
  avatar: profile.avatar,
  status: 'member',
}

function Avatar({ member }: { member: LabMember }) {
  const ring = 'h-20 w-20 shrink-0 rounded-full ring-1 ring-brand-border'
  return member.avatar
    ? <img src={member.avatar} alt="" loading="lazy" className={`${ring} object-cover object-[center_15%]`} />
    : (
      <span aria-hidden="true" className={`${ring} flex items-center justify-center bg-brand-surface text-xl font-semibold text-brand-link`}>
        {initials(member.name)}
      </span>
    )
}

function MemberCard({ member }: { member: LabMember }) {
  return (
    <li className="flex flex-col items-center rounded-xl border border-brand-border bg-white px-4 pb-5 pt-5 text-center">
      <Avatar member={member} />
      <h3 className="mt-3 font-semibold leading-snug text-brand-heading">
        {member.url
          ? (
            <a href={member.url} target="_blank" rel="noopener noreferrer" className="!text-brand-heading underline decoration-brand-border underline-offset-4 hover:!text-brand-link hover:decoration-brand-link">
              {member.name}<span className="sr-only"> (opens in a new tab)</span>
            </a>
          )
          : member.name}
      </h3>
      <p className="mt-1 text-xs font-medium text-brand-link">{member.role}</p>
      {(member.program || member.institution) && (
        <p className="mt-1.5 text-xs leading-relaxed text-brand-muted">
          {[member.program, member.institution].filter(Boolean).join(', ')}
        </p>
      )}
    </li>
  )
}

function MemberList({ members }: { members: readonly LabMember[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {members.map((member) => <MemberCard key={member.id} member={member} />)}
    </ul>
  )
}

export function Lab() {
  const [foundation, setFoundation] = useState<ResearchFoundation | null>(null)
  const papers = useMemo(() => labPublications(publications), [])
  const visible = filterLabPublications(papers, labMembers, foundation && { kind: 'foundation', id: foundation })
  const current = [director, ...labMembers.filter((member) => member.status === 'member')]
  const alumni = labMembers.filter((member) => member.status === 'alumni')
  const memberNames = useMemo(() => labMembers.map((member) => member.name), [])
  const foundationLabel = RESEARCH_FOUNDATIONS.find((item) => item.id === foundation)?.label

  useEffect(() => {
    window.scrollTo({ top: 0 })
    const previous = document.title
    document.title = `${lab.name} · ${profile.name}`
    return () => { document.title = previous }
  }, [])

  return (
    <Layout sidebarNameAs="p">
      <Section id="lab" title={lab.name} subtitle={lab.fullName} level={1}>
        <div className="max-w-[36rem] space-y-4 leading-relaxed">
          {lab.intro.map((paragraph, i) => <p key={i}>{renderInline(paragraph)}</p>)}
        </div>
        <h2 className="mt-8 text-lg font-semibold text-brand-heading">Research Directions</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {RESEARCH_FOUNDATIONS.map((item) => (
            <li key={item.id} className="rounded-xl border border-brand-border p-4">
              <span className="flex items-center gap-2 font-semibold text-brand-heading">
                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                {item.label}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-brand-muted">{item.description}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab-members" title="Lab Members">
        <MemberList members={current} />
      </Section>

      {alumni.length > 0 && (
        <Section id="lab-alumni" title="Alumni">
          <MemberList members={alumni} />
        </Section>
      )}

      <Section id="lab-publications" title="Lab Publications">
        <div className="mb-5 space-y-3">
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
