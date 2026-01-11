'use client'

import { motion } from 'framer-motion'
import { AnimationProps } from '@/types'

export default function ScaleIn({ children, delay = 0, className = '' }: AnimationProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        ease: "easeOut",
        delay
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}