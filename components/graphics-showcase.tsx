"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

const graphicsItems = [
  {
    type: "Social Campaign",
    title: "Heroes For Her Campaign",
    image: "/pro_samples/heroesforher_campaign.webp",
  },
  {
    type: "Event Design",
    title: "Wedding Invitation Card",
    image: "/pro_samples/wedding_card.webp",
  },
  {
    type: "Event Design",
    title: "Wedding Poster",
    image: "/pro_samples/wedding_poster.webp",
  },
  {
    type: "Brand Identity",
    title: "Agosti Design",
    image: "/pro_samples/agosti.webp",
  },
  {
    type: "Greeting Card",
    title: "Thank You Card",
    image: "/pro_samples/thankyou.webp",
  },
  {
    type: "Graphics",
    title: "MM Design",
    image: "/pro_samples/mm.webp",
  },
  {
    type: "Creative Work",
    title: "Design Sample 36",
    image: "/pro_samples/36.webp",
  },
  {
    type: "Creative Work",
    title: "Design Sample 38",
    image: "/pro_samples/38.webp",
  },
  {
    type: "Creative Work",
    title: "Design Sample 39",
    image: "/pro_samples/39.webp",
  },
  {
    type: "Poster",
    title: "Chemiluminescence",
    image: "/moreposterssquareall/Chemiluminescence.webp",
  },
  {
    type: "Poster",
    title: "Choir Training",
    image: "/moreposterssquareall/Choirtraining.webp",
  },
  {
    type: "Poster",
    title: "Church Service",
    image: "/moreposterssquareall/ChurchService.webp",
  },
  {
    type: "Poster",
    title: "Marketing",
    image: "/moreposterssquareall/Marketing.webp",
  },
  {
    type: "Poster",
    title: "Sermon",
    image: "/moreposterssquareall/Sermon.webp",
  },
  {
    type: "Poster",
    title: "Speaker Poster",
    image: "/moreposterssquareall/Speakerposter.webp",
  },
  {
    type: "Poster",
    title: "Baby Warmer & Incubator Offer",
    image: "/moreposterssquareall/baby warmer baby incubator offer.webp",
  },
  {
    type: "Poster",
    title: "Blood Sugar Machine Marketing",
    image: "/moreposterssquareall/blood sugarmachinemarketing.webp",
  },
  {
    type: "Poster",
    title: "Choir Training Poster",
    image: "/moreposterssquareall/choirtrainingposter.webp",
  },
  {
    type: "Poster",
    title: "Easter Poster",
    image: "/moreposterssquareall/easterposter.webp",
  },
  {
    type: "Poster",
    title: "Electrolyte Analyzer",
    image: "/moreposterssquareall/electrolyte analyzer.webp",
  },
  {
    type: "Poster",
    title: "Fetal Dopler",
    image: "/moreposterssquareall/fetal dopler.webp",
  },
  {
    type: "Poster",
    title: "Hospital Furniture",
    image: "/moreposterssquareall/hospital furniture.webp",
  },
  {
    type: "Poster",
    title: "Infusion Pump",
    image: "/moreposterssquareall/infusion pump.webp",
  },
  {
    type: "Poster",
    title: "Kidney Day",
    image: "/moreposterssquareall/kidney day.webp",
  },
  {
    type: "Poster",
    title: "Lab Equipment",
    image: "/moreposterssquareall/labequipment.webp",
  },
  {
    type: "Poster",
    title: "Locations",
    image: "/moreposterssquareall/locations.webp",
  },
  {
    type: "Poster",
    title: "Emergency Response Package",
    image: "/moreposterssquareall/marketingemergencyresponsepackage.webp",
  },
  {
    type: "Poster",
    title: "Steam Sterilizer Marketing",
    image: "/moreposterssquareall/marketingsteamsterilizer.webp",
  },
  {
    type: "Poster",
    title: "New Month Poster",
    image: "/moreposterssquareall/newmonthposter.webp",
  },
  {
    type: "Poster",
    title: "Ultrasound Machine",
    image: "/moreposterssquareall/ultrasound machine.webp",
  },
  {
    type: "Poster",
    title: "Ultrasound Marketing",
    image: "/moreposterssquareall/ultrasound_marketing.webp",
  },
  {
    type: "Poster",
    title: "Vespers Poster",
    image: "/moreposterssquareall/vespersposter.webp",
  },
]

export function GraphicsShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % graphicsItems.length)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const getVisibleItems = () => {
    const items = []
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % graphicsItems.length
      items.push({ ...graphicsItems[index], position: i })
    }
    return items
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">Creative Portfolio</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Branding, logos, and graphics that make an impact
          </p>
          <a
            href="/portfolio"
            className="inline-block mt-4 text-primary hover:underline"
          >
            View Full Portfolio →
          </a>
        </div>

        <div className="relative h-[500px] flex items-center justify-center">
          {getVisibleItems().map((item, idx) => {
            const position = item.position
            const isCenter = position === 1

            return (
              <div
                key={`${item.title}-${idx}`}
                className={`
                  absolute transition-all duration-1000 ease-out
                  ${position === 0 ? "left-0 scale-75 opacity-40 -rotate-6" : ""}
                  ${position === 1 ? "left-1/2 -translate-x-1/2 scale-100 opacity-100 z-10" : ""}
                  ${position === 2 ? "right-0 scale-75 opacity-40 rotate-6" : ""}
                `}
              >
                <div
                  className={`
                    neumorphic-card rounded-2xl overflow-hidden
                    transition-all duration-1000
                    ${isCenter ? "w-80 h-96 neumorphic-card-active" : "w-64 h-80"}
                  `}
                >
                  <div className="relative w-full h-3/4">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 400px"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-xs font-mono text-primary mb-2 block">{item.type}</span>
                    <h3 className="text-lg font-bold">{item.title}</h3>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex justify-center gap-2 mt-12">
          {graphicsItems.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`
                w-2 h-2 rounded-full transition-all duration-500
                ${index === currentIndex ? "bg-primary w-8" : "bg-primary/30"}
              `}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
