// Dotted version of the Magic UI Scroll Progress: a 2px line of dots in the accent colour,
// matching the reading-progress line on note pages (the registry default is a gradient). It is
// revealed with clip-path, not scaleX, so the dots keep their size as the line grows.
"use client"

import { motion, useScroll, useTransform, type MotionProps } from "motion/react"

import { cn } from "@/lib/utils"

interface ScrollProgressProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  keyof MotionProps
> {
  /** Ref to the root element. */
  ref?: React.Ref<HTMLDivElement>
}

export function ScrollProgress({
  className,
  ref,
  ...props
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll()
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`)

  return (
    <motion.div
      ref={ref}
      className={cn(
        "dotted-progress pointer-events-none fixed inset-x-0 top-0 z-50",
        className
      )}
      style={{
        clipPath,
      }}
      {...props}
    />
  )
}
