/** Focus and scroll to a page section; the sticky-header offset lives on html. */
export function scrollToSection(id: string) {
  requestAnimationFrame(() => {
    const target = document.getElementById(id)
    target?.focus({ preventScroll: true })
    target?.scrollIntoView()
  })
}

/** Router state that asks the home page to scroll to one of its sections. */
export interface SectionState {
  section?: string
}
