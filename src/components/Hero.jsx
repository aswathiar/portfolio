import { Suspense, lazy, useRef } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'


const HeroScene = lazy(() => import('./HeroScene.jsx'))

const PARALLAX_SPRING = {
  stiffness: 140,
  damping: 20,
  mass: 0.7,
}

function Hero() {
  const shouldReduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, PARALLAX_SPRING)
  const smoothY = useSpring(pointerY, PARALLAX_SPRING)

  const stageRotateX = useTransform(smoothY, [-0.5, 0.5], [8, -8])
  const stageRotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10])
  const textShiftX = useTransform(smoothX, [-0.5, 0.5], [-6, 6])
  const textShiftY = useTransform(smoothY, [-0.5, 0.5], [-5, 5])
  const glowShiftX = useTransform(smoothX, [-0.5, 0.5], [20, -20])
  const glowShiftY = useTransform(smoothY, [-0.5, 0.5], [16, -16])

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return
    const rect = sectionRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return

    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5

    pointerX.set(nx)
    pointerY.set(ny)
    pointerRef.current.x = nx
    pointerRef.current.y = ny
  }

  const handlePointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
    pointerRef.current.x = 0
    pointerRef.current.y = 0
  }

 
  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion
      ? false
      : { opacity: 0, y: 25 },

    animate: {
      opacity: 1,
      y: 0,
    },

    transition: {
      duration: shouldReduceMotion ? 0 : 0.6,
      delay: shouldReduceMotion ? 0 : delay,
      ease: 'easeOut',
    },
  })

  return (
    <section
      ref={sectionRef}
      id="home"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-x-clip"
    >
     
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] overflow-hidden opacity-60"
      >
        <div className="hero-grid-3d h-full w-full" />
      </div>

      
      <motion.div
        aria-hidden="true"
        style={
          shouldReduceMotion
            ? undefined
            : { x: glowShiftX, y: glowShiftY }
        }
        className="pointer-events-none absolute right-[12%] top-1/4 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-12 px-6 pt-24 pb-16 md:flex-row md:justify-between">
       
        <motion.div
          style={
            shouldReduceMotion
              ? undefined
              : { x: textShiftX, y: textShiftY }
          }
          className="max-w-xl text-center md:text-left"
        >
        
          <motion.span
            {...fadeUp(0.1)}
            className="inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-accent shadow-[0_0_24px_rgba(72,166,166,0.14)]"
          >
            Open to Frontend / MERN Developer roles
          </motion.span>

          
          <motion.p
            {...fadeUp(0.2)}
            className="mt-6 text-muted"
          >
            Hi, I'm
          </motion.p>

        
          <motion.h1
            {...fadeUp(0.3)}
            className="mt-1 text-4xl font-bold sm:text-5xl"
          >
            Aswathy <span className="text-accent">A R</span>
          </motion.h1>

         
          <motion.h2
            {...fadeUp(0.4)}
            className="mt-3 text-xl font-medium text-muted sm:text-2xl"
          >
            MEARN Stack Developer
          </motion.h2>

          
          <motion.p
            {...fadeUp(0.5)}
            className="mt-5 leading-relaxed text-muted"
          >
            I build responsive, user-friendly web applications
            with React, JavaScript and Tailwind CSS, and I'm
            growing my full-stack skills with Node.js, Express
            and MongoDB. I turn ideas into clean, maintainable
            interfaces and keep learning to deliver better
            digital experiences.
          </motion.p>

       
          <motion.div
            {...fadeUp(0.6)}
            className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start"
          >
            <a
              href="#projects"
              className="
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
                active:shadow-[0_2px_0_rgba(50,125,125,0.55),0_6px_12px_rgba(72,166,166,0.18)]
                motion-reduce:transform-none
                motion-reduce:transition-none
              "
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="
                rounded-lg
                border border-white/20
                bg-surface/60
                px-6 py-3
                font-semibold
                shadow-[0_6px_0_rgba(255,255,255,0.06)]
                backdrop-blur-xs
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:border-accent
                hover:text-accent
                hover:shadow-[0_8px_0_rgba(72,166,166,0.28),0_14px_26px_rgba(72,166,166,0.14)]
                active:translate-y-1
                active:shadow-[0_2px_0_rgba(72,166,166,0.22)]
                motion-reduce:transform-none
                motion-reduce:transition-none
              "
            >
              Contact Me
            </a>
          </motion.div>

       
          <motion.a
            {...fadeUp(0.7)}
            href="/resume.pdf"
            download
            className="mt-6 inline-block text-sm text-muted underline-offset-4 transition hover:text-accent hover:underline"
          >
            Download Resume
          </motion.a>
        </motion.div>

       
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, scale: 0.92 }
          }
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.8,
            delay: shouldReduceMotion ? 0 : 0.3,
            ease: 'easeOut',
          }}
          className="perspective-1000 relative w-full max-w-sm"
        >
         
          <Suspense fallback={null}>
            <HeroScene
              pointerRef={pointerRef}
              reducedMotion={Boolean(shouldReduceMotion)}
            />
          </Suspense>

          <motion.div
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX: stageRotateX,
                    rotateY: stageRotateY,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative mx-auto flex items-center justify-center will-change-transform"
          >
           
            <div
              className="absolute inset-8 rounded-full bg-accent/20 blur-3xl [transform:translateZ(-48px)]"
              aria-hidden="true"
            />

         
            <div className="portrait-float relative z-10 w-full [transform:translateZ(24px)]">
              <motion.img
                src="/images/aswathyy.png"
                alt="Portrait of Aswathy A R"
                width="561"
                height="701"
                fetchPriority="high"
                whileHover={
                  shouldReduceMotion ? {} : { scale: 1.03 }
                }
                transition={{
                  duration: 0.3,
                  ease: 'easeOut',
                }}
                className="
                  block
                  h-auto
                  w-full
                  object-contain
                  drop-shadow-[0_24px_32px_rgba(0,0,0,0.45)]
                "
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
