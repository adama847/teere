// components/Navbar.tsx
import Link from "next/link";
import { Button } from "./ui/Buttons"
import { Globe } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex justify-between fixed bg-[#2b1b12] w-full items-center z-50 p-4 shadow">
      <div className="flex items-center gap-0 text-lg font-bold text-[#d9a626]">
        <span>
          <Globe className="h-6 w-6 text-gold text-[#d9a626]" />
        </span>
        <span className="text-[#d9a626]">Tee</span><span className="text-white">re</span></div>

      <div className="flex text-white gap-4">
        <Link href="/">Accueil</Link>
        <Link href="/countries">Pays</Link>
        <Link href="/podcasts">Podcasts</Link>
        <Link href="/heroes">Héros</Link>
        <Link href="/citations">Citations</Link>
      </div>
      <div>
        <Button>
          connexion
        </Button>
      </div>
    </nav>
  );
}