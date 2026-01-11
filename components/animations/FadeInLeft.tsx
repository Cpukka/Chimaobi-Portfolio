'use client'

import { motion } from 'framer-motion'
import { AnimationProps } from '@/types'

export default function FadeInLeft({ children, delay = 0, className = '' }: AnimationProps) {
  return (
    <motion.div
      initial={{ x: -60, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
        delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}