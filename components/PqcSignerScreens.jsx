import Image from 'next/image'

export function Screens({ children }) {
  return (
    <div className="my-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2">
      {children}
    </div>
  )
}

export function Screen({ image, width, height, alt, children }) {
  const src = `/images/pqc-signer/${image}.png`
  return (
    <figure className="mx-auto w-full max-w-sm">
      <a href={src} target="_blank" rel="noopener noreferrer">
        <Image
          width={width}
          height={height}
          unoptimized
          className="w-full cursor-zoom-in rounded-xl"
          src={src}
          alt={alt}
          loading="lazy"
        />
      </a>
      <figcaption className="mt-3 text-sm leading-6">{children}</figcaption>
    </figure>
  )
}
