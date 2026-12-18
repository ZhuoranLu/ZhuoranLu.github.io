import { useEffect, useMemo, useState } from 'react'
import { Layout } from '@/components/Layout'
import { Section } from '@/components/Section'
import { PublicationCard } from '@/components/PublicationCard'
import { renderInline } from '@/lib/inline'
import { filterLabPublications, isAuthor, labPublications, type LabFilter } from '@/lib/lab'
import { lab, labMembers } from '@/data/lab'
import { profile } from '@/data/profile'
import { publications } from '@/data/publications'
import { RESEARCH_FOUNDATIONS, RESEARCH_PLACEMENTS } from '@/data/research'
import type { LabMember } from '@/types'

const initials = (name: string) => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)
const plural = (count: number) => `${count} paper${count === 1 ? '' : 's'}`
const sameFilter = (a: LabFilter | null, b: LabFilter) => a?.kind === b.kind && a.id === b.id

function MemberCard({ member, count, active, onSelect }: {
  member: LabMember
  count: number
  active: boolean
  onSelect: () => void
}) {
  return (
    <li className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${active ? 'border-brand-primary bg-brand-surface' : 'border-brand-border bg-white'}`}>
      <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-surface text-sm font-semibold text-brand-primary ring-1 ring-brand-border">
        {initials(member.name)}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-brand-heading">{member.name}</span>
        <span className="block text-xs leading-relaxed text-brand-muted">{member.program}, {member.institution}</span>
      </span>
      {count > 0 && (
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={active}
          aria-label={`Show ${plural(count)} with ${member.name}`}
          className={`pill shrink-0 !px-2.5 !py-1 text-xs ${active ? 'pill-active' : 'pill-inactive'}`}
        >
          {plural(count)}
        </button>
      )}
    </li>
  )
}

export function Lab() {
  const [filter, setFilter] = useState<LabFilter | null>(null)
  const papers = useMemo(() => labPublications(publications), [])
  const visible = filterLabPublications(papers, labMembers, filter)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    const previous = document.title
    document.title = `${lab.name} · ${profile.name}`
    return () => { document.title = previous }
  }, [])

  const toggle = (next: LabFilter) => setFilter((current) => (sameFilter(current, next) ? null : next))
  const filterLabel = filter?.kind === 'member'
    ? `with ${labMembers.find((member) => member.id === filter.id)?.name}`
    : filter ? `in ${RESEARCH_FOUNDATIONS.find((item) => item.id === filter.id)?.label}` : ''

  return (
    <Layout>
      <Section id="lab" title={lab.name}>
        <div className="space-y-4 leading-relaxed">
          {lab.intro.map((paragraph, i) => <p key={i}>{renderInline(paragraph)}</p>)}
        </div>
        <h3 className="mt-7 text-lg font-semibold text-brand-heading">Research Directions</h3>
        <ul className="mt-3 grid gap-3 sm:grid-cols-3">
          {RESEARCH_FOUNDATIONS.map((foundation) => {
            const count = papers.filter((paper) => RESEARCH_PLACEMENTS[paper.id]?.foundations.includes(foundation.id)).length
            const active = sameFilter(filter, { kind: 'foundation', id: foundation.id })
            return (
              <li key={foundation.id}>
                <button
                  type="button"
                  onClick={() => toggle({ kind: 'foundation', id: foundation.id })}
                  aria-pressed={active}
                  className={`h-full w-full rounded-xl border p-4 text-left transition-colors hover:bg-brand-surface ${active ? 'border-brand-primary bg-brand-surface' : 'border-brand-border bg-white'}`}
                >
                  <span className="flex items-center gap-2 font-semibold text-brand-heading">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: foundation.color }} />
                    {foundation.label}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-brand-muted">{foundation.description}</span>
                  <span className="mt-2 block text-xs font-medium text-brand-subtle">{plural(count)}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section id="lab-people" title="People">
        <h3 className="text-lg font-semibold text-brand-heading">Lead</h3>
        <div className="mt-3 flex items-center gap-4 rounded-xl border border-brand-border p-4">
          <img src={profile.avatar} alt="" className="h-16 w-16 shrink-0 rounded-full object-cover object-[center_15%] ring-1 ring-brand-border" />
          <div className="min-w-0">
            <p className="font-semibold text-brand-heading">{profile.name}</p>
            <p className="text-sm text-brand-muted">{profile.title}</p>
            <a href={`mailto:${profile.email}`} className="text-sm">{profile.email}</a>
          </div>
        </div>
        <h3 className="mt-7 text-lg font-semibold text-brand-heading">Students</h3>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {labMembers.map((member) => (
            <MemberCard
              key={member.id}
              member={member}
              count={papers.filter((paper) => isAuthor(paper, member)).length}
              active={sameFilter(filter, { kind: 'member', id: member.id })}
              onSelect={() => toggle({ kind: 'member', id: member.id })}
            />
          ))}
        </ul>
      </Section>

      <Section id="lab-publications" title="Lab Publications">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-brand-muted">
          <p aria-live="polite">
            {filter ? `${plural(visible.length)} ${filterLabel}` : `${plural(papers.length)} with ${profile.name} as senior author (†).`}
          </p>
          {filter && (
            <button type="button" onClick={() => setFilter(null)} className="publication-control ring-1 ring-brand-border">
              Show all
            </button>
          )}
        </div>
        {visible.map((paper) => <PublicationCard key={paper.id} pub={paper} />)}
      </Section>
    </Layout>
  )
}
