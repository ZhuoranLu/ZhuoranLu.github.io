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
import type { LabMember, Publication } from '@/types'

const initials = (name: string) => name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2)
const plural = (count: number) => `${count} paper${count === 1 ? '' : 's'}`
const sameFilter = (a: LabFilter | null, b: LabFilter) => a?.kind === b.kind && a.id === b.id

function Avatar({ member }: { member: LabMember }) {
  const ring = 'h-20 w-20 shrink-0 rounded-full ring-1 ring-brand-border'
  return member.avatar
    ? <img src={member.avatar} alt="" loading="lazy" className={`${ring} object-cover object-[center_20%]`} />
    : (
      <span aria-hidden="true" className={`${ring} flex items-center justify-center bg-brand-surface text-xl font-semibold text-brand-primary`}>
        {initials(member.name)}
      </span>
    )
}

function MemberCard({ member, count, active, onSelect }: {
  member: LabMember
  count: number
  active: boolean
  onSelect: () => void
}) {
  return (
    <li className={`flex flex-col items-center rounded-xl border px-4 pb-4 pt-5 text-center transition-colors ${active ? 'border-brand-primary bg-brand-surface' : 'border-brand-border bg-white'}`}>
      <Avatar member={member} />
      <h4 className="mt-3 font-semibold leading-snug">
        {member.url
          ? <a href={member.url} target="_blank" rel="noopener noreferrer" className="!text-brand-heading hover:!text-brand-primary">{member.name}</a>
          : member.name}
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-brand-muted">{member.program}</p>
      <p className="mb-3 text-xs leading-relaxed text-brand-muted">{member.institution}</p>
      {count > 0 && (
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={active}
          aria-label={`Show ${plural(count)} with ${member.name}`}
          className={`pill mt-auto !px-2.5 !py-1 text-xs ${active ? 'pill-active' : 'pill-inactive'}`}
        >
          {plural(count)}
        </button>
      )}
    </li>
  )
}

function MemberList({ members, papers, filter, onToggle }: {
  members: readonly LabMember[]
  papers: readonly Publication[]
  filter: LabFilter | null
  onToggle: (filter: LabFilter) => void
}) {
  return (
    <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
      {members.map((member) => (
        <MemberCard
          key={member.id}
          member={member}
          count={papers.filter((paper) => isAuthor(paper, member)).length}
          active={sameFilter(filter, { kind: 'member', id: member.id })}
          onSelect={() => onToggle({ kind: 'member', id: member.id })}
        />
      ))}
    </ul>
  )
}

export function Lab() {
  const [filter, setFilter] = useState<LabFilter | null>(null)
  const papers = useMemo(() => labPublications(publications), [])
  const visible = filterLabPublications(papers, labMembers, filter)
  const current = labMembers.filter((member) => member.status === 'member')
  const alumni = labMembers.filter((member) => member.status === 'alumni')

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
                  className={`flex h-full w-full flex-col items-start justify-start rounded-xl border p-4 text-left transition-colors hover:bg-brand-surface ${active ? 'border-brand-primary bg-brand-surface' : 'border-brand-border bg-white'}`}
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

      <Section id="lab-members" title="Lab Members">
        <h3 className="text-lg font-semibold text-brand-heading">Lab Director</h3>
        <div className="mt-3 flex items-center gap-4 rounded-xl border border-brand-border p-4">
          <img src={profile.avatar} alt="" className="h-16 w-16 shrink-0 rounded-full object-cover object-[center_15%] ring-1 ring-brand-border" />
          <div className="min-w-0">
            <p className="font-semibold text-brand-heading">{profile.name}</p>
            <p className="text-sm text-brand-muted">{profile.title}</p>
            <a href={`mailto:${profile.email}`} className="text-sm">{profile.email}</a>
          </div>
        </div>
        <h3 className="mt-7 text-lg font-semibold text-brand-heading">Students</h3>
        <MemberList members={current} papers={papers} filter={filter} onToggle={toggle} />
      </Section>

      <Section id="lab-alumni" title="Alumni">
        {alumni.length > 0
          ? <MemberList members={alumni} papers={papers} filter={filter} onToggle={toggle} />
          : <p className="text-sm text-brand-muted">Alumni will be listed here.</p>}
      </Section>

      <Section id="lab-publications" title="Lab Publications">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-brand-muted">
          <p aria-live="polite">
            {filter ? `${plural(visible.length)} ${filterLabel}` : `All ${plural(papers.length)} from the lab. * indicates equal contributions, † indicates senior author.`}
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
