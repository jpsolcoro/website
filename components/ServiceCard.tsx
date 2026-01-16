import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

interface ServiceCardProps {
  title: string
  description: string
  href: string
  icon?: React.ReactNode
}

export default function ServiceCard({ title, description, href, icon }: ServiceCardProps) {
  return (
    <Link href={href} className="card group block">
      {icon && (
        <div className="mb-4 text-accent">
          {icon}
        </div>
      )}
      <h3 className="font-heading text-h3 font-bold text-text-primary mb-3">{title}</h3>
      <p className="text-text-secondary mb-4">{description}</p>
      <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
        En savoir plus
        <ArrowRight className="w-4 h-4" />
      </span>
    </Link>
  )
}
