import { useState, type ReactNode } from 'react'
import { Sidebar } from './Sidebar'

export function Shell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white font-geist text-[#18171d]">
      <div className="hidden h-full lg:block">
        <Sidebar />
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <Sidebar onNavigate={() => setMenuOpen(false)} />
          <button
            type="button"
            aria-label="Close menu"
            className="flex-1 bg-[#18171d]/40"
            onClick={() => setMenuOpen(false)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-3 border-b border-[#e2e0e6] px-4 lg:hidden">
          <button
            type="button"
            aria-label="Open menu"
            className="flex h-9 w-9 flex-col items-center justify-center gap-1 rounded-lg border border-[#e2e0e6]"
            onClick={() => setMenuOpen(true)}
          >
            <span className="h-0.5 w-4 rounded bg-[#353241]" />
            <span className="h-0.5 w-4 rounded bg-[#353241]" />
            <span className="h-0.5 w-4 rounded bg-[#353241]" />
          </button>
          <span className="text-[16px] font-semibold leading-6 text-[#353241]">Creators.app</span>
        </header>
        <main className="relative min-h-0 flex-1 overflow-y-auto overflow-x-hidden">{children}</main>
      </div>
    </div>
  )
}
