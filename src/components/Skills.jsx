import SectionHeading from './SectionHeading.jsx'
import SkillCard from './SkillCard.jsx'
import ScrollReveal from './ScrollReveal.jsx'
import { skillGroups } from '../data/skills.js'

function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-6 py-24"
    >
    
      <ScrollReveal>
        <SectionHeading
          title="Skills"
          subtitle="Technologies I work with. Skills marked Basic are ones I'm still building confidence in."
        />
      </ScrollReveal>

     
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, index) => (
          <ScrollReveal
            key={group.title}
            delay={index * 0.1}
            className="h-full"
          >
            <SkillCard
              title={group.title}
              skills={group.skills}
            />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

export default Skills