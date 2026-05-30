export default function HeaderNav() {
  return (
    <nav className="hidden items-center gap-8 self-stretch lg:flex" aria-label="Primary">
      <HeaderNavItem label="Internships" active hasDropdown />
      <HeaderNavItem label="Courses" hasDropdown badge="OFFER" />
      <HeaderNavItem label="Jobs" hasDropdown />

      <button
        type="button"
        aria-label="Messages"
        className="text-slate-600 transition hover:text-[#006BFF] dark:text-slate-300"
      >
        <ChatIcon />
      </button>

      <button
        type="button"
        aria-label="Open profile menu"
        className="flex items-center gap-3 text-slate-700 transition hover:text-[#006BFF] dark:text-slate-200"
      >
        <span className="flex size-10 items-center justify-center overflow-hidden rounded-full bg-slate-200 ring-1 ring-slate-200 dark:bg-slate-700 dark:ring-slate-600">
          <span className="text-sm font-bold text-slate-600 dark:text-slate-200">
            MP
          </span>
        </span>
        <ChevronDownIcon />
      </button>
    </nav>
  )
}

function HeaderNavItem({ label, active = false, hasDropdown = false, badge }) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      className={`relative flex h-full items-center gap-2 text-xl font-semibold transition ${
        active
          ? 'text-slate-700 dark:text-white'
          : 'text-slate-600 hover:text-[#006BFF] dark:text-slate-300'
      }`}
    >
      <span>{label}</span>
      {badge && (
        <span className="rounded-md bg-orange-500 px-2 py-1 text-base font-bold tracking-wide text-white">
          {badge}
        </span>
      )}
      {hasDropdown && <ChevronDownIcon />}
      {active && (
        <span className="absolute inset-x-0 bottom-0 h-1 rounded-t-full bg-[#00A5EC]" />
      )}
    </button>
  )
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 fill-current" aria-hidden="true">
      <path d="m10 13.25-6-6h12l-6 6Z" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 32 32" className="size-8 fill-none" aria-hidden="true">
      <path
        d="M8 7h16a4 4 0 0 1 4 4v8.25a4 4 0 0 1-4 4H14l-5.6 4.2a1 1 0 0 1-1.6-.8v-3.4H8a4 4 0 0 1-4-4V11a4 4 0 0 1 4-4Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M11 15.5h.01M16 15.5h.01M21 15.5h.01"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
      />
    </svg>
  )
}
