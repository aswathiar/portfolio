import SectionHeading from './SectionHeading.jsx'
import ScrollReveal from './ScrollReveal.jsx'
import TiltCard from './TiltCard.jsx'
import { education } from '../data/education.js'

function Education() {
  return (
    <section
      id="education"
      className="mx-auto max-w-6xl px-6 py-24"
    >

      <ScrollReveal>
        <SectionHeading
          title="Education & Training"
          subtitle="My academic background and current learning."
        />
      </ScrollReveal>


      <ol className="relative ml-3 border-l border-white/10">
        {education.map((item, index) => (
          <li
            key={item.id}
            className="relative mb-10 ml-8 last:mb-0"
          >

            <span
              className="
                absolute
                -left-[41px]
                top-1.5
                h-4 w-4
                rounded-full
                border-4 border-bg
                bg-accent
              "
              aria-hidden="true"
            />


            <ScrollReveal delay={index * 0.15}>
              <TiltCard
                maxTilt={5}
                glareOpacity={0.12}
                className="rounded-2xl"
              >
                <div
                  className="
                    preserve-3d
                    rounded-2xl
                    border border-white/10
                    bg-surface
                    p-6
                    transition-colors
                    duration-300
                    ease-out
                    hover:border-accent/50
                    hover:shadow-[0_20px_40px_-14px_rgba(72,166,166,0.18)]
                    motion-reduce:transition-none
                  "
                >
                  <p className="depth-sm text-xs font-medium uppercase tracking-wide text-accent">
                    {item.period}
                  </p>

                  <h3 className="depth-md mt-2 text-lg font-semibold">
                    {item.title}
                  </h3>

                  <p className="depth-sm text-sm text-muted">
                    {item.institution}
                  </p>

                  <p className="depth-sm mt-3 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs text-accent">
                    {item.status}
                  </p>

                  <p className="depth-sm mt-4 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </TiltCard>
            </ScrollReveal>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Education