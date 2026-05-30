const FOOTER_COLUMNS = [
  [
    { label: 'About us', href: 'https://internshala.com/about_us/' },
    { label: "We're hiring", href: 'https://internshala.com/careers/' },
    {
      label: 'Hire interns for your company',
      href: 'https://internshala.com/hire-talent/',
    },
    { label: 'Post a Job', href: 'https://internshala.com/post-job/' },
  ],
  [
    {
      label: 'Team Diary',
      href: 'https://blog.internshala.com/internshala-editorials/team-diary/',
    },
    { label: 'Blog', href: 'https://blog.internshala.com/' },
    { label: 'Our Services', href: 'https://internshala.com/products_services/' },
    { label: 'Terms & Conditions', href: 'https://internshala.com/terms/' },
  ],
  [
    { label: 'Privacy', href: 'https://internshala.com/privacy/' },
    { label: 'Contact us', href: 'https://internshala.com/contact/' },
    {
      label: 'Annual Returns',
      href: 'https://internshala-uploads.internshala.com/annual-return/Annual+Return_FY+24-25_Signed.pdf',
    },
    { label: 'Sitemap', href: 'https://internshala.com/sitemap/' },
  ],
  [
    {
      label: 'College TPO registration',
      href: 'https://internshala.com/college_registration/associate/',
    },
    { label: 'List of Companies', href: 'https://internshala.com/companies/' },
    {
      label: 'Grievance Redressal',
      href: 'https://internshala.com/grievance_redressal/',
    },
  ],
]

const STORE_BADGES = [
  {
    label: 'Get it on Google Play',
    href: 'https://play.google.com/store/apps/details?id=com.internshala.app',
    src: 'https://internshala.com/static/images/footer/google_play_store.png',
  },
  {
    label: 'Download on the App Store',
    href: 'https://apps.apple.com/app/apple-store/id6630386544',
    src: 'https://internshala.com/static/images/footer/apple_app_store.png',
  },
]

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/internshala/' },
  { label: 'Twitter', href: 'https://twitter.com/Internshala' },
  { label: 'YouTube', href: 'https://www.youtube.com/c/internshalaofficial' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/internshala/' },
]

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white">
      <div className="mx-auto max-w-[1760px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
        <nav
          aria-label="Footer"
          className="grid gap-x-16 gap-y-4 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-28"
        >
          {FOOTER_COLUMNS.map((column, columnIndex) => (
            <ul key={columnIndex} className="space-y-4">
              {column.map((link) => (
                <li key={link.label}>
                  <FooterLink href={link.href}>{link.label}</FooterLink>
                </li>
              ))}
            </ul>
          ))}
        </nav>

        <div className="mt-10 flex flex-col gap-8 lg:mt-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-5">
              {STORE_BADGES.map((badge) => (
                <a
                  key={badge.label}
                  href={badge.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={badge.label}
                  className="inline-flex transition hover:opacity-85"
                >
                  <img
                    src={badge.src}
                    alt={badge.label}
                    loading="lazy"
                    className="h-12 w-auto lg:h-14"
                  />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-5">
              {SOCIAL_LINKS.map((link) => (
                <SocialLink key={link.label} {...link} />
              ))}
            </div>
          </div>

          <p className="text-sm font-semibold leading-5 text-slate-100 sm:text-base">
            &copy; Copyright 2026 Internshala
            <br />
            (Scholiverse Educare Private Limited)
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-sm font-semibold text-slate-100 transition hover:text-white sm:text-base"
    >
      {children}
    </a>
  )
}

function SocialLink({ label, href }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="text-slate-100 transition hover:text-white"
    >
      <SocialIcon name={label} />
    </a>
  )
}

function SocialIcon({ name }) {
  const commonProps = {
    className: 'size-6 fill-current',
    viewBox: '0 0 24 24',
    'aria-hidden': true,
  }

  if (name === 'Instagram') {
    return (
      <svg {...commonProps}>
        <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.25-2.8a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z" />
      </svg>
    )
  }

  if (name === 'YouTube') {
    return (
      <svg {...commonProps}>
        <path d="M21.58 7.2a2.78 2.78 0 0 0-1.95-1.97C17.91 4.75 12 4.75 12 4.75s-5.91 0-7.63.48A2.78 2.78 0 0 0 2.42 7.2 29 29 0 0 0 2 12a29 29 0 0 0 .42 4.8 2.78 2.78 0 0 0 1.95 1.97c1.72.48 7.63.48 7.63.48s5.91 0 7.63-.48a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 22 12a29 29 0 0 0-.42-4.8ZM10 15.3V8.7l5.2 3.3L10 15.3Z" />
      </svg>
    )
  }

  if (name === 'LinkedIn') {
    return (
      <svg {...commonProps}>
        <path d="M5.34 8.68H2.56V21h2.78V8.68ZM3.95 3A1.62 1.62 0 1 0 3.9 6.24 1.62 1.62 0 0 0 3.95 3Zm17.48 10.94c0-3.31-1.77-5.45-4.64-5.45a4 4 0 0 0-3.62 1.99h-.04v-1.8h-2.67V21h2.78v-6.1c0-1.61.31-3.17 2.3-3.17 1.96 0 1.99 1.84 1.99 3.28V21h2.78v-7.06Z" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M18.9 2.5h3.08l-6.72 7.68 7.9 10.43h-6.18l-4.84-6.32-5.53 6.32H3.52l7.19-8.21L3.13 2.5h6.34l4.37 5.78L18.9 2.5Zm-1.08 16.27h1.7L8.54 4.24H6.71l11.1 14.53Z" />
    </svg>
  )
}
