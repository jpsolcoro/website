import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blogue',
  description: 'Nos pensées sur le développement logiciel, la technologie, et comment bâtir des produits qui durent.',
}

// Placeholder articles - ready for CMS or markdown files
const articles = [
  {
    title: 'Pourquoi la plupart des projets logiciels échouent',
    excerpt: 'Les mêmes erreurs se répètent. Voici ce qu\'on a appris après des dizaines de projets.',
    category: 'Développement',
    date: '2025-01-15',
    slug: 'pourquoi-projets-echouent',
  },
  {
    title: 'Moderniser un système legacy : par où commencer?',
    excerpt: 'Un guide pratique pour évaluer et planifier la modernisation de vos systèmes critiques.',
    category: 'Modernisation',
    date: '2025-01-08',
    slug: 'moderniser-systeme-legacy',
  },
  {
    title: 'L\'IA en entreprise : séparer le signal du bruit',
    excerpt: 'Comment identifier les cas d\'usage IA qui créent vraiment de la valeur.',
    category: 'IA',
    date: '2025-01-02',
    slug: 'ia-entreprise-signal-bruit',
  },
]

export default function BloguePage() {
  return (
    <div className="animate-fade-in">
      {/* Hero */}
      <section className="section-spacing">
        <div className="container-main">
          <h1 className="font-heading text-h1 font-bold text-text mb-6">
            Réflexions
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl">
            Nos pensées sur le développement logiciel, la technologie, et comment bâtir des produits qui durent.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="pb-24 lg:pb-32">
        <div className="container-main">
          <div className="border-t border-border">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blogue/${article.slug}`}
                className="card-minimal group block"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-small text-accent font-medium">
                    {article.category}
                  </span>
                  <span className="text-text-muted">·</span>
                  <span className="text-small text-text-muted">
                    {new Date(article.date).toLocaleDateString('fr-CA', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <h2 className="font-heading text-h3 font-bold text-text mb-2 group-hover:text-accent transition-colors">
                  {article.title}
                </h2>
                <p className="text-text-secondary">{article.excerpt}</p>
              </Link>
            ))}
          </div>

          {/* Coming soon */}
          <div className="mt-16 pt-16 border-t border-border text-center">
            <p className="text-text-muted">
              Plus d'articles à venir.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
