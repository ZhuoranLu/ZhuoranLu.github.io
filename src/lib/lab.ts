import type { LabMember, Publication } from '@/types'
import { RESEARCH_PLACEMENTS, type ResearchFoundation } from '@/data/research'

const SENIOR_AUTHOR = /\*\*Zhuoran Lu\*\*†/

/** Lab papers are those on which Zhuoran Lu is the senior author (†). */
export function labPublications(publications: readonly Publication[]) {
  return publications.filter((paper) => SENIOR_AUTHOR.test(paper.authors))
}

/** Whether a member appears as an author, matched on the full name only. */
export function isAuthor(paper: Publication, member: LabMember) {
  const plain = paper.authors.replace(/\*\*|\\\*|†|\*/g, '')
  return plain.split(/,\s*(?:and\s+)?|\s+and\s+/).some((name) => name.replace(/\.$/, '').trim() === member.name)
}

export type LabFilter =
  | { kind: 'member'; id: string }
  | { kind: 'foundation'; id: ResearchFoundation }

export function filterLabPublications(
  papers: readonly Publication[],
  members: readonly LabMember[],
  filter: LabFilter | null,
) {
  if (!filter) return [...papers]
  if (filter.kind === 'foundation') {
    return papers.filter((paper) => RESEARCH_PLACEMENTS[paper.id]?.foundations.includes(filter.id))
  }
  const member = members.find((item) => item.id === filter.id)
  return member ? papers.filter((paper) => isAuthor(paper, member)) : []
}
