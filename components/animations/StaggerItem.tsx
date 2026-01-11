'use client'

import { motion } from 'framer-motion'
import { AnimationProps } from '@/types'

export default function StaggerItem({ children, className = '' }: AnimationProps) {
  return (
    <motion.div
      variants={{
        hidden: { y: 20, opacity: 0 },
        visible: {
          y: 0,
          opacity: 1,
          transition: {
            duration: 0.5
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}