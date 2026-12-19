import SectionHeading from './SectionHeading.jsx'
import ScrollReveal from './ScrollReveal.jsx'
import TiltCard from './TiltCard.jsx'


const quickFacts = [
  {
    label: 'Location',
    value: 'Kerala, India',
  },
  {
    label: 'Focus',
    value: 'Frontend / React & MERN',
  },
  {
    label: 'Education',
    value: 'Diploma, Computer Hardware Engineering (CGPA 8.54)',
  },
  {
    label: 'Training',
    value: 'MERN Stack, Luminar Technolab (ongoing)',
  },
  {
    label: 'Availability',
    value: 'Open to frontend / MERN roles',
  },
]

function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 py-24"
    >
      
      <ScrollReveal>
        <SectionHeading
          title="About Me"
          subtitle="A little about my background and what I'm working towards."
        />
      </ScrollReveal>

      <div className="grid items-start gap-10 md:grid-cols-5">

       
        <ScrollReveal
          className="md:col-span-3"
          delay={0.1}
        >
          <div className="space-y-4 leading-relaxed text-muted">

            <p>
              I'm a MEARN Stack Developer with a Diploma in
              Computer Hardware Engineering (SBTE Kerala,
              final CGPA 8.54) and hands-on training in
              full-stack web development at Luminar Technolab.
            </p>

            <p>
              I enjoy building responsive, user-friendly
              interfaces with React and Tailwind CSS, and
              I'm growing my skills on the backend with
              Node.js, Express and MongoDB. I care about
              clean code, thoughtful design and continuous
              learning.
            </p>

            <p>
              I'm looking for an opportunity to contribute
              to a team building modern web products, and
              to keep learning from experienced developers.
            </p>

          </div>
        </ScrollReveal>

       
        <ScrollReveal
          className="md:col-span-2"
          delay={0.2}
        >
          <TiltCard
            maxTilt={8}
            glareOpacity={0.15}
            className="rounded-2xl"
          >
            <aside className="preserve-3d rounded-2xl border border-white/10 bg-surface p-6 transition-colors duration-300 hover:border-accent/40 hover:shadow-[0_20px_40px_-14px_rgba(72,166,166,0.18)]">

              <img
                src="/images/aswathy.jpg"
                alt="Portrait of Aswathy A R"
                loading="lazy"
                decoding="async"
                width="128"
                height="128"
                className="depth-md mx-auto mb-6 h-32 w-32 rounded-full border-2 border-accent object-cover object-[50%_30%] shadow-[0_12px_28px_rgba(0,0,0,0.35)]"
              />

              <h3 className="depth-md mb-4 text-lg font-semibold">
                Quick Facts
              </h3>

              <dl className="depth-sm space-y-4">

                {quickFacts.map((fact) => (
                  <div key={fact.label}>

                    <dt className="text-xs uppercase tracking-wide text-accent">
                      {fact.label}
                    </dt>

                    <dd className="mt-1 text-sm">
                      {fact.value}
                    </dd>

                  </div>
                ))}

              </dl>

            </aside>
          </TiltCard>
        </ScrollReveal>

      </div>
    </section>
  )
}

export default About