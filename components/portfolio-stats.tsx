"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

interface StatProps {
  value: number
  label: string
  suffix?: string
  delay?: number
}

function AnimatedStat({ value, label, suffix = "", delay = 0 }: StatProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0
      const increment = value / 50
      const interval = setInterval(() => {
        current += increment
        if (current >= value) {
          setCount(value)
          clearInterval(interval)
        } else {
          setCount(Math.floor(current))
        }
      }, 20)
      return () => clearInterval(interval)
    }, delay * 100)

    return () => clearTimeout(timer)
  }, [value, delay])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay * 0.1 }}
      className="flex flex-col items-center"
    >
      <div className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary via-purple-500 to-blue-500 bg-clip-text text-transparent">
        {count.toLocaleString()}
        {suffix}
      </div>
      <p className="text-muted-foreground text-sm sm:text-base mt-2 text-center">
        {label}
      </p>
    </motion.div>
  )
}

export function PortfolioStats() {
  const stats = [
    { value: 50, label: "Projects Completed", suffix: "+" },
    { value: 10, label: "Industries Served", suffix: "+" },
    { value: 3.2, label: "Million User Impressions", suffix: "M+", isDecimal: true },
    { value: 48, label: "Avg Conversion Improvement", suffix: "%" },
  ]

  return (
    <section className="py-12 sm:py-16 mb-16 relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/5 via-purple-500/5 to-blue-500/5 rounded-3xl blur-3xl"></div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {stats.map((stat, index) => (
          <AnimatedStat
            key={index}
            value={stat.value}
            label={stat.label}
            suffix={stat.suffix}
            delay={index}
          />
        ))}
      </div>

      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  )
}
