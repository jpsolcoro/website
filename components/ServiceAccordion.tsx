'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface ServiceItem {
  id: string
  title: string
  tagline: string
  problem: string
  approach: string
  deliverables: string[]
  forWho: string
}

interface ServiceAccordionProps {
  services: ServiceItem[]
}

export default function ServiceAccordion({ services }: ServiceAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <div className="border-t border-border">
      {services.map((service) => {
        const isOpen = openId === service.id
        return (
          <div key={service.id} id={service.id} className="border-b border-border scroll-mt-24">
            {/* Header - clickable */}
            <button
              onClick={() => toggle(service.id)}
              className="w-full py-6 flex items-start justify-between gap-8 text-left group"
            >
              <div>
                <h2 className="font-heading text-h3 font-bold text-text mb-2 group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h2>
                <p className="text-text-secondary">{service.tagline}</p>
              </div>
              <ChevronDown
                className={`w-6 h-6 text-text-muted group-hover:text-accent transition-all duration-300 flex-shrink-0 mt-1 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {/* Content - expandable */}
            <div
              className={`grid transition-all duration-500 ease-in-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-10 space-y-10">
                  {/* Problem */}
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text mb-3">
                      Le problème
                    </h3>
                    <p className="text-text-secondary max-w-3xl">
                      {service.problem}
                    </p>
                  </div>

                  {/* Approach */}
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text mb-3">
                      Notre approche
                    </h3>
                    <p className="text-text-secondary max-w-3xl">
                      {service.approach}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text mb-3">
                      Ce qu'on livre
                    </h3>
                    <ul className="space-y-2 max-w-3xl">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="text-accent mt-1">—</span>
                          <span className="text-text-secondary">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* For Who */}
                  <div>
                    <h3 className="font-heading text-lg font-bold text-text mb-3">
                      Pour qui
                    </h3>
                    <p className="text-text-secondary max-w-3xl">
                      {service.forWho}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
