import { Metadata } from 'next'
import Link from 'next/link'
import ServiceAccordion from '@/components/ServiceAccordion'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Développement, modernisation, conseils stratégiques — une équipe senior pour chaque étape de votre projet technologique.',
}

const services = [
  {
    id: 'developpement',
    title: 'Développement logiciel',
    tagline: 'Du concept au lancement — MVP, applications web, applications mobiles, sites web sur mesure.',
    problem: 'Lancer un produit numérique, c\'est compliqué. Trouver la bonne équipe, valider l\'architecture, gérer le budget, respecter les délais... La plupart des projets dépassent le temps et le coût prévus.',
    approach: 'Une équipe senior de 1-3 personnes, focusée sur votre projet. Démos hebdomadaires, scope réaliste, livraison en 8-12 semaines pour un MVP. On utilise des outils modernes pour aller vite sans sacrifier la qualité.',
    deliverables: [
      'Architecture et scope technique',
      'Design UX/UI',
      'Développement frontend et backend',
      'Intégrations (Stripe, APIs tierces, authentification)',
      'Infrastructure et déploiement',
      'Documentation technique',
    ],
    forWho: 'Fondateurs qui lancent un produit. PME qui digitalisent un processus. Entreprises qui ont besoin d\'un outil sur mesure.',
  },
  {
    id: 'modernisation',
    title: 'Modernisation logicielle',
    tagline: 'Réécriture, migration, refactoring — on modernise les logiciels dont vous dépendez mais que vous ne pouvez plus faire évoluer.',
    problem: 'Votre système legacy fonctionne... mais chaque modification prend des semaines. La documentation est inexistante. Les développeurs originaux sont partis. Vous êtes coincés.',
    approach: 'On commence par un audit complet pour comprendre ce qui existe. Ensuite, on propose un plan de modernisation réaliste — incrémental ou refonte complète selon le contexte. Pas de réécriture inutile, juste ce qui apporte de la valeur.',
    deliverables: [
      'Audit technique complet',
      'Plan de modernisation',
      'Redesign UX/UI (si nécessaire)',
      'Migration de base de données',
      'Transformation API-first',
      'Exécution par étapes',
      'Documentation et transfert',
    ],
    forWho: 'Entreprises qui dépendent d\'un système critique mais qui ne peuvent plus le faire évoluer. Équipes TI qui ont besoin de renfort senior.',
  },
  {
    id: 'conseils',
    title: 'Conseils en technologie',
    tagline: 'Leadership technique à temps partiel — sans le salaire d\'un CTO à temps plein.',
    problem: 'Vous avez des décisions technologiques importantes à prendre mais pas l\'expertise en interne. Embaucher un CTO senior coûte cher et prend du temps. En attendant, les mauvaises décisions s\'accumulent.',
    approach: 'On devient votre conseiller technique de confiance. Disponible pour les grandes décisions comme pour les questions du quotidien. On vous aide à naviguer les choix technologiques, évaluer les vendors, et supporter vos équipes.',
    deliverables: [
      'Stratégie technologique et roadmaps',
      'Support aux équipes Dev/TI',
      'Évaluation et sélection de vendors/outils',
      'Due diligence technique (acquisitions, investissements)',
      'Gouvernance : sécurité, conformité, documentation',
      'Accompagnement pour les embauches techniques',
    ],
    forWho: 'PME sans CTO ou directeur TI. Équipes techniques qui ont besoin d\'un regard externe senior. Dirigeants qui veulent un traducteur entre le business et la technologie.',
  },
  {
    id: 'automatisation',
    title: 'Automatisation & Intégrations',
    tagline: 'Intégrations API, workflows automatisés, tableaux de bord — des gains rapides qui libèrent votre équipe.',
    problem: 'Votre équipe perd des heures chaque semaine à copier-coller entre systèmes, générer des rapports manuellement, et jongler entre des outils qui ne se parlent pas.',
    approach: 'On identifie les tâches répétitives à haut impact et on les automatise. Que ce soit avec des outils no-code (Make, Zapier) ou du développement custom, on choisit la solution la plus pragmatique.',
    deliverables: [
      'Analyse des processus actuels',
      'Intégrations API entre vos outils',
      'Workflows automatisés',
      'Tableaux de bord et reporting automatisé',
      'Outils internes sur mesure',
      'Documentation et formation',
    ],
    forWho: 'Équipes qui perdent du temps sur des tâches répétitives. Entreprises qui jonglent entre trop d\'outils déconnectés.',
  },
  {
    id: 'ia',
    title: 'IA appliquée',
    tagline: 'De l\'IA utile, pas de la poudre aux yeux. Assistants internes, automatisation intelligente, RAG.',
    problem: 'Tout le monde parle d\'IA, mais peu savent comment l\'implémenter de façon utile. Les démos sont impressionnantes, les résultats en production le sont moins.',
    approach: 'On commence par identifier où l\'IA peut vraiment aider — pas où c\'est cool. Ensuite, on implémente des solutions pragmatiques avec des résultats mesurables. Pas de hype, juste des outils qui fonctionnent.',
    deliverables: [
      'Assistants internes (copilotes métier)',
      'Systèmes RAG (recherche intelligente dans vos documents)',
      'Automatisation augmentée par LLM',
      'Intégration d\'IA dans vos outils existants',
      'Évaluation de cas d\'usage IA',
    ],
    forWho: 'Entreprises curieuses de l\'IA mais qui veulent des cas d\'usage concrets, pas des démos impressionnantes sans lendemain.',
  },
]

export default function ServicesPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-main">
          <h1 className="font-heading text-h1 font-bold text-text mb-6">
            Services
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl">
            Développement, modernisation, conseils stratégiques — une équipe senior pour chaque étape de votre projet technologique.
          </p>
        </div>
      </section>

      {/* Services Accordion */}
      <section className="pb-16 lg:pb-20">
        <div className="container-main">
          <ServiceAccordion services={services} />
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-6">
            Discutons de votre projet
          </h2>
          <p className="text-lg text-text-secondary max-w-xl mb-8">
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
