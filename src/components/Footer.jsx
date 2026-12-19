import ScrollReveal from './ScrollReveal.jsx'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 py-8">
      <div className="mx-auto max-w-6xl px-6">

        <ScrollReveal>
          <div
            className="
              flex
              flex-col
              items-center
              justify-between
              gap-2
              text-sm
              text-muted
              sm:flex-row
            "
          >
            <p>
              © {year} Aswathy A R. All rights reserved.
            </p>

            <p>
              Built with React and Tailwind CSS
            </p>
          </div>
        </ScrollReveal>

      </div>
    </footer>
  )
}

export default Footer