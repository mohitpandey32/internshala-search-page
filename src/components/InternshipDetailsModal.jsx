import { useEffect } from 'react'
import {
  formatApplyBy,
  formatDuration,
  formatLocation,
  formatPostedDate,
  formatSkills,
  formatStipend,
  shouldShowEarlyApplicantBadge,
} from '../utils/formatters'

const getCompanyUrl = (internship) =>
  internship.company_url ? `https://internshala.com${internship.company_url}` : '#'

const getRoleOverview = (internship) => {
  if (internship.description) {
    return [internship.description]
  }

  const profile = internship.profile_name || internship.title

  return [
    `Work on ${profile} tasks for ${internship.company_name}.`,
    'Coordinate with the team, complete assigned work on time, and maintain quality standards.',
    'Track progress, share updates, and contribute to day-to-day project execution.',
  ]
}

export default function InternshipDetailsModal({ internship, onClose }) {
  useEffect(() => {
    if (!internship) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [internship, onClose])

  if (!internship) {
    return null
  }

  const skills = formatSkills(internship)
  const roleOverview = getRoleOverview(internship)
  const showEarlyApplicant = shouldShowEarlyApplicantBadge(internship)

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
      <button
        type="button"
        aria-label="Close internship details"
        onClick={onClose}
        className="fixed inset-0 cursor-default"
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="internship-details-title"
        className="relative z-10 w-full max-w-3xl overflow-hidden rounded-xl bg-white shadow-2xl dark:bg-slate-900"
      >
        <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5 text-center dark:border-slate-800">
          <h2 className="mx-auto max-w-2xl text-base font-medium text-slate-800 dark:text-slate-100">
            Applying to {internship.title} internship
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="size-5 fill-none" aria-hidden="true">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </header>

        <div className="space-y-6 px-6 py-6">
          <section>
            <div className="flex flex-wrap items-center gap-2">
              <h3
                id="internship-details-title"
                className="text-xl font-semibold text-slate-950 dark:text-white"
              >
                {internship.title}
              </h3>
              {internship.is_active && (
                <span className="rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-[#006BFF] dark:bg-blue-950/50">
                  Actively hiring
                </span>
              )}
            </div>
            <a
              href={getCompanyUrl(internship)}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-block text-sm font-semibold text-slate-500 hover:text-[#006BFF] dark:text-slate-400"
            >
              {internship.company_name}
            </a>

            <div className="mt-5 grid gap-3 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-2">
              <DetailMeta label="Location" value={formatLocation(internship)} />
              <DetailMeta label="Stipend" value={formatStipend(internship)} />
              <DetailMeta label="Duration" value={formatDuration(internship)} />
              <DetailMeta label="Start date" value={internship.start_date} />
              <DetailMeta label="Deadline" value={formatApplyBy(internship)} />
              <DetailMeta label="Office days" value={internship.office_days} />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <StatusChip tone="green">{formatPostedDate(internship)}</StatusChip>
              {showEarlyApplicant && (
                <StatusChip tone="neutral" icon={<EarlyApplicantIcon />}>
                  Be an early applicant
                </StatusChip>
              )}
              {internship.is_ppo && (
                <StatusChip tone="amber">With job offer</StatusChip>
              )}
              {internship.is_international_job && (
                <StatusChip tone="neutral">International</StatusChip>
              )}
            </div>
          </section>

          <section className="border-t border-slate-100 pt-6 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
              About the internship
            </h3>
            <div className="mt-4 space-y-4 text-sm leading-6 text-slate-700 dark:text-slate-300">
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Role overview:
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  {roleOverview.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Requirements:
                </p>
                <p>
                  <span className="font-semibold">Skills:</span>{' '}
                  {skills.join(', ') || internship.profile_name || 'Not specified'}
                </p>
              </div>

              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  Additional information:
                </p>
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  <li>{formatApplyBy(internship)}</li>
                  <li>{internship.start_date}</li>
                  <li>
                    Cover letter{' '}
                    {internship.to_show_cover_letter ? 'required' : 'not required'}
                  </li>
                  {internship.office_days && <li>{internship.office_days}</li>}
                </ul>
              </div>
            </div>
          </section>
        </div>

        <footer className="border-t border-blue-100 bg-blue-50/60 px-6 py-5 dark:border-blue-950 dark:bg-blue-950/20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
                Apply now
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Your current profile details will be used for this application.
              </p>
            </div>
            <button
              type="button"
              className="rounded-lg bg-[#006BFF] px-8 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Submit
            </button>
          </div>
        </footer>
      </section>
    </div>
  )
}

function DetailMeta({ label, value }) {
  return (
    <p>
      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </span>
      <span>{value || 'Not specified'}</span>
    </p>
  )
}

function StatusChip({ children, tone, icon }) {
  const toneClass =
    tone === 'green'
      ? 'bg-green-50 text-green-700 dark:bg-green-950/50 dark:text-green-300'
      : tone === 'amber'
        ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300'
        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200'

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium ${toneClass}`}>
      {icon}
      {children}
    </span>
  )
}

function EarlyApplicantIcon() {
  return (
    <span className="flex size-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold leading-none text-white">
      !
    </span>
  )
}
