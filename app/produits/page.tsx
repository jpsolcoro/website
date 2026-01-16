import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Produits',
  description: 'Les produits qui sortent du studio Brûlot. On investit dans nos propres idées et on les développe jusqu\'au bout.',
}

const products = [
  {
    name: 'Solcoro',
    status: 'En ligne',
    description: 'Notre premier produit, développé en partenariat. Design produit et implémentation de A à Z.',
    url: 'https://solcoro.com',
  },
  {
    name: 'Projet en cours',
    status: 'En développement',
    description: 'Un nouveau produit en préparation. Plus de détails bientôt.',
    url: null,
  },
]

export default function ProduitsPage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-main">
          <h1 className="font-heading text-h1 font-bold text-text mb-6">
            Produits
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl">
            On n'est pas juste un studio de services. On investit dans nos propres idées et on prend le temps de les développer jusqu'au bout.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* Philosophy */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-8">
            Notre philosophie
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-lg text-text-secondary">
              Brûlot est un studio qui bâtit pour les autres, mais aussi pour lui-même. On croit que les meilleures équipes produit sont celles qui ont la peau dans le jeu.
            </p>
            <p className="text-lg text-text-secondary">
              Nos produits naissent de problèmes qu'on vit nous-mêmes, ou en partenariat avec des gens qui partagent notre vision. Chaque projet est une occasion d'apprendre, d'expérimenter, et de prouver ce qu'on peut bâtir quand on a le temps de bien faire les choses.
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* Products */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-10">
            Nos produits
          </h2>
          <div className="space-y-8">
            {products.map((product) => (
              <div
                key={product.name}
                className="border-b border-border pb-8 last:border-0"
              >
                <div className="flex items-center gap-4 mb-3">
                  <h3 className="font-heading text-h3 font-bold text-text">
                    {product.name}
                  </h3>
                  <span className={`text-small px-3 py-1 rounded-full ${
                    product.status === 'En ligne'
                      ? 'bg-accent/20 text-accent'
                      : 'bg-text-muted/20 text-text-muted'
                  }`}>
                    {product.status}
                  </span>
                </div>
                <p className="text-text-secondary mb-4 max-w-2xl">
                  {product.description}
                </p>
                {product.url && (
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-text font-medium border-b border-text pb-1 hover:text-accent hover:border-accent transition-colors duration-300"
                  >
                    Voir {product.name.toLowerCase()}.com
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="divider">*</div>

      {/* CTA */}
      <section className="section-spacing">
        <div className="container-main">
          <h2 className="font-heading text-h2 font-bold text-text mb-6">
            Une idée de produit?
          </h2>
          <p className="text-lg text-text-secondary max-w-xl mb-8">
            On est toujours ouverts aux partenariats avec des gens qui ont des idées solides et l'ambition de les mener à terme.
          </p>
          <Link href="/contact" className="btn-primary">
            Discutons
          </Link>
        </div>
      </section>
    </div>
  )
}
