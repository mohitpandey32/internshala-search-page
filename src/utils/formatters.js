import {
  getDurationMonths,
  getLocationText,
  getStipendAmount,
  isEarlyApplicantInternship,
  isRemoteInternship,
} from './filterHelpers'

const COMPANY_LOGO_BASE_URL = 'https://internshala.com/uploads/logo/'

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0)

export const formatDurationLabel = (months) =>
  months ? `${months} ${Number(months) === 1 ? 'Month' : 'Months'}` : 'Any duration'

export const formatStipend = (internship) => {
  if (internship.stipend?.salary) {
    return internship.stipend.salary
  }

  if (typeof internship.stipend === 'string') {
    return internship.stipend
  }

  const amount = getStipendAmount(internship)

  return amount ? `${formatCurrency(amount)} /month` : 'Not disclosed'
}

export const formatDuration = (internship) => {
  if (internship.duration) {
    return internship.duration
  }

  const months = getDurationMonths(internship)

  return months ? `${months} Months` : 'Flexible'
}

export const formatPostedDate = (internship) =>
  internship.posted_by_label ||
  internship.posted_on ||
  internship.start_date ||
  'Recently posted'

export const formatApplyBy = (internship) =>
  internship.expiring_in ||
  (internship.application_deadline
    ? `Apply by ${internship.application_deadline}`
    : 'Deadline not disclosed')

export const shouldShowEarlyApplicantBadge = (internship) =>
  isEarlyApplicantInternship(internship)

export const formatLocation = (internship) => getLocationText(internship)

export const formatCompactLocation = (internship, limit = 2) => {
  const locationText = getLocationText(internship)
  const locations = locationText
    .split(',')
    .map((location) => location.trim())
    .filter(Boolean)

  if (locations.length <= limit) {
    return locationText
  }

  return `${locations.slice(0, limit).join(', ')} +${locations.length - limit} more`
}

export const formatDescriptionSnippet = (internship) => {
  if (internship.description) {
    return internship.description
  }

  const profile = internship.profile_name || internship.title || 'internship'
  const company = internship.company_name || 'the company'

  return `Work on ${profile} projects at ${company}, collaborate with the team, and contribute to day-to-day deliverables.`
}

export const formatSkills = (internship) => {
  const skills = internship.skills ?? internship.skill_names ?? []

  if (Array.isArray(skills) && skills.length) {
    return skills
  }

  if (typeof skills === 'string' && skills.trim()) {
    return skills.split(',').map((skill) => skill.trim())
  }

  const profile = internship.profile || internship.profile_name || internship.title

  return profile ? [profile] : []
}

export const formatWorkMode = (internship) =>
  isRemoteInternship(internship) ? 'Remote' : 'On-site'

export const formatCompanyLogoUrl = (internship) => {
  const logo = internship.company_logo

  if (typeof logo !== 'string' || !logo.trim()) {
    return ''
  }

  const trimmedLogo = logo.trim()

  if (/^https?:\/\//i.test(trimmedLogo)) {
    return trimmedLogo
  }

  const safeLogoPath = trimmedLogo.split('/').map(encodeURIComponent).join('/')

  return `${COMPANY_LOGO_BASE_URL}${safeLogoPath}`
}
