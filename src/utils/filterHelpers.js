export const normalizeText = (value) => String(value ?? '').toLowerCase().trim()

const parseAmount = (value) => {
  if (typeof value === 'number') {
    return value
  }

  const matches = String(value ?? '').match(/\d[\d,]*/g)

  if (!matches) {
    return 0
  }

  return Math.max(...matches.map((match) => Number(match.replaceAll(',', ''))))
}

export const getTitleText = (internship) =>
  [internship.profile, internship.profile_name, internship.title]
    .filter(Boolean)
    .join(' ')

export const getCompanyText = (internship) =>
  [internship.company_name, internship.employer_name].filter(Boolean).join(' ')

export const getSkillsText = (internship) => {
  const skills = internship.skills ?? internship.skill_names ?? []

  if (Array.isArray(skills)) {
    return skills.join(' ')
  }

  return String(skills ?? '')
}

export const getOpportunityType = (internship) => {
  const typeText = normalizeText(
    [
      internship.employment_type,
      internship.type,
      internship.labels_app,
      internship.internship_type_label_value,
      internship.job_title,
    ].join(' '),
  )

  return typeText.includes('job') ? 'job' : 'internship'
}

export const getDurationMonths = (internship) => {
  const rawDuration = internship.duration ?? internship.duration_months
  const match = String(rawDuration ?? '').match(/\d+/)
  const months = Number(match?.[0])

  return Number.isFinite(months) ? months : 0
}

export const getStipendAmount = (internship) => {
  const { stipend, salary } = internship

  if (typeof stipend === 'number') {
    return stipend
  }

  if (stipend && typeof stipend === 'object') {
    return (
      Number(stipend.salaryValue1 ?? stipend.salaryValue2 ?? stipend.min) ||
      parseAmount(stipend.salary)
    )
  }

  return parseAmount(stipend ?? salary)
}

export const getApplicantCount = (internship) => {
  const message = internship.application_status_message?.message
  const count = Number(String(message ?? '').match(/\d+/)?.[0])

  return Number.isFinite(count) ? count : null
}

export const isEarlyApplicantInternship = (internship) => {
  const applicantsCount = getApplicantCount(internship)
  const postedLabel = normalizeText(internship.posted_by_label)
  const isRecentlyPosted =
    internship.posted_by_label_type === 'success' ||
    /just now|few hours|hour|today|1 day|2 days/.test(postedLabel)

  return applicantsCount !== null && applicantsCount <= 5 && isRecentlyPosted
}

export const hasJobOffer = (internship) =>
  Boolean(internship.is_ppo)

export const isInternshipForWomen = (internship) =>
  Boolean(
    normalizeText(internship.segment) === 'internship_for_women' ||
      internship.job_segments?.some(
        (segment) => normalizeText(segment) === 'internship_for_women',
      ),
  )

export const getStartDateValue = (internship) =>
  internship.start_date1 || internship.start_date_comparison_format || ''

export const isRemoteInternship = (internship) => {
  const locationText = normalizeText(
    [internship.location, internship.locations, internship.location_names].join(' '),
  )

  return Boolean(
    internship.is_remote ||
      internship.work_from_home ||
      internship.is_covid_wfh_selected ||
      locationText.includes('remote') ||
      locationText.includes('work from home'),
  )
}

export const getLocationNames = (internship) => {
  if (isRemoteInternship(internship)) {
    return ['Work from home']
  }

  if (Array.isArray(internship.location_names) && internship.location_names.length) {
    return internship.location_names.filter(Boolean)
  }

  if (Array.isArray(internship.locations) && internship.locations.length) {
    return internship.locations
      .map((location) =>
        typeof location === 'string'
          ? location
          : location.string || location.locationName,
      )
      .filter(Boolean)
  }

  return internship.location ? [internship.location] : []
}

export const getLocationText = (internship) => {
  const locationNames = getLocationNames(internship)

  return locationNames.length ? locationNames.join(', ') : 'Location not disclosed'
}

export const isPartTimeInternship = (internship) =>
  Boolean(
    internship.isPartTime ||
      internship.part_time ||
      normalizeText(internship.employment_type).includes('part') ||
      normalizeText(internship.internship_type_label_value).includes('part'),
  )

export const getPostedTimestamp = (internship) =>
  Number(internship.postedOnDateTime ?? internship.created_at ?? internship.id ?? 0)

export const getSearchText = (internship) =>
  [
    getTitleText(internship),
    getCompanyText(internship),
    getSkillsText(internship),
    getLocationText(internship),
  ]
    .filter(Boolean)
    .join(' ')

export const filterByTitle = (internships, query) => {
  const search = normalizeText(query)

  if (!search) {
    return internships
  }

  return internships.filter((internship) =>
    normalizeText(getTitleText(internship)).includes(search),
  )
}

export const filterByLocation = (internships, query) => {
  const search = normalizeText(query)

  if (!search) {
    return internships
  }

  return internships.filter((internship) =>
    normalizeText(getLocationText(internship)).includes(search),
  )
}

export const filterByDuration = (internships, duration) => {
  const selectedDuration = normalizeText(duration)
  const selectedMonths = Number.parseInt(selectedDuration, 10)

  if (!selectedDuration) {
    return internships
  }

  return internships.filter((internship) => {
    const durationText = normalizeText(internship.duration)

    return (
      durationText === selectedDuration ||
      getDurationMonths(internship) === selectedMonths
    )
  })
}

export const filterByStipend = (internships, minStipend) => {
  if (!minStipend) {
    return internships
  }

  return internships.filter(
    (internship) => getStipendAmount(internship) >= Number(minStipend),
  )
}

export const filterByRemote = (internships, isRemote) =>
  isRemote ? internships.filter(isRemoteInternship) : internships

export const filterByPartTime = (internships, isPartTime) =>
  isPartTime ? internships.filter(isPartTimeInternship) : internships

export const filterByStartDate = (internships, startDate) => {
  if (!startDate) {
    return internships
  }

  const selectedTimestamp = Date.parse(`${startDate}T00:00:00`)

  if (!Number.isFinite(selectedTimestamp)) {
    return internships
  }

  return internships.filter((internship) => {
    const internshipTimestamp = Date.parse(`${getStartDateValue(internship)}T00:00:00`)

    return (
      Number.isFinite(internshipTimestamp) &&
      internshipTimestamp >= selectedTimestamp
    )
  })
}

export const filterByJobOffer = (internships, isSelected) =>
  isSelected ? internships.filter(hasJobOffer) : internships

export const filterByEarlyApplicant = (internships, isSelected) =>
  isSelected ? internships.filter(isEarlyApplicantInternship) : internships

export const filterByInternshipsForWomen = (internships, isSelected) =>
  isSelected ? internships.filter(isInternshipForWomen) : internships

export const filterByType = (internships, type) =>
  type && type !== 'all'
    ? internships.filter((internship) => getOpportunityType(internship) === type)
    : internships

export const filterBySkills = (internships, skillsQuery) => {
  const search = normalizeText(skillsQuery)

  if (!search) {
    return internships
  }

  return internships.filter((internship) =>
    normalizeText(`${getSkillsText(internship)} ${getTitleText(internship)}`).includes(
      search,
    ),
  )
}

export const getRelevanceScore = (internship, filters) => {
  const query = normalizeText(filters.query)
  const skills = normalizeText(filters.skills)
  const location = normalizeText(filters.location)
  const titleText = normalizeText(getTitleText(internship))
  const skillsText = normalizeText(getSkillsText(internship))
  const companyText = normalizeText(getCompanyText(internship))
  const locationText = normalizeText(getLocationText(internship))
  let score = 0

  if (query && titleText.includes(query)) score += 8
  if (query && companyText.includes(query)) score += 3
  if (skills && skillsText.includes(skills)) score += 6
  if (skills && titleText.includes(skills)) score += 2
  if (location && locationText.includes(location)) score += 4
  if (isRemoteInternship(internship)) score += 1

  return score
}
