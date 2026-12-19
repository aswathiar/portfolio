import TiltCard from './TiltCard.jsx'

function ProjectCard({ project }) {
  const {
    title,
    description,
    tags,
    image,
    githubUrl,
    liveUrl,
    featured,
  } = project

  return (
    <TiltCard
      maxTilt={featured ? 5 : 8}
      glareOpacity={0.14}
      className="h-full rounded-2xl"
    >
      <article
        className={`
          group
          preserve-3d
          flex h-full flex-col
          rounded-2xl
          border border-white/10
          bg-surface
          transition-colors
          duration-300
          ease-out
          hover:border-accent/50
          hover:shadow-[0_24px_48px_-12px_rgba(72,166,166,0.2)]
          motion-reduce:transition-none
          ${featured ? 'md:flex-row' : ''}
        `}
      >
        
        <div
          className={`
            overflow-hidden bg-bg
            ${
              featured
                ? 'h-48 rounded-t-2xl md:h-auto md:w-1/2 md:rounded-l-2xl md:rounded-tr-none'
                : 'h-48 rounded-t-2xl'
            }
          `}
        >
          <img
            src={image}
            alt={`Screenshot of the ${title} project`}
            loading="lazy"
            decoding="async"
            width="1200"
            height="620"
            className="
              h-full w-full
              object-cover
              transition-transform
              duration-500
              ease-out
              group-hover:scale-105
              motion-reduce:transform-none
              motion-reduce:transition-none
            "
          />
        </div>

        
        <div
          className={`
            preserve-3d
            flex flex-1 flex-col p-6
            ${featured ? 'md:w-1/2 md:p-8' : ''}
          `}
        >
          {featured && (
            <span className="depth-sm mb-2 text-xs font-medium uppercase tracking-wide text-accent">
              Featured project
            </span>
          )}

          <h3 className="depth-md text-xl font-semibold">
            {title}
          </h3>

          <p className="depth-sm mt-3 flex-1 text-sm leading-relaxed text-muted">
            {description}
          </p>

          
          <ul className="depth-sm mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="
                  rounded-full
                  bg-accent/10
                  px-3 py-1
                  text-xs text-accent
                "
              >
                {tag}
              </li>
            ))}
          </ul>

         
          <div className="depth-md mt-6 flex flex-wrap gap-4 text-sm font-medium">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${title} source code on GitHub`}
                className="
                  transition-colors
                  duration-300
                  hover:text-accent
                "
              >
                GitHub ↗
              </a>
            )}

            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${title} live demo`}
                className="
                  transition-colors
                  duration-300
                  hover:text-accent
                "
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>
      </article>
    </TiltCard>
  )
}

export default ProjectCard