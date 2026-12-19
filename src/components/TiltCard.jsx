import { useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'

const SPRING_CONFIG = {
  stiffness: 240,
  damping: 22,
  mass: 0.6,
}

function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  perspective = 1000,
  glare = true,
  glareOpacity = 0.16,
  scale = 1.015,
}) {
  const cardRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)

  
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)

 
  const glareX = useMotionValue(50)
  const glareY = useMotionValue(50)

  const smoothX = useSpring(pointerX, SPRING_CONFIG)
  const smoothY = useSpring(pointerY, SPRING_CONFIG)
  const smoothGlareX = useSpring(glareX, { stiffness: 300, damping: 30 })
  const smoothGlareY = useSpring(glareY, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTilt, maxTilt])

  const glareBackground = useMotionTemplate`radial-gradient(380px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(72, 166, 166, ${glareOpacity}), transparent 65%)`

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return

    const relativeX = (event.clientX - rect.left) / rect.width
    const relativeY = (event.clientY - rect.top) / rect.height

    pointerX.set(relativeX - 0.5)
    pointerY.set(relativeY - 0.5)
    glareX.set(relativeX * 100)
    glareY.set(relativeY * 100)
  }

  const handlePointerEnter = (event) => {
    if (shouldReduceMotion || event.pointerType !== 'mouse') return
    setIsHovered(true)
  }

  const handlePointerLeave = () => {
    setIsHovered(false)
    pointerX.set(0)
    pointerY.set(0)
    glareX.set(50)
    glareY.set(50)
  }

  if (shouldReduceMotion) {
    return (
      <div className={`relative ${className}`}>
        {children}
      </div>
    )
  }

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      whileHover={{ scale }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      style={{
        transformPerspective: perspective,
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}

      
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <motion.div
            style={{ background: glareBackground }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="h-full w-full"
          />
        </div>
      )}
    </motion.div>
  )
}

export default TiltCard
