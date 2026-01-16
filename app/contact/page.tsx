import { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Un appel de 30 minutes pour comprendre vos besoins et voir si on est le bon fit. Sans engagement, sans pitch de vente.',
}

export default function ContactPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-main">
          <h1 className="font-heading text-h1 font-bold text-text mb-6">
            Parlons de votre projet
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl">
            Un appel de 30 minutes pour comprendre vos besoins et voir si on est le bon fit. Sans engagement, sans pitch de vente.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* Form Section */}
      <section className="section-spacing">
        <div className="container-main">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            {/* Form */}
            <div>
              <ContactForm />
            </div>

            {/* Info */}
            <div>
              <div className="mb-8">
                <h2 className="font-heading text-h3 font-bold text-text mb-4">
                  Préférez réserver directement?
                </h2>
                <p className="text-text-secondary mb-6">
                  Choisissez un moment qui vous convient dans notre calendrier.
                </p>
                <a
                  href="#"
                  className="inline-block text-text font-medium border-b border-text pb-1 hover:text-accent hover:border-accent transition-colors"
                >
                  Choisir un moment →
                </a>
              </div>

              <div className="space-y-5">
                <div>
                  <h3 className="font-medium text-text mb-2">Courriel</h3>
                  <a
                    href="mailto:info@brulot.ca"
                    className="text-text-secondary hover:text-accent transition-colors"
                  >
                    info@brulot.ca
                  </a>
                </div>

                <div>
                  <h3 className="font-medium text-text mb-2">Localisation</h3>
                  <p className="text-text-secondary">
                    Montréal, Québec
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
