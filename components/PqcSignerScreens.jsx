import Image from 'next/image'
import { Children, useState } from 'react'

export function Screens({ label, children }) {
  const steps = Children.toArray(children).filter(step => step.props?.image)
  const [current, setCurrent] = useState(0)

  return (
    <div className="my-6">
      <div
        role="group"
        aria-label={label}
        className="mb-3 flex flex-wrap gap-2 print:hidden"
      >
        {steps.map(({ props: { image, title } }, index) => (
          <button
            key={image}
            type="button"
            aria-pressed={index === current}
            onClick={() => setCurrent(index)}
            className={`rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-offset-2 ${
              index === current
                ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-300 dark:bg-blue-300 dark:text-slate-950'
                : 'border-slate-300 hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800'
            }`}
          >
            {index + 1}. {title}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {steps.map((step, index) => (
          <div
            key={step.props.image}
            className={index === current ? '' : 'hidden print:block'}
          >
            {step}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Screen({ image, height = 923, alt, children }) {
  const src = `/images/pqc-signer/${image}.png`
  return (
    <figure className="w-full break-inside-avoid">
      <figcaption className="mb-3 leading-7">{children}</figcaption>
      <a href={src} target="_blank" rel="noopener noreferrer" className="block">
        <Image
          width={1440}
          height={height}
          unoptimized
          className="h-auto w-full cursor-zoom-in rounded-xl"
          src={src}
          alt={alt}
          loading="lazy"
        />
      </a>
    </figure>
  )
}
