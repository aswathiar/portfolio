import SectionHeading from './SectionHeading.jsx'
import ScrollReveal from './ScrollReveal.jsx'
import TiltCard from './TiltCard.jsx'
import { MailIcon, GithubIcon, LinkedinIcon } from './Icons.jsx'


const EMAIL = 'aswathyar53@gmail.com'
const GITHUB_URL = 'https://github.com/aswathiar'
const LINKEDIN_URL = 'https://www.linkedin.com/in/aswathyar2005/'

const links = [
  {
    label: 'GitHub',
    href: GITHUB_URL,
    Icon: GithubIcon,
  },
  {
    label: 'LinkedIn',
    href: LINKEDIN_URL,
    Icon: LinkedinIcon,
  },
]

function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 py-24"
    >
     
      <ScrollReveal>
        <SectionHeading
          title="Contact"
          subtitle="I'm open to frontend and MERN developer opportunities. Feel free to reach out."
        />
      </ScrollReveal>

     
      <ScrollReveal delay={0.1}>
        <TiltCard
          maxTilt={4}
          scale={1.008}
          glareOpacity={0.14}
          className="rounded-2xl"
        >
          <div
            className="
              preserve-3d
              rounded-2xl
              border border-white/10
              bg-surface
              p-8
              text-center
              transition-colors
              duration-300
              hover:border-accent/40
              hover:shadow-[0_24px_48px_-14px_rgba(72,166,166,0.18)]
              md:p-12
            "
          >
            <h3 className="depth-md text-2xl font-semibold">
              Let's work together
            </h3>

            <p className="depth-sm mx-auto mt-3 max-w-xl text-muted">
              Have a question, an opportunity or just want to
              say hello? Send me an email and I'll get back
              to you as soon as I can.
            </p>

            
            <a
              href={`mailto:${EMAIL}`}
              className="
                depth-md
                mt-8
                inline-flex
                items-center
                gap-2
                rounded-lg
                bg-accent
                px-6 py-3
                font-semibold
                text-bg
                shadow-[0_6px_0_rgba(50,125,125,0.6),0_12px_24px_rgba(72,166,166,0.22)]
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:shadow-[0_8px_0_rgba(50,125,125,0.65),0_18px_30px_rgba(72,166,166,0.3)]
                active:translate-y-1
                motion-reduce:transform-none
                motion-reduce:transition-none
              "
            >
              <MailIcon />
              Email Me
            </a>

          
            <ul className="depth-sm mt-8 flex flex-wrap justify-center gap-4">
              {links.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-lg
                      border border-white/10
                      bg-bg/40
                      px-4 py-2
                      text-sm
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-accent
                      hover:text-accent
                      hover:shadow-lg
                      hover:shadow-accent/10
                      motion-reduce:transform-none
                      motion-reduce:transition-none
                    "
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </TiltCard>
      </ScrollReveal>
    </section>
  )
}

export default Contact