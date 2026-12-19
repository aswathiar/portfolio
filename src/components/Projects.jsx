import SectionHeading from './SectionHeading.jsx'
import ProjectCard from './ProjectCard.jsx'
import ScrollReveal from './ScrollReveal.jsx'
import { projects } from '../data/projects.js'

function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      
      <ScrollReveal>
        <SectionHeading
          title="Projects"
          subtitle="A selection of things I've built while learning and practising."
        />
      </ScrollReveal>

      
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.id}
            delay={Math.min(index * 0.1, 0.3)}
            className={
              project.featured
                ? 'md:col-span-2'
                : ''
            }
          >
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}

export default Projects