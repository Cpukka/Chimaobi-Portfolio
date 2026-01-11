'use client'

import { motion } from 'framer-motion'
import { AnimationProps } from '@/types'

export default function StaggerContainer({ children, className = '' }: AnimationProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.2
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}