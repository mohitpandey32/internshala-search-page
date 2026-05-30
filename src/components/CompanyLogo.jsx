import { useEffect, useState } from 'react'

const LOGO_LOAD_TIMEOUT_MS = 3500
const PLACEHOLDER_LOGO_URL =
  'https://internshala.com/static/images/search/placeholder_logo.svg'

export default function CompanyLogo({ src, companyName, className = '' }) {
  const [logoStatus, setLogoStatus] = useState({ src: '', state: 'idle' })
  const currentLogoState = logoStatus.src === src ? logoStatus.state : 'idle'
  const showImage = Boolean(src) && currentLogoState !== 'failed'

  useEffect(() => {
    if (!src) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setLogoStatus((currentStatus) => {
        if (currentStatus.src === src && currentStatus.state === 'loaded') {
          return currentStatus
        }

        return { src, state: 'failed' }
      })
    }, LOGO_LOAD_TIMEOUT_MS)

    return () => window.clearTimeout(timeoutId)
  }, [src])

  return (
    <div
      title={companyName ? `${companyName} logo` : 'Company logo'}
      className={`flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-blue-50 text-blue-200 ring-1 ring-blue-100 dark:bg-slate-800 dark:text-slate-500 dark:ring-slate-700 sm:size-16 ${className}`}
    >
      {showImage ? (
        <img
          src={src}
          alt=""
          loading="lazy"
          onLoad={() => setLogoStatus({ src, state: 'loaded' })}
          onError={() => setLogoStatus({ src, state: 'failed' })}
          className="size-full object-contain p-2"
        />
      ) : (
        <img
          src={PLACEHOLDER_LOGO_URL}
          alt=""
          loading="lazy"
          className="size-full object-contain p-2"
        />
      )}
    </div>
  )
}
