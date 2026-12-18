import { Fragment, type ReactNode } from 'react'
import type { Publication } from '@/types'
import { renderInline } from '@/lib/inline'
import { VENUES } from '@/data/venues'

interface Props {
  pub: Publication
  variant?: 'list' | 'node' | 'detail'
  /** Exact author names to underline, e.g. lab members. */
  highlightNames?: readonly string[]
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Inline-rendered authors with whole-name matches underlined. */
function renderAuthors(authors: string, names: readonly string[] = []): ReactNode[] {
  if (names.length === 0) return renderInline(authors)
  const pattern = new RegExp(`(?<![\\p{L}])(${names.map(escapeRegExp).join('|')})(?![\\p{L}])`, 'u')
  // split keeps the captured names at odd indexes
  return authors.split(pattern).map((part, i) => (i % 2 === 1
    ? <span key={i} className="publication-lab-member">{part}</span>
    : <Fragment key={i}>{renderInline(part)}</Fragment>))
}

const variantClasses = {
  list: 'publication-card-list',
  node: 'publication-card-node',
  detail: 'publication-card-detail',
} as const

/** One paper presentation; views only change its density and arrangement. */
export function PublicationCard({ pub, variant = 'list', highlightNames }: Props) {
  const Container = variant === 'node' ? 'span' : 'article'
  const Block = variant === 'node' ? 'span' : 'div'
  return (
    <Container className={`publication-card ${variantClasses[variant]}`} data-publication-id={pub.id}>
      <Block className="publication-thumbnail">
        {pub.thumb && <img src={pub.thumb} alt="" loading="lazy" draggable={false} />}
      </Block>
      <Block className="publication-body">
        <Block className="publication-title">
          <span className="publication-venue" style={{ backgroundColor: VENUES[pub.venue].color }}>{pub.venue}</span>
          {pub.url && variant !== 'node'
            ? <a href={pub.url} target="_blank" rel="noopener noreferrer">{pub.title}</a>
            : <span>{pub.title}</span>}
        </Block>
        <Block className="publication-authors">{renderAuthors(pub.authors, highlightNames)}</Block>
        {variant !== 'node' && <>
          <Block className="publication-venue-full">{pub.venueFull}</Block>
          {pub.prelim && <Block className="publication-venue-full">{pub.prelim}</Block>}
        </>}
        {pub.award && <Block className="publication-award"><span aria-hidden="true">{/oral/i.test(pub.award) ? '🗣️' : '🏆'}</span> {pub.award}</Block>}
      </Block>
    </Container>
  )
}
