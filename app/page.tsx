import { ArrowRight, Headphones } from "lucide-react";
import { Button } from "../components/ui/Buttons";
import Image from "next/image"
import img from "../public/pin.png";
import img1 from "../public/quotes.png";
import img2 from "../public/headphone.png";
import img3 from "../public/user.png";
export
  default function Accueil() {
  return (
    <div>
      <div className="sokka mt-12   bg-cover border  bg-center h-[590px] w-[100%] lg:w-full ">
        <div className="h-full p-4 flex gap-5 flex-col justify-center ">
          <p className="text-[#d9a626] text-lg">Encyclopédie Digitale Africaine</p>
          <h1 className=" text-white text-5xl">Découvrez la richesse <br />
            <span className="ms-1 text-[#d9a626]">du continent africain</span></h1>
          <p className="text-gray-300 text-lg">Explorez les savoirs, cultures, langues et personnalités qui font la grandeur de l'Afrique.</p>
          <div className="flex ">
            <Button className="px-5 mt-5">
              Explorer
            </Button>
            <Button className="px-5 mt-5 ms-3 bg-transparent border border-white text-white hover:bg-white hover:text-[#2b1b12] transition">
              Recherche
            </Button>
          </div>
        </div>
        {/* contenu */}
      </div>
      <div className="h-150 bg-[#ebd0a4] flex flex-col justify-center">
        <h1 className="text-center text-2xl">Explorez par Catégorie
        </h1>


        <div className="grid mt-10 p-4 justify-center grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="card border bg-white rounded-xl border-gray-200 p-4  py-8 shadow">
            <div className="border py-2 w-15 flex justify-center bg-green-500 rounded-3xl">
              <Image src={img} alt="Pays" className="w-10 h-full rounded-2xl bg-balck object-cover" />
            </div>
            <h2 className="text-xl font-bold">Fiches Pays</h2>
            <p>54</p>

          </div>
          <div className="card border bg-white rounded-xl border-gray-200 p-4  py-8 shadow">
            <div className="border py-2  w-15 flex justify-center bg-amber-700 rounded-3xl">
              <Image src={img1} alt="Citation" className="w-10 h-full rounded-2xl bg-balck object-cover" />
            </div>
            <h2 className="text-xl font-bold">Citations</h2>
            <p>100+ profils</p>

          </div>

          <div className="card border bg-white rounded-xl border-gray-200 p-4 py-8 shadow">
            <div className="border py-2 w-15 flex justify-center bg-amber-700 rounded-3xl ">
              <Image src={img2} alt="Téléphone" className="w-10 h-full rounded-2xl bg-balck object-cover" />
            </div>
            <h2 className="text-xl font-bold">Podcasts</h2>
            <p>50+ épisodes</p>

          </div>
          <div className="card border bg-white rounded-xl border-gray-200 p-4 py-8 shadow">
            <div className="border py-2 w-15 justify-center flex bg-amber-900 rounded-3xl">
              <Image src={img3} alt="Utilisateur" className="w-10 h-full rounded-2xl bg-balck object-cover" />
            </div>
            <h2 className="text-xl font-bold">Heros Africains</h2>
            <p>100+ profils</p>

          </div>
          

        </div>

      </div>

      <div className="bg-[#f4ece1] py-20">
        <div className="flex justify-between  items-center p-4">
          <div>
            <h1 className="text-2xl font-bold">Fiches Pays</h1>
            <p>Découvrez les pays du continent</p>
          </div>
          <div>
            <button className="bg-white border rounded-2xl border-[#c65c39] px-8 py-3 hover:bg-[#c65c39] ">
              Voir tout
            </button>
          </div>

        </div>
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4 p-2 ">
          <div className="  shadow rounded-2xl bg-white">
            <div className="bg-gradient-to-r from-[#1d0e09] rounded-t-2xl to-[#e49336fd] p-4 py-13">
              <h1 className="text-center text-2xl font-bold">SN</h1>
            </div>
            <div className="p-4 py-10">
              <h1 className="text-2xl">senegal</h1>
              <p className="mt-2">Dakar <span>17.7M</span></p>
              <p className="mt-2">le senegal est un pays d'afrique de l'ouest connu pour sa culture riche, sa musique et ses traditions</p>
            </div>
          </div>

          <div className="  shadow rounded-2xl bg-white">
            <div className="bg-gradient-to-r from-[#1d0e09] rounded-t-2xl to-[#e49336fd] p-4 py-13">
              <h1 className="text-center text-2xl font-bold">ET</h1>
            </div>
            <div className="p-4 py-10">
              <h1 className="text-2xl">Ethiopie</h1>
              <p className="mt-2">Addis-Abeba <span>124.4M</span></p>
              <p className="mt-2">l'Éthiopie est un pays d'Afrique orientale connu pour sa diversité culturelle, ses paysages impressionnants et son histoire riche</p>
            </div>
          </div>

          <div className="  shadow rounded-2xl bg-white">
            <div className="bg-gradient-to-r from-[#1d0e09] rounded-t-2xl to-[#e49336fd] p-4 py-13">
              <h1 className="text-center text-2xl font-bold">NG</h1>
            </div>
            <div className="p-4 py-10">
              <h1 className="text-2xl">Nigeria</h1>
              <p className="mt-2">Abuja <span>206.4M</span></p>
              <p className="mt-2">le nigeria est un pays d'afrique de l'ouest connu pour sa culture riche, sa musique et ses traditions</p>
            </div>
          </div>
          <div className="  shadow rounded-2xl bg-white">
            <div className="bg-gradient-to-r from-[#1d0e09] rounded-t-2xl to-[#e49336fd] p-4 py-13">
              <h1 className="text-center text-2xl font-bold">MA</h1>
            </div>
            <div className="p-4 py-10">
              <h1 className="text-2xl">Maroc</h1>
              <p className="mt-2">Rabat <span>37.2M</span></p>
              <p className="mt-2">le maroc est un pays d'afrique du nord connu pour sa culture riche, sa musique et ses traditions</p>
            </div>
          </div>

        </div>

      </div>
      <div className="">
        <div></div>
<section className="py-20 bg-[#2b1b12] text-white">
  <div className="container mx-auto px-4 text-center">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-quote h-12 w-12 text-[#d9a626] mx-auto mb-6"
      aria-hidden="true"
    >
      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
    </svg>
    
    <blockquote className="font-heading text-2xl text-white md:text-4xl font-semibold max-w-3xl mx-auto leading-relaxed mb-6">
      « Si tu veux aller vite, marche seul. Si tu veux aller loin, marchons ensemble. »
    </blockquote>
    
    <p className="text-[#d9a626] font-medium text-lg">
      — Proverbe africain
    </p>
    
    <a className="inline-block mt-8" href="/citations">
      <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 h-10 px-4 py-2 bg-[#d9a626] text-[#2b1b12] hover:bg-[#d9a626]/90 font-semibold">
        Découvrir plus de citations
      </button>
    </a>
  </div>
</section>

 <section className="py-20 bg-[#ebd0a4]">
        <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h2 className="text-3xl font-bold">Héros Africains</h2>
                    <p className="text-gray-600 mt-2">Les personnalités qui ont marqué l'histoire</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* /-- Carte Mandela -- */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold">Nelson Mandela</h3>
                    <p className="text-amber-600 text-sm font-medium mb-2">Père de la Nation Arc-en-Ciel</p>
                    <p className="text-gray-500 text-sm">Afrique du Sud · 1918–2013</p>
                    <p className="text-sm mt-3">Icône mondiale de la lutte contre l'apartheid, premier président noir d'Afrique du Sud.</p>
                </div>

              {/* /-- Carte Sankara -- */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold">Thomas Sankara</h3>
                    <p className="text-amber-600 text-sm font-medium mb-2">Le Che Guevara Africain</p>
                    <p className="text-gray-500 text-sm">Burkina Faso · 1949–1987</p>
                    <p className="text-sm mt-3">Président révolutionnaire, défenseur de la souveraineté africaine et de la justice sociale.</p>
                </div>

              {/* /-- Carte Néfertiti / */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold">Néfertiti</h3>
                    <p className="text-amber-600 text-sm font-medium mb-2">Reine d'Égypte</p>
                    <p className="text-gray-500 text-sm">Égypte · ~1370–1330 av. J.-C.</p>
                    <p className="text-sm mt-3">Grande reine de la XVIIIe dynastie, symbole de beauté et de pouvoir féminin.</p>
                </div>
            </div>
        </div>
    </section>
    
<section className="py-20 bg-sand">
  <div className="container mx-auto px-4">
    <div className="flex items-center justify-between mb-12">
      <div>
        <h2 className="font-heading text-3xl font-bold text-foreground">Podcasts</h2>
        <p className="text-muted-foreground mt-2">Écoutez des voix africaines inspirantes</p>
      </div>
      <div className="hidden sm:flex items-center justify-center gap-2 rounded-md text-sm font-medium border border-amber-600  hover:bg-primary hover:text-primary-foreground h-10 px-4 py-2 transition-colors">
        Voir tout <ArrowRight className="ml-2 h-4 w-4" />
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* Podcast 1 */}
      <div className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#d9a626] flex items-center justify-center shrink-0">
            <Headphones className="h-6 w-6 text-[#251f0f]" />
          </div>
          <div>
            <h3 className="font-heading font-semibold">L'Héritage de Mandela</h3>
            <p className="text-muted-foreground text-sm">Dr. Aminata Diallo · 45 min</p>
          </div>
        </div>
        <p className="text-sm line-clamp-2">Comment l'héritage de Mandela continue d'inspirer les mouvements sociaux en Afrique.</p>
      </div>

      {/* Podcast 2 */}
      <div className="bg-white rounded-xl p-6 border  hover:shadow-lg transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#d9a626] flex items-center justify-center shrink-0">
            <Headphones className="h-6 w-6 text-[#251f0f]" />
          </div>
          <div>
            <h3 className="font-heading font-semibold">Les Startups Africaines</h3>
            <p className="text-muted-foreground text-sm">Kofi Mensah · 38 min</p>
          </div>
        </div>
        <p className="text-sm line-clamp-2">Le boom technologique en Afrique et les entrepreneurs qui transforment le continent.</p>
      </div>

      {/* Podcast 3 */}
      <div className="bg-white rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-lg bg-[#d9a626] flex items-center justify-center shrink-0">
            <Headphones className="h-6 w-6 text-[#251f0f]" />
          </div>
          <div>
            <h3 className="font-heading font-semibold">Langues en Danger</h3>
            <p className="text-muted-foreground text-sm">Prof. Fatou Sow · 52 min</p>
          </div>
        </div>
        <p className="text-sm line-clamp-2">Les langues africaines menacées d'extinction et les efforts pour les préserver.</p>
        <span className="inline-block mt-3 text-xs font-semibold bg-[#d9a626] text-[#251f0f] px-2 py-1 rounded">Premium</span>
      </div>
    </div>
  </div>
</section>

      </div>
    </div>
  );
}