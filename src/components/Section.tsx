import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  title?: string
  /** Line under the title, e.g. a full name for a short page title. */
  subtitle?: ReactNode
  /** 1 makes the title the page heading (h1); sections default to h2. */
  level?: 1 | 2
  children: ReactNode
}

/** A programmatically focusable navigation target. Scroll offset lives on html. */
export function Section({ id, title, subtitle, level = 2, children }: SectionProps) {
  const Heading = level === 1 ? 'h1' : 'h2'
  return (
    <section
      id={id}
      tabIndex={-1}
      className="border-t border-brand-border py-9 first:border-t-0 first:pt-7"
    >
      {title && (
        <div className={subtitle ? 'mb-6' : 'mb-5'}>
          <Heading
            className={`flex items-center gap-3 font-semibold tracking-tight text-brand-heading ${
              level === 1 ? 'text-3xl' : 'text-2xl'
            }`}
          >
            <span aria-hidden="true" className={`inline-block w-1.5 rounded-full bg-brand-primary ${level === 1 ? 'h-7' : 'h-6'}`} />
            {title}
          </Heading>
          {subtitle && <p className="mt-1.5 pl-[1.125rem] text-sm text-brand-muted">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  )
}
