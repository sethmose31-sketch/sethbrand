"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { PortfolioStats } from "@/components/portfolio-stats"
import { CaseStudiesPortfolio } from "@/components/case-studies-portfolio"
import { PortfolioSkillsMatrix } from "@/components/portfolio-skills-matrix"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { X, ZoomIn, ExternalLink, Github } from "lucide-react"

interface PortfolioItem {
  id: number
  src: string
  title: string
  category: string
  description: string
  type: "design" | "web" | "marketing"
  industry?: string
  technologies?: string[]
  liveLink?: string
  githubLink?: string
  featured?: boolean
}

const basePortfolioItems: PortfolioItem[] = [
  {
    id: 1,
    src: "/pro_samples/heroesforher_campaign.webp",
    title: "Heroes For Her Campaign",
    category: "Social Campaign",
    description: "Empowerment campaign design for women's rights and equality, achieving 2.5M+ impressions",
    type: "design",
    industry: "Social Impact",
    featured: true,
  },
  {
    id: 2,
    src: "/pro_samples/wedding_card.webp",
    title: "Wedding Invitation Card",
    category: "Event Design",
    description: "Elegant wedding invitation with modern typography and custom illustrations",
    type: "design",
    industry: "Events",
  },
  {
    id: 3,
    src: "/pro_samples/wedding_poster.webp",
    title: "Wedding Poster",
    category: "Event Design",
    description: "Beautiful wedding announcement poster design with luxe aesthetics",
    type: "design",
    industry: "Events",
  },
  {
    id: 4,
    src: "/pro_samples/agosti.webp",
    title: "Agosti Design",
    category: "Brand Identity",
    description: "Creative brand identity and visual design system for luxury brand",
    type: "design",
    industry: "Luxury Retail",
    featured: true,
  },
  {
    id: 5,
    src: "/pro_samples/thankyou.webp",
    title: "Thank You Card",
    category: "Greeting Card",
    description: "Appreciation card with heartfelt design elements and premium finish",
    type: "design",
    industry: "Marketing",
  },
  {
    id: 6,
    src: "/pro_samples/mm.webp",
    title: "MM Design",
    category: "Graphics",
    description: "Creative graphic design showcase with modern color palette",
    type: "design",
    industry: "Creative",
  },
  {
    id: 7,
    src: "/pro_samples/36.webp",
    title: "Design Sample 36",
    category: "Creative Work",
    description: "Professional design work showcase with innovative approach",
    type: "design",
    industry: "Creative",
  },
  {
    id: 8,
    src: "/pro_samples/38.webp",
    title: "Design Sample 38",
    category: "Creative Work",
    description: "Innovative design solution with modern aesthetics",
    type: "design",
    industry: "Creative",
  },
  {
    id: 9,
    src: "/pro_samples/39.webp",
    title: "Design Sample 39",
    category: "Creative Work",
    description: "Modern design approach showcasing creative excellence",
    type: "design",
    industry: "Creative",
  },
]

const webProjects: PortfolioItem[] = [
  {
    id: 100,
    src: "/projects/ecommerce.webp",
    title: "E-Commerce Platform",
    category: "Web Development",
    description: "Full-stack e-commerce platform with 350% revenue increase",
    type: "web",
    industry: "Retail",
    technologies: ["Next.js", "React", "PostgreSQL", "Stripe"],
    liveLink: "https://example.com",
    githubLink: "https://github.com",
    featured: true,
  },
  {
    id: 101,
    src: "/projects/saas.webp",
    title: "Project Management SaaS",
    category: "Web Development",
    description: "Scalable SaaS platform with real-time collaboration features",
    type: "web",
    industry: "B2B SaaS",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    liveLink: "https://example.com",
    featured: true,
  },
  {
    id: 102,
    src: "/projects/startup.webp",
    title: "Startup Landing Page",
    category: "Web Development",
    description: "High-converting landing page for tech startup (2.8% conversion rate)",
    type: "web",
    industry: "Startup",
    technologies: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveLink: "https://example.com",
  },
  {
    id: 103,
    src: "/projects/portfolio.webp",
    title: "Creative Agency Portfolio",
    category: "Web Development",
    description: "Responsive portfolio website showcasing digital agency work",
    type: "web",
    industry: "Creative",
    technologies: ["React", "Tailwind CSS", "CMS"],
    liveLink: "https://example.com",
  },
  {
    id: 104,
    src: "/projects/analytics.webp",
    title: "Analytics Dashboard",
    category: "Web Development",
    description: "Custom analytics dashboard with real-time data visualization",
    type: "web",
    industry: "B2B",
    technologies: ["React", "Chart.js", "Node.js", "PostgreSQL"],
    liveLink: "https://example.com",
  },
  {
    id: 105,
    src: "/projects/healthcare.webp",
    title: "Healthcare Portal",
    category: "Web Development",
    description: "HIPAA-compliant healthcare management system",
    type: "web",
    industry: "Healthcare",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "AWS"],
    liveLink: "https://example.com",
  },
]

const squarePosterFiles = [
  "Chemiluminescence",
  "Choirtraining",
  "ChurchService",
  "Marketing",
  "Sermon",
  "Speakerposter",
  "baby warmer baby incubator offer",
  "blood sugarmachinemarketing",
  "choirtrainingposter",
  "easterposter",
  "electrolyte analyzer",
  "fetal dopler",
  "hospital furniture",
  "infusion pump",
  "kidney day",
  "labequipment",
  "locations",
  "marketingemergencyresponsepackage",
  "marketingsteamsterilizer",
  "newmonthposter",
  "ultrasound machine",
  "ultrasound_marketing",
  "vespersposter",
]

const toTitle = (name: string) =>
  name
    .replace(/_/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase())

const posterItems = squarePosterFiles.map((fileName, index) => ({
  id: basePortfolioItems.length + webProjects.length + index + 1,
  src: `/moreposterssquareall/${fileName}.webp`,
  title: toTitle(fileName),
  category: "Poster",
  description: "Professional poster design",
  type: "design" as const,
  industry: "Graphics",
}))

const allPortfolioItems = [...basePortfolioItems, ...webProjects, ...posterItems]

const portfolioTypes = ["All", "Design Work", "Web Projects", "Marketing Campaigns"]
const industries = ["All Industries", "Retail", "B2B SaaS", "Creative", "Healthcare", "Events", "Social Impact", "Startup"]

export default function PortfolioPage() {
  const [selectedPortfolioType, setSelectedPortfolioType] = useState("All")
  const [selectedIndustry, setSelectedIndustry] = useState("All Industries")
  const [lightboxImage, setLightboxImage] = useState<PortfolioItem | null>(null)

  const filteredItems = allPortfolioItems.filter((item) => {
    let typeMatch = true
    let industryMatch = true

    if (selectedPortfolioType !== "All") {
      if (selectedPortfolioType === "Design Work") {
        typeMatch = item.type === "design"
      } else if (selectedPortfolioType === "Web Projects") {
        typeMatch = item.type === "web"
      } else if (selectedPortfolioType === "Marketing Campaigns") {
        typeMatch = item.type === "marketing"
      }
    }

    if (selectedIndustry !== "All Industries") {
      industryMatch = item.industry === selectedIndustry
    }

    return typeMatch && industryMatch
  })

  const currentImageIndex = filteredItems.findIndex((item) => item.id === lightboxImage?.id)
  const nextImage =
    currentImageIndex !== -1 && currentImageIndex < filteredItems.length - 1
      ? filteredItems[currentImageIndex + 1]
      : null
  const prevImage = currentImageIndex > 0 ? filteredItems[currentImageIndex - 1] : null

  const handleNextImage = () => {
    if (nextImage) setLightboxImage(nextImage)
  }

  const handlePrevImage = () => {
    if (prevImage) setLightboxImage(prevImage)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-background via-muted/30 to-background dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navigation />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-12 sm:mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground">
            My Work <span className="bg-gradient-to-r from-[#009688] via-[#673AB7] to-[#2196F3] bg-clip-text text-transparent">& Impact</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive portfolio showcasing web development, graphic design, and digital marketing expertise across multiple industries
          </p>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </motion.div>

        {/* Portfolio Stats Section */}
        <PortfolioStats />

        {/* Case Studies Section */}
        <CaseStudiesPortfolio />

        {/* Skills Matrix Section */}
        <PortfolioSkillsMatrix />

        {/* Gallery Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12 space-y-4"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Complete Portfolio <span className="bg-gradient-to-r from-[#009688] via-[#673AB7] to-[#2196F3] bg-clip-text text-transparent">Gallery</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Browse through all projects, design work, and campaigns
          </p>
        </motion.div>

        {/* Portfolio Type Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-6"
        >
          {portfolioTypes.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedPortfolioType(type)}
              className={`
                px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap
                ${selectedPortfolioType === type
                  ? "bg-gradient-to-r from-[#009688] to-[#673AB7] text-white shadow-lg shadow-primary/30"
                  : "bg-card hover:bg-card/80 text-muted-foreground hover:text-foreground border border-border"
                }
              `}
            >
              {type}
            </button>
          ))}
        </motion.div>

        {/* Industry Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12"
        >
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setSelectedIndustry(industry)}
              className={`
                px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 whitespace-nowrap
                ${selectedIndustry === industry
                  ? "bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30"
                  : "bg-card hover:bg-card/80 text-muted-foreground hover:text-foreground border border-border"
                }
              `}
            >
              {industry}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-card border border-border hover:border-primary/50 transition-all duration-300 cursor-pointer"
              onClick={() => setLightboxImage(item)}
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/80 text-white rounded-full">
                      {item.category}
                    </span>
                    {item.featured && (
                      <span className="inline-block px-3 py-1 text-xs font-medium bg-yellow-500/80 text-white rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-300 line-clamp-2">{item.description}</p>
                </div>
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-5 h-5 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
            <p className="text-muted-foreground text-lg">No projects found in this category</p>
          </motion.div>
        )}
      </div>

      {/* Enhanced Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors z-10"
              onClick={() => setLightboxImage(null)}
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Section */}
              <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  className="w-full h-auto max-h-[70vh] object-contain"
                />
              </div>

              {/* Navigation Arrows */}
              {prevImage && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePrevImage()
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Previous project"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {nextImage && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNextImage()
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors"
                  aria-label="Next project"
                >
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}

              {/* Information Section */}
              <div className="mt-6 text-center space-y-4">
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="inline-block px-4 py-1.5 text-sm font-medium bg-primary/80 text-white rounded-full">
                    {lightboxImage.category}
                  </span>
                  {lightboxImage.industry && (
                    <span className="inline-block px-4 py-1.5 text-sm font-medium bg-purple-500/80 text-white rounded-full">
                      {lightboxImage.industry}
                    </span>
                  )}
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">{lightboxImage.title}</h2>
                  <p className="text-gray-300 mb-4">{lightboxImage.description}</p>
                </div>

                {/* Technologies */}
                {lightboxImage.technologies && lightboxImage.technologies.length > 0 && (
                  <div className="flex flex-wrap justify-center gap-2">
                    {lightboxImage.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 text-xs font-medium bg-white/10 text-white rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}

                {/* Links */}
                <div className="flex flex-wrap justify-center gap-3">
                  {lightboxImage.liveLink && (
                    <a
                      href={lightboxImage.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-white rounded-lg transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View Live
                    </a>
                  )}
                  {lightboxImage.githubLink && (
                    <a
                      href={lightboxImage.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
