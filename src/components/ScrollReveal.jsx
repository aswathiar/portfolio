import { motion, useReducedMotion } from 'motion/react'

function ScrollReveal({
  children,
  className = '',
  delay = 0,
}) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 28, rotateX: 8, transformPerspective: 900 }
      }
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{
        once: false,
        amount: 0.15,
      }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : delay,
        ease: 'easeOut',
      }}
    >
      {children}
    </motion.div>
  )
}

export default ScrollReveal