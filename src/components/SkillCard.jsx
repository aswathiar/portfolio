import TiltCard from './TiltCard.jsx'

function SkillCard({ title, skills }) {
  return (
    <TiltCard
      maxTilt={9}
      glareOpacity={0.14}
      className="h-full rounded-2xl"
    >
      <div
        className="
          preserve-3d
          h-full
          rounded-2xl
          border border-white/10
          bg-surface
          p-6
          transition-colors
          duration-300
          ease-out
          hover:border-accent/50
          hover:shadow-[0_20px_40px_-14px_rgba(72,166,166,0.2)]
          motion-reduce:transition-none
        "
      >
        <h3 className="depth-md mb-4 text-lg font-semibold">
          {title}
        </h3>

        <ul className="depth-sm flex flex-wrap gap-2">
          {skills.map((skill) => (
            <li
              key={skill.name}
              className="
                rounded-full
                border border-white/10
                bg-bg
                px-3 py-1
                text-sm
                transition-colors
                duration-300
                hover:border-accent/40
                motion-reduce:transition-none
              "
            >
              {skill.name}

              {skill.level === 'basic' && (
                <span className="ml-2 text-xs text-accent">
                  Basic
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </TiltCard>
  )
}

export default SkillCard