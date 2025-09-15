"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface TextEffectProps {
  children: ReactNode
  per?: "word" | "char"
  preset?: "fade" | "slide" | "scale"
  delay?: number
  className?: string
}

export function TextEffect({ children, per = "word", preset = "fade", delay = 0, className = "" }: TextEffectProps) {
  const text = typeof children === "string" ? children : ""

  const getVariants = () => {
    switch (preset) {
      case "slide":
        return {
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }
      case "scale":
        return {
          hidden: { opacity: 0, scale: 0.8 },
          visible: { opacity: 1, scale: 1 },
        }
      default:
        return {
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }
    }
  }

  const variants = getVariants()

  if (per === "char") {
    return (
      <motion.div className={className}>
        {text.split("").map((char, i) => (
          <motion.span
            key={i}
            initial="hidden"
            animate="visible"
            variants={variants}
            transition={{ duration: 0.5, delay: delay + i * 0.05 }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </motion.div>
    )
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={variants}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}
