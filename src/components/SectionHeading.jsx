function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-12 text-center md:text-left">
      <h2 className="text-3xl font-bold sm:text-4xl">
        {title}
        <span className="text-accent">.</span>
      </h2>
      {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
      <div className="mx-auto mt-4 h-1 w-16 rounded bg-accent md:mx-0" />
    </div>
  )
}

export default SectionHeading