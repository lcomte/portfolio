export function Questions({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  return (
    <section className="questions" aria-labelledby="questions-title">
      <h2 className="title" id="questions-title">{title}</h2>
      <div>
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
