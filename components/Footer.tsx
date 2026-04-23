import Link from "next/link";
import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-earth bg-[#2b1b12] text-earth-foreground/70 mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo + description */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Globe className="h-6 w-6 text-gold text-[#d9a626]" />
              <span className="font-heading text-lg font-bold text-earth-foreground text-[#d9a626]">
                tee<span className="text-gold text-white">re</span>
              </span>
            </Link>

            <p className="text-sm text-white leading-relaxed">
              L'encyclopédie digitale qui célèbre les savoirs, cultures et héros du continent africain.
            </p>
          </div>

          {/* Explorer */}
          <div>
            <h4 className="font-heading font-semibold text-white text-earth-foreground mb-3">
              Explorer
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/pays" className="hover:text-gold text-white transition-colors">
                  Fiches Pays
                </Link>
              </li>
              <li>
                <Link href="/heros" className="hover:text-gold text-white transition-colors">
                  Héros Africains
                </Link>
              </li>
              <li>
                <Link href="/podcasts" className="hover:text-gold text-white transition-colors">
                  Podcasts
                </Link>
              </li>
              <li>
                <Link href="/citations" className="hover:text-gold text-white transition-colors">
                  Citations & Proverbes
                </Link>
              </li>
            </ul>
          </div>

          {/* À propos */}
          <div>
            <h4 className="font-heading font-semibold text-white text-earth-foreground mb-3">
              À propos
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/a-propos" className="hover:text-gold text-white transition-colors">
                  Notre Mission
                </Link>
              </li>
              <li>
                <Link href="/contribuer" className="hover:text-gold text-white transition-colors">
                  Contribuer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-heading font-semibold text-white text-earth-foreground mb-3">
              Légal
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/mentions-legales" className="hover:text-gold text-white transition-colors">
                  Mentions Légales
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="hover:text-gold text-white transition-colors">
                  Confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-600 mt-8 pt-6 text-center text-white text-sm">
          © {new Date().getFullYear()} Afripedia. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}