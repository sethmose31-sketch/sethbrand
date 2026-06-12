"use client"

import { motion } from "framer-motion"

interface SkillCategory {
  name: string
  icon: string
  skills: {
    name: string
    level: "Expert" | "Advanced" | "Proficient"
  }[]
}

const skillCategories: SkillCategory[] = [
  {
    name: "Web Development",
    icon: "💻",
    skills: [
      { name: "Next.js", level: "Expert" },
      { name: "React", level: "Expert" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Node.js", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Advanced" },
      { name: "REST APIs", level: "Expert" },
      { name: "GraphQL", level: "Proficient" },
      { name: "Web Performance", level: "Advanced" },
    ],
  },
  {
    name: "Digital Marketing",
    icon: "📊",
    skills: [
      { name: "SEO Optimization", level: "Expert" },
      { name: "SEM & PPC", level: "Advanced" },
      { name: "Content Marketing", level: "Expert" },
      { name: "Social Media Marketing", level: "Advanced" },
      { name: "Email Marketing", level: "Proficient" },
      { name: "Analytics & Reporting", level: "Expert" },
      { name: "Conversion Optimization", level: "Advanced" },
      { name: "Growth Strategy", level: "Expert" },
      { name: "A/B Testing", level: "Advanced" },
      { name: "Marketing Automation", level: "Proficient" },
    ],
  },
  {
    name: "Design & UI/UX",
    icon: "🎨",
    skills: [
      { name: "Figma", level: "Expert" },
      { name: "UI Design", level: "Expert" },
      { name: "UX Design", level: "Advanced" },
      { name: "Graphic Design", level: "Expert" },
      { name: "Adobe Creative Suite", level: "Advanced" },
      { name: "Brand Identity", level: "Advanced" },
      { name: "Prototyping", level: "Advanced" },
      { name: "Design Systems", level: "Proficient" },
      { name: "Responsive Design", level: "Expert" },
      { name: "Accessibility (WCAG)", level: "Proficient" },
    ],
  },
  {
    name: "Tools & Platforms",
    icon: "⚙️",
    skills: [
      { name: "Google Analytics", level: "Expert" },
      { name: "SEMrush", level: "Advanced" },
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Vercel", level: "Advanced" },
      { name: "Stripe", level: "Advanced" },
      { name: "Airtable", level: "Proficient" },
      { name: "Zapier", level: "Proficient" },
      { name: "Google Search Console", level: "Expert" },
      { name: "Notion", level: "Advanced" },
      { name: "Webpack & Vite", level: "Proficient" },
    ],
  },
]

function getLevelColor(level: string) {
  switch (level) {
    case "Expert":
      return "from-green-500/20 to-green-600/20 border-green-500/40 text-green-700 dark:text-green-300"
    case "Advanced":
      return "from-blue-500/20 to-blue-600/20 border-blue-500/40 text-blue-700 dark:text-blue-300"
    case "Proficient":
      return "from-purple-500/20 to-purple-600/20 border-purple-500/40 text-purple-700 dark:text-purple-300"
    default:
      return ""
  }
}

function getLevelWidth(level: string) {
  switch (level) {
    case "Expert":
      return "w-[95%]"
    case "Advanced":
      return "w-[75%]"
    case "Proficient":
      return "w-[50%]"
    default:
      return "w-0"
  }
}

export function PortfolioSkillsMatrix() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="py-12 sm:py-16 mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 space-y-4"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Skills & <span className="bg-gradient-to-r from-primary via-purple-500 to-blue-500 bg-clip-text text-transparent">Expertise</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Full-stack expertise across web development, digital marketing, design, and modern tooling
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid md:grid-cols-2 gap-8 lg:gap-10"
      >
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            variants={itemVariants}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{category.icon}</span>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                {category.name}
              </h3>
            </div>

            <div className="space-y-4">
              {category.skills.map((skill, skillIdx) => (
                <motion.div
                  key={skillIdx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (idx * 0.2) + (skillIdx * 0.05) }}
                  className="space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sm text-foreground">
                      {skill.name}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full bg-gradient-to-r border ${getLevelColor(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r from-primary to-purple-500 ${getLevelWidth(
                        skill.level
                      )}`}
                      initial={{ width: 0 }}
                      animate={{ width: getLevelWidth(skill.level) }}
                      transition={{ duration: 0.8, delay: (idx * 0.2) + (skillIdx * 0.05) + 0.2 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 p-6 bg-card rounded-2xl border border-border"
      >
        <h4 className="font-semibold text-foreground mb-4">Proficiency Levels</h4>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-500 to-green-600"></div>
            <span className="text-sm text-muted-foreground">
              <strong>Expert:</strong> Deep knowledge & extensive experience
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-600"></div>
            <span className="text-sm text-muted-foreground">
              <strong>Advanced:</strong> Strong proficiency & regular use
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-purple-600"></div>
            <span className="text-sm text-muted-foreground">
              <strong>Proficient:</strong> Solid understanding & practical skills
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
