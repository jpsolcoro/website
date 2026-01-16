import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Notre approche',
  description: 'Brûlot existe parce qu\'on était tannés de voir des projets logiciels échouer. On fait les choses différemment.',
}

const principles = [
  {
    title: 'Pragmatisme',
    description: 'On coupe à travers le bruit, on ship vite, et on choisit des solutions qui durent. Pas de technologie pour la technologie.',
  },
  {
    title: 'Fiabilité',
    description: 'Nos clients nous font confiance parce qu\'on livre. Point final. Pas d\'excuses, pas de surprises.',
  },
  {
    title: 'Craft',
    description: 'On construit les choses bien. Code propre, design propre, réflexion propre. La qualité n\'est pas négociable.',
  },
  {
    title: 'Momentum',
    description: 'La vitesse crée la clarté. Démos hebdomadaires, progrès constant, décisions rapides.',
  },
  {
    title: 'Vérité',
    description: 'On dit aux clients ce qu\'ils ont besoin d\'entendre — pas ce qu\'ils veulent entendre.',
  },
]

const notUs = [
  'On n\'est pas une grosse agence. On n\'embauche pas d\'armées de juniors.',
  'On n\'est pas un shop offshore. Pas de messages Slack cassés à 3h du matin.',
  'On n\'est pas une firme de conseil qui produit des slide decks au lieu de résultats.',
  'On n\'est pas un "studio digital full-service" avec 14 services que personne n\'a demandés.',
  'On n\'est pas des évangélistes IA. On implémente l\'IA où ça apporte vraiment de la valeur.',
]

const workStyle = [
  {
    title: 'Petites équipes',
    description: '1-3 seniors par projet. Moins de coordination, plus d\'exécution.',
  },
  {
    title: 'Démos hebdomadaires',
    description: 'Chaque semaine, vous voyez le progrès. Pas de surprises à la fin.',
  },
  {
    title: 'Documentation comme produit',
    description: 'Nos projets sont compréhensibles — même après notre départ.',
  },
  {
    title: 'Outils modernes',
    description: 'AI-assisted development, prototypage rapide, stacks modernes.',
  },
]

export default function ApprochePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-main">
          <h1 className="font-heading text-h1 font-bold text-text mb-4">
            Comment on travaille
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl">
            Brûlot existe parce qu'on était tannés de voir des projets logiciels échouer pour les mêmes raisons : trop de monde, pas assez de séniorité, zéro ownership. On fait les choses différemment.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* Principles */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-10">
            Nos principes
          </h2>
          <div className="space-y-6 max-w-3xl">
            {principles.map((principle) => (
              <div key={principle.title}>
                <h3 className="font-heading text-h3 font-bold text-text mb-2">
                  {principle.title}
                </h3>
                <p className="text-text-secondary">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* What we're not */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-8">
            Ce qu'on ne fait pas
          </h2>
          <ul className="space-y-3 max-w-3xl">
            {notUs.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="text-accent mt-1">—</span>
                <span className="text-text-secondary">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* How we work */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-10">
            Notre façon de travailler
          </h2>
          <div className="space-y-6 max-w-3xl">
            {workStyle.map((item) => (
              <div key={item.title}>
                <h3 className="font-heading text-h3 font-bold text-text mb-2">
                  {item.title}
                </h3>
                <p className="text-text-secondary">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* Founder */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-8">
            Qui est derrière Brûlot
          </h2>
          <div className="max-w-3xl">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-bg-alt rounded-full flex items-center justify-center flex-shrink-0">
                <span className="font-heading font-bold text-text-muted">JP</span>
              </div>
              <div>
                <h3 className="font-heading text-h3 font-bold text-text mb-1">
                  Jean-Philippe Comeau
                </h3>
                <p className="text-accent font-medium mb-3">Fondateur</p>
                <p className="text-text-secondary mb-2">
                  10+ ans d'expérience en systèmes de travail et transformation technologique. Expert Atlassian. Traducteur entre le business et la technologie.
                </p>
                <p className="text-text-muted">Basé à Montréal.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-4">
            Prêt à travailler ensemble?
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mb-8">
            Un appel de 30 minutes pour comprendre vos besoins et voir si on est le bon fit.
          </p>
          <Link href="/contact" className="btn-primary">
            Réserver un appel
          </Link>
        </div>
      </section>
    </div>
  )
}
