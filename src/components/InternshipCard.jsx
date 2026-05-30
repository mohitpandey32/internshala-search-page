import CompanyLogo from './CompanyLogo'
import {
  formatCompanyLogoUrl,
  formatDuration,
  formatCompactLocation,
  formatDescriptionSnippet,
  formatLocation,
  formatPostedDate,
  formatSkills,
  formatStipend,
  formatWorkMode,
  shouldShowEarlyApplicantBadge,
} from '../utils/formatters'

export default function InternshipCard({
  internship,
  isBookmarked,
  onBookmark,
  onViewDetails,
}) {
  const skills = formatSkills(internship).slice(0, 5)
  const logoSrc = formatCompanyLogoUrl(internship)
  const showEarlyApplicant = shouldShowEarlyApplicantBadge(internship)
  const isActivelyHiring =
    internship.is_active ||
    internship.application_status === 'active' ||
    internship.posted_by_label_type === 'success'

  const openDetails = () => onViewDetails(internship)

  const handleCardKeyDown = (event) => {
    if (event.target !== event.currentTarget) {
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      openDetails()
    }
  }

  return (
    <article
      role="button"
      tabIndex={0}
      aria-label={`Open details for ${internship.title} at ${internship.company_name}`}
      onClick={openDetails}
      onKeyDown={handleCardKeyDown}
      className="cursor-pointer rounded-lg border border-slate-200 bg-white p-5 shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-md focus-visible:border-[#006BFF] focus-visible:ring-4 focus-visible:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:focus-visible:ring-blue-950"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">
            {internship.title}
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              {internship.company_name}
            </p>
            {isActivelyHiring && (
              <span className="inline-flex items-center rounded-full border border-blue-300 px-2.5 py-1 text-xs font-semibold text-[#006BFF] dark:border-blue-700 dark:text-blue-300">
                Actively hiring
              </span>
            )}
          </div>
        </div>

        <div className="flex shrink-0 items-start gap-2">
          <CompanyLogo src={logoSrc} companyName={internship.company_name} />
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onBookmark(internship.id)
            }}
            aria-label={isBookmarked ? 'Remove saved internship' : 'Save internship'}
            className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-[#006BFF] hover:text-[#006BFF] dark:border-slate-700 dark:text-slate-300"
          >
            <svg
              viewBox="0 0 24 24"
              className={`size-5 ${isBookmarked ? 'fill-[#006BFF] text-[#006BFF]' : 'fill-none'}`}
              aria-hidden="true"
            >
              <path
                d="M7 4.5h10a1 1 0 0 1 1 1v14l-6-3.25-6 3.25v-14a1 1 0 0 1 1-1Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-700 dark:text-slate-300">
        <MetaItem
          icon="location"
          text={formatCompactLocation(internship)}
          title={formatLocation(internship)}
        />
        <MetaItem icon="stipend" text={formatStipend(internship)} />
        <MetaItem icon="duration" text={formatDuration(internship)} />
      </div>

      <p className="mt-4 flex min-w-0 items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
        <svg
          viewBox="0 0 24 24"
          className="mt-0.5 size-5 shrink-0 text-slate-400 dark:text-slate-500"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7.75 4.75h8.5a2 2 0 0 1 2 2v10.5a2 2 0 0 1-2 2h-8.5a2 2 0 0 1-2-2V6.75a2 2 0 0 1 2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M9 9h6M9 12h6M9 15h3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
        </svg>
        <span className="line-clamp-1">{formatDescriptionSnippet(internship)}</span>
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-[#006BFF] dark:bg-blue-950/50">
          {formatWorkMode(internship)}
        </span>
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-5 border-t border-slate-100 pt-4 text-sm dark:border-slate-800">
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 font-medium text-green-700 dark:bg-green-950/50 dark:text-green-300">
            <svg viewBox="0 0 24 24" className="size-4 fill-none" aria-hidden="true">
              <path
                d="M12 6v6l4 2m5-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
              />
            </svg>
            {formatPostedDate(internship)}
          </span>
          {showEarlyApplicant && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <span className="flex size-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-white">
                !
              </span>
              Be an early applicant
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

function MetaItem({ icon, text, title }) {
  return (
    <span className="inline-flex min-w-0 items-center gap-2" title={title || text}>
      <MetaIcon name={icon} />
      <span className="truncate">{text}</span>
    </span>
  )
}

function MetaIcon({ name }) {
  const commonProps = {
    className: 'size-5 shrink-0 text-slate-400 dark:text-slate-500',
    fill: 'none',
    viewBox: '0 0 24 24',
    'aria-hidden': true,
  }

  if (name === 'stipend') {
    return (
      <svg {...commonProps}>
        <path
          d="M4.75 7.75h14.5v8.5H4.75zM8 12h.01M16 12h.01M12 14.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    )
  }

  if (name === 'duration') {
    return (
      <svg {...commonProps}>
        <path
          d="M7 4.75v2.5M17 4.75v2.5M5.75 9.25h12.5M6.75 6h10.5a2 2 0 0 1 2 2v9.25a2 2 0 0 1-2 2H6.75a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
        />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path
        d="M19 10.5c0 5-7 9-7 9s-7-4-7-9a7 7 0 1 1 14 0Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
      <path
        d="M12 13a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  )
}
