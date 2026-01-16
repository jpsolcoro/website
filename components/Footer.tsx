import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-main py-16 lg:py-20">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left */}
          <div>
            <Link href="/" className="logo">
              Brûlot.
            </Link>
            <p className="mt-4 text-text-secondary max-w-xs">
              Studio de développement boutique.
              <br />
              Montréal, Québec.
            </p>
          </div>

          {/* Right */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium text-text mb-4">Services</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/services#developpement" className="text-text-secondary hover:text-text transition-colors">
                    Développement
                  </Link>
                </li>
                <li>
                  <Link href="/services#modernisation" className="text-text-secondary hover:text-text transition-colors">
                    Modernisation
                  </Link>
                </li>
                <li>
                  <Link href="/services#conseils" className="text-text-secondary hover:text-text transition-colors">
                    Conseils
                  </Link>
                </li>
                <li>
                  <Link href="/services#automatisation" className="text-text-secondary hover:text-text transition-colors">
                    Automatisation
                  </Link>
                </li>
                <li>
                  <Link href="/services#ia" className="text-text-secondary hover:text-text transition-colors">
                    IA appliquée
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-medium text-text mb-4">Studio</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/produits" className="text-text-secondary hover:text-text transition-colors">
                    Produits
                  </Link>
                </li>
                <li>
                  <Link href="/approche" className="text-text-secondary hover:text-text transition-colors">
                    Notre approche
                  </Link>
                </li>
                <li>
                  <Link href="/blogue" className="text-text-secondary hover:text-text transition-colors">
                    Blogue
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-text-secondary hover:text-text transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <a
                    href="mailto:info@brulot.ca"
                    className="text-text-secondary hover:text-text transition-colors"
                  >
                    info@brulot.ca
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border">
          <p className="text-text-muted text-small">
            &copy; {new Date().getFullYear()} Brûlot
          </p>
        </div>
      </div>
    </footer>
  )
}
