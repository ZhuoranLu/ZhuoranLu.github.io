// @vitest-environment jsdom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Home } from './Home'
import { Lab } from './Lab'
import { lab, labMembers } from '@/data/lab'
import { publications } from '@/data/publications'
import { filterLabPublications, isAuthor, labPublications } from '@/lib/lab'

vi.mock('@/components/ResearchCanvas', () => ({ default: () => null }))

let root: Root
let host: HTMLDivElement
const scrollIntoView = vi.fn()

async function open(path: string) {
  await act(async () => root.render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lab" element={<Lab />} />
      </Routes>
    </MemoryRouter>,
  ))
}
const buttons = (name: string) => [...host.querySelectorAll<HTMLElement>('button, a')].filter((el) => el.textContent?.trim() === name || el.getAttribute('aria-label') === name)
const cards = () => [...host.querySelectorAll('#lab-publications article')].map((card) => card.getAttribute('data-publication-id'))

beforeEach(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })
  vi.stubGlobal('matchMedia', () => ({ matches: false }))
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { callback(0); return 0 })
  vi.stubGlobal('scrollTo', () => {})
  Element.prototype.scrollIntoView = scrollIntoView
  scrollIntoView.mockClear()
  host = document.createElement('div')
  document.body.append(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  vi.unstubAllGlobals()
})

describe('lab data', () => {
  it('counts every listed publication as a lab paper, in display order', () => {
    expect(labPublications(publications).map((paper) => paper.id)).toEqual(publications.map((paper) => paper.id))
  })

  it('places every person in exactly one of members or alumni', () => {
    for (const member of labMembers) expect(['member', 'alumni'], member.id).toContain(member.status)
    for (const member of labMembers) expect(member.role.trim(), member.id).not.toBe('')
  })

  it('matches members by full author name only', () => {
    const yibo = labMembers.find((member) => member.id === 'yibo-meng')!
    const xian = labMembers.find((member) => member.id === 'xian-li')!
    const fanverse = publications.find((paper) => paper.id === 'pub-fanverse')!
    expect(isAuthor(fanverse, xian)).toBe(true)
    expect(isAuthor(fanverse, yibo)).toBe(false)
    // "Xian Li" must not match a different author such as "Xiaobin Hu" or "Hehan Li".
    for (const paper of publications) {
      if (isAuthor(paper, xian)) expect(paper.authors).toMatch(/(^|, )Xian Li(\\\*)?(,| and)/)
    }
  })

  it('uses unique member IDs and names', () => {
    expect(new Set(labMembers.map((member) => member.id)).size).toBe(labMembers.length)
    expect(new Set(labMembers.map((member) => member.name)).size).toBe(labMembers.length)
  })

  it('filters by member and by research foundation', () => {
    const papers = labPublications(publications)
    const yibo = filterLabPublications(papers, labMembers, { kind: 'member', id: 'yibo-meng' })
    expect(yibo.length).toBeGreaterThan(0)
    expect(yibo.every((paper) => paper.authors.includes('Yibo Meng'))).toBe(true)
    expect(filterLabPublications(papers, labMembers, null)).toHaveLength(papers.length)
    expect(filterLabPublications(papers, labMembers, { kind: 'member', id: 'missing' })).toHaveLength(0)
  })
})

describe('lab page', () => {
  it('renders the lab, every member, and all lab papers', async () => {
    await open('/lab')
    expect(host.querySelector('h1')?.textContent).toBe(lab.name)
    expect(host.textContent).toContain(lab.fullName)
    const section = (id: string) => host.querySelector(`#${id}`)?.textContent ?? ''
    for (const member of labMembers) {
      expect(section(member.status === 'member' ? 'lab-members' : 'lab-alumni'), member.id).toContain(member.name)
      expect(section(member.status === 'member' ? 'lab-alumni' : 'lab-members'), member.id).not.toContain(member.name)
    }
    expect(cards()).toHaveLength(labPublications(publications).length)
    expect(document.title).toContain(lab.name)
  })

  it('shows no paper counts on people and filters papers by research direction', async () => {
    await open('/lab')
    expect(host.querySelector('#lab-members')?.textContent).not.toMatch(/\d+ papers?/)
    expect(host.querySelector('#lab-alumni')?.textContent ?? '').not.toMatch(/\d+ papers?/)
    const pill = (label: string) => [...host.querySelectorAll<HTMLButtonElement>('#lab-publications button[aria-pressed]')].find((button) => button.textContent === label)!
    await act(async () => pill('AI').click())
    expect(pill('AI').getAttribute('aria-pressed')).toBe('true')
    const expected = filterLabPublications(labPublications(publications), labMembers, { kind: 'foundation', id: 'ai' })
    expect(cards()).toEqual(expected.map((paper) => paper.id))
    await act(async () => pill('All').click())
    expect(cards()).toHaveLength(publications.length)
    expect(pill('All').getAttribute('aria-pressed')).toBe('true')
  })

  it('makes the lab name the only h1 and underlines lab members in author lists', async () => {
    await open('/lab')
    const h1s = [...host.querySelectorAll('h1')]
    expect(h1s.map((h) => h.textContent)).toEqual([lab.name])
    const underlined = [...host.querySelectorAll('#lab-publications article .publication-lab-member')].map((el) => el.textContent)
    expect(underlined.length).toBeGreaterThan(0)
    for (const name of underlined) expect(labMembers.map((member) => member.name)).toContain(name)
    // "Xian Li" must never underline part of a longer name.
    expect(underlined).not.toContain('Li')
  })

  it('navigates between home and the lab from the header', async () => {
    await open('/')
    expect(host.querySelector('#lab')).toBeNull()
    await act(async () => buttons('Lab')[0].click())
    expect(host.querySelector('#lab')).not.toBeNull()
    expect(buttons('Lab')[0].getAttribute('aria-current')).toBe('page')
    await act(async () => buttons('Publications')[0].click())
    expect(host.querySelector('#publications')).not.toBeNull()
    expect(scrollIntoView).toHaveBeenCalled()
  })
})
