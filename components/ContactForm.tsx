'use client'

import { useState } from 'react'

const projectTypes = [
  { value: '', label: 'Sélectionnez un type de projet' },
  { value: 'developpement', label: 'Développement d\'un nouveau produit' },
  { value: 'modernisation', label: 'Modernisation d\'un système existant' },
  { value: 'conseils', label: 'Conseils technologiques' },
  { value: 'automatisation', label: 'Automatisation / Intégrations' },
  { value: 'ia', label: 'IA appliquée' },
  { value: 'autre', label: 'Autre' },
]

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      console.log('Form submitted:', formData)
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setStatus('success')
      setFormData({
        name: '',
        email: '',
        company: '',
        projectType: '',
        message: '',
      })
    } catch {
      setStatus('error')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  if (status === 'success') {
    return (
      <div className="border-l-2 border-accent pl-8">
        <h3 className="font-heading text-h3 font-bold text-text mb-3">
          Message envoyé
        </h3>
        <p className="text-text-secondary">
          On vous revient dans les prochaines 24 heures.
        </p>
      </div>
    )
  }

  const inputClasses = "w-full px-0 py-4 border-0 border-b border-border bg-transparent text-text focus:outline-none focus:border-text transition-colors placeholder:text-text-muted"

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <div>
        <label htmlFor="name" className="sr-only">Nom</label>
        <input
          type="text"
          id="name"
          name="name"
          required
          placeholder="Nom *"
          value={formData.name}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="email" className="sr-only">Courriel</label>
        <input
          type="email"
          id="email"
          name="email"
          required
          placeholder="Courriel *"
          value={formData.email}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="company" className="sr-only">Entreprise</label>
        <input
          type="text"
          id="company"
          name="company"
          placeholder="Entreprise"
          value={formData.company}
          onChange={handleChange}
          className={inputClasses}
        />
      </div>

      <div>
        <label htmlFor="projectType" className="sr-only">Type de projet</label>
        <select
          id="projectType"
          name="projectType"
          value={formData.projectType}
          onChange={handleChange}
          className={`${inputClasses} cursor-pointer`}
        >
          {projectTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="sr-only">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          placeholder="Décrivez brièvement votre projet... *"
          value={formData.message}
          onChange={handleChange}
          className={`${inputClasses} resize-none`}
        />
      </div>

      {status === 'error' && (
        <p className="text-accent text-small">
          Une erreur est survenue. Veuillez réessayer.
        </p>
      )}

      <div className="pt-6">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? 'Envoi...' : 'Envoyer'}
        </button>
      </div>
    </form>
  )
}
