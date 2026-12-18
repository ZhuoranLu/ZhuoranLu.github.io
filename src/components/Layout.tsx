import type { ReactNode } from 'react'
import { Header } from './Header'
import { Sidebar } from './Sidebar'
import { Footer } from './Footer'

interface LayoutProps {
  children: ReactNode
  /** Pages with their own h1 render the sidebar name as text. */
  sidebarNameAs?: 'h1' | 'p'
  /** false gives the page the full width, e.g. the lab page. */
  sidebar?: boolean
}

export function Layout({ children, sidebarNameAs, sidebar = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-brand-page text-brand-text">
      <Header />
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8 lg:py-10">
        {sidebar ? (
          <div className="lg:grid lg:grid-cols-[16rem_1fr] lg:gap-8">
            <div className="mb-8 lg:mb-0 lg:sticky lg:top-24 lg:self-start">
              <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-brand-border">
                <Sidebar nameAs={sidebarNameAs} />
              </div>
            </div>
            <main className="rounded-2xl bg-white px-6 py-2 shadow-sm ring-1 ring-brand-border lg:px-10">
              {children}
            </main>
          </div>
        ) : (
          <main className="rounded-2xl bg-white px-6 py-2 shadow-sm ring-1 ring-brand-border sm:px-10 lg:px-16">
            {children}
          </main>
        )}
      </div>
      <Footer />
    </div>
  )
}
