import { useState } from 'react'
import { FAQ_ITEMS } from '../constants/faqItems'

export default function FaqSection() {
  const [isSectionOpen, setIsSectionOpen] = useState(true)
  const [openItems, setOpenItems] = useState(() => new Set())

  const toggleItem = (index) => {
    setOpenItems((currentItems) => {
      const nextItems = new Set(currentItems)

      if (nextItems.has(index)) {
        nextItems.delete(index)
      } else {
        nextItems.add(index)
      }

      return nextItems
    })
  }

  return (
    <section className="mt-10 rounded-lg bg-transparent py-3" aria-labelledby="faq-title">
      <div className="mb-8 flex justify-center">
        <h2>
          <button
            id="faq-title"
            type="button"
            onClick={() => setIsSectionOpen((current) => !current)}
            aria-expanded={isSectionOpen}
            aria-controls="faq-list"
            className="inline-flex items-center gap-2 rounded border border-[#006BFF] px-5 py-3 text-lg font-semibold text-[#006BFF] transition hover:bg-blue-50 dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-950/30"
          >
            Frequently asked questions
            <svg
              viewBox="0 0 24 24"
              className={`size-5 fill-none transition-transform duration-200 ${
                isSectionOpen ? '' : 'rotate-180'
              }`}
              aria-hidden="true"
            >
              <path
                d="m6 15 6-6 6 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
            </svg>
          </button>
        </h2>
      </div>

      <div
        id="faq-list"
        aria-hidden={!isSectionOpen}
        className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          isSectionOpen ? 'max-h-[1200px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openItems.has(index)
            const answerId = `faq-answer-${index}`

            return (
              <article key={item.question}>
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  tabIndex={isSectionOpen ? undefined : -1}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition hover:text-[#006BFF]"
                >
                  <span className="text-base font-semibold text-slate-700 dark:text-slate-200 sm:text-lg">
                    Q. {item.question}
                  </span>
                  <span className="flex size-8 shrink-0 items-center justify-center text-3xl font-light leading-none text-[#006BFF]">
                    {isOpen ? '-' : '+'}
                  </span>
                </button>

                <div
                  id={answerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-12 text-sm leading-6 text-slate-600 dark:text-slate-300">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
