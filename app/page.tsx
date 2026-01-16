import Link from 'next/link'

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-main">
          <h1 className="font-heading text-hero font-bold text-text max-w-4xl animate-fade-in">
            <span className="block stagger-item">Logiciel sur mesure.</span>
            <span className="block stagger-item delay-100">Équipe senior.</span>
            <span className="block stagger-item delay-200">Résultats concrets.</span>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="pb-16 lg:pb-20">
        <div className="container-main">
          <p className="text-xl md:text-2xl text-text-secondary max-w-3xl leading-relaxed stagger-item delay-300">
            Brûlot est un studio de développement boutique à Montréal. On construit et modernise les logiciels dont votre entreprise a besoin — sans le overhead des grosses agences.
          </p>
          <div className="mt-10 stagger-item delay-400">
            <Link href="/contact" className="btn-primary">
              Parlons de votre projet
            </Link>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* Problem & Solution - Two Columns */}
      <section className="section-spacing">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Problem */}
            <div>
              <h2 className="font-heading text-h2 font-bold text-text mb-6">
                Tannés des projets logiciels qui déraillent?
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-heading text-h3 font-bold text-text mb-2">
                    Les grosses agences
                  </h3>
                  <p className="text-text-secondary">
                    Un senior qui pitche, six juniors qui livrent. Processus interminables, factures astronomiques, résultats moyens.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-h3 font-bold text-text mb-2">
                    Le offshore
                  </h3>
                  <p className="text-text-secondary">
                    Prix alléchant au départ. Puis les surprises : communication difficile, code inconsistant, zéro ownership sur votre projet.
                  </p>
                </div>
              </div>

              <p className="mt-6 text-h3 font-heading font-bold text-accent">
                Il y a une meilleure façon.
              </p>
            </div>

            {/* Solution */}
            <div>
              <h2 className="font-heading text-h2 font-bold text-text mb-6">
                Petite équipe. Talent senior. Vrai travail.
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-heading text-h3 font-bold text-text mb-2">
                    Équipe senior seulement
                  </h3>
                  <p className="text-text-secondary">
                    Pas de juniors qui apprennent sur votre projet. Chaque personne a 10+ ans d'expérience.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-h3 font-bold text-text mb-2">
                    Livraison prévisible
                  </h3>
                  <p className="text-text-secondary">
                    Démos hebdomadaires, communication claire, pas de surprises à la fin du projet.
                  </p>
                </div>

                <div>
                  <h3 className="font-heading text-h3 font-bold text-text mb-2">
                    Code qui vous appartient
                  </h3>
                  <p className="text-text-secondary">
                    Documentation complète, architecture maintenable, transfert de connaissances inclus.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h1 font-bold text-text mb-4">
            Prêt à démarrer?
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mb-8">
            On offre un appel découverte gratuit de 30 minutes pour comprendre votre projet et voir si on est le bon fit.
          </p>
          <Link href="/contact" className="btn-primary">
            Réserver un appel
          </Link>
        </div>
      </section>
    </div>
  )
}
