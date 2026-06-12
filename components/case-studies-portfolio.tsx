"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"

interface CaseStudy {
  id: number
  title: string
  industry: string
  challenge: string
  solution: string
  technologies: string[]
  metrics: {
    label: string
    value: string
    improvement?: string
  }[]
  testimonial?: string
  testimonialAuthor?: string
  year: number
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "E-Commerce Platform Redesign",
    industry: "Retail",
    challenge: "A mid-sized online retailer was experiencing high cart abandonment rates (68%) and poor mobile conversion performance. The website was built on outdated technology and lacked modern UX patterns.",
    solution: "Complete redesign of the checkout flow, implemented responsive design principles, optimized images and performance. Added trust signals, simplified product discovery, and integrated analytics for real-time optimization.",
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Stripe"],
    metrics: [
      { label: "Conversion Rate", value: "3.2%", improvement: "+280%" },
      { label: "Cart Abandonment", value: "24%", improvement: "-67%" },
      { label: "Page Load Time", value: "1.2s", improvement: "-78%" },
      { label: "Monthly Revenue", value: "+$125K", improvement: "+350%" },
    ],
    testimonial:
      "Seth transformed our online presence completely. The new platform not only looks amazing but our sales increased by 350% in the first quarter.",
    testimonialAuthor: "Sarah Johnson, CEO - FastMart Kenya",
    year: 2024,
  },
  {
    id: 2,
    title: "SaaS Platform Growth Campaign",
    industry: "B2B SaaS",
    challenge: "A project management SaaS startup had only 500 active users and needed to scale quickly. Lacked cohesive brand identity and marketing strategy.",
    solution: "Developed comprehensive branding strategy, created high-converting landing pages, implemented SEO strategy, managed paid advertising campaigns, and built case study content.",
    technologies: ["Next.js", "Webflow", "Google Analytics", "HubSpot", "Figma"],
    metrics: [
      { label: "Monthly Traffic", value: "45K", improvement: "+900%" },
      { label: "Paid Conversions", value: "2.8%", improvement: "Industry Leading" },
      { label: "Free Trial Signups", value: "3,200", improvement: "+640%" },
      { label: "CAC Reduction", value: "$45", improvement: "-55%" },
    ],
    testimonial:
      "Working with Seth on our marketing strategy was a turning point. We went from struggling to get customers to managing a waitlist of 10,000+ users.",
    testimonialAuthor: "Mike Chen, Founder - ProjectFlow",
    year: 2023,
  },
  {
    id: 3,
    title: "Healthcare Organization SEO Campaign",
    industry: "Healthcare",
    challenge:
      "A leading healthcare organization had poor online visibility despite offering critical services. Ranking poorly for relevant health queries and losing patients to competitors.",
    solution: "Conducted comprehensive SEO audit, optimized on-page content, built authority through content marketing, implemented technical SEO improvements, and managed local SEO optimization.",
    technologies: ["SEMrush", "Ahrefs", "Google Search Console", "Figma", "WordPress"],
    metrics: [
      { label: "Organic Traffic", value: "285K", improvement: "+520%" },
      { label: "Top 10 Keywords", value: "127", improvement: "+890%" },
      { label: "Patient Inquiries", value: "+1,200/month", improvement: "+340%" },
      { label: "Ranking Position", value: "Avg #3", improvement: "Page 1 for 89% KW" },
    ],
    testimonial:
      "Seth's SEO strategy helped us become the go-to healthcare provider in our region. We're now receiving more patient inquiries than we can handle.",
    testimonialAuthor: "Dr. James Kariuki, Medical Director - Kenya Health Services",
    year: 2023,
  },
]

interface CaseStudyCardProps {
  caseStudy: CaseStudy
  index: number
}

function CaseStudyCard({ caseStudy, index }: CaseStudyCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors"
    >
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-6 sm:p-8 text-left hover:bg-card/50 transition-colors"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full">
                {caseStudy.industry}
              </span>
              <span className="text-xs text-muted-foreground">{caseStudy.year}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              {caseStudy.title}
            </h3>
            <p className="text-muted-foreground line-clamp-2">{caseStudy.challenge}</p>
          </div>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0"
          >
            <ChevronDown className="w-6 h-6 text-primary" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="border-t border-border px-6 sm:px-8 py-6 sm:py-8 space-y-6 bg-card/30"
          >
            {/* Challenge & Solution */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Challenge</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {caseStudy.challenge}
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Solution</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {caseStudy.solution}
                </p>
              </div>
            </div>

            {/* Technologies */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {caseStudy.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Metrics */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Results & Impact</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {caseStudy.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-gradient-to-br from-primary/5 to-purple-500/5 rounded-lg border border-primary/10"
                  >
                    <div className="text-xs text-muted-foreground mb-1">
                      {metric.label}
                    </div>
                    <div className="font-bold text-foreground">{metric.value}</div>
                    {metric.improvement && (
                      <div className="text-xs text-green-600 dark:text-green-400 mt-1">
                        {metric.improvement}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonial */}
            {caseStudy.testimonial && (
              <div className="p-4 bg-card border border-border rounded-lg">
                <p className="text-sm italic text-muted-foreground mb-2">
                  "{caseStudy.testimonial}"
                </p>
                <p className="text-xs font-semibold text-foreground">
                  — {caseStudy.testimonialAuthor}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function CaseStudiesPortfolio() {
  return (
    <section className="py-12 sm:py-16 mb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12 space-y-4"
      >
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
          Real Results. <span className="bg-gradient-to-r from-primary via-purple-500 to-blue-500 bg-clip-text text-transparent">Real Impact.</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Explore detailed case studies showcasing how I've helped businesses achieve measurable growth
        </p>
      </motion.div>

      <div className="space-y-4">
        {caseStudies.map((study, index) => (
          <CaseStudyCard key={study.id} caseStudy={study} index={index} />
        ))}
      </div>
    </section>
  )
}
