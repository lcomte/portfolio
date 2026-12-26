export function Portrait({ alt }: { alt: string }) {
  return (
    <picture className="portrait">
      <source srcSet="/lucas-comte.avif" type="image/avif" />
      <img src="/lucas-comte.webp" alt={alt} width={912} height={1400} />
    </picture>
  )
}
