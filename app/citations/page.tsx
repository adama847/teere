"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Données (identiques à précédemment)
const citationsData = [
  { id: 1, texte: "« Si tu veux aller vite, marche seul. Si tu veux aller loin, marchons ensemble. »", auteur: "Proverbe africain", lieu: "Afrique", categorie: "Sagesse" },
  { id: 2, texte: "« L'éducation est l'arme la plus puissante pour changer le monde. »", auteur: "Nelson Mandela", lieu: "Afrique du Sud", categorie: "Education" },
  { id: 3, texte: "« Quand la mémoire va ramasser du bois mort, elle rapporte le fagot qui lui plaît. »", auteur: "Birago Diop", lieu: "Sénégal", categorie: "Sagesse" },
  { id: 4, texte: "« L'Afrique ne sera pas libre tant que ses femmes ne seront pas libres. »", auteur: "Thomas Sankara", lieu: "Burkina Faso", categorie: "Liberte" },
  { id: 5, texte: "« Le vieux qui est assis voit plus loin que le jeune debout. »", auteur: "Proverbe africain", lieu: "Afrique", categorie: "Sagesse" },
  { id: 6, texte: "« Je ne suis pas africain parce que je suis né en Afrique, mais parce que l'Afrique est née en moi. »", auteur: "Kwame Nkrumah", lieu: "Ghana", categorie: "Identite" },
  { id: 7, texte: "« Tant que les lions n'auront pas leurs propres historiens, les histoires de chasse glorifieront toujours le chasseur. »", auteur: "Proverbe africain", lieu: "Afrique", categorie: "Histoire" },
  { id: 8, texte: "« L'enfant qui ne voyage pas dit que sa mère est la meilleure cuisinière. »", auteur: "Proverbe africain", lieu: "Afrique", categorie: "Voyage" },
];

const categories = ["tous", "Sagesse", "Education", "Liberte", "Identite", "Histoire", "Voyage"];

export default function CitationsPage() {
  const [filter, setFilter] = useState("tous");

  const filteredCitations = filter === "tous" 
    ? citationsData 
    : citationsData.filter(c => c.categorie === filter);

  return (
    <section>
      <div className="mt-20 px-4">
        <div className="mb-8 gap-4 flex flex-col text-center">
          <h1 className="text-2xl font-bold">Citations & Proverbes</h1>
          <p>La sagesse millénaire du continent africain en mots.</p>
        </div>

        {/* Boutons de filtrage */}
        <div className="flex flex-wrap justify-center mb-5 gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`border border-gray-300 px-4 rounded-2xl py-2 transition-all ${
                filter === cat ? "bg-amber-600 text-white scale-105" : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille avec Animation */}
        <motion.div 
          layout // Permet aux éléments restants de se repositionner fluidement
          className="mt-10 mb-10 grid gap-5 grid-cols-1 md:grid-cols-2 justify-items-center"
        >
          <AnimatePresence mode="popLayout">
            {filteredCitations.map((citation) => (
              <motion.div
                key={citation.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3 }}
                className="card shadow p-6 sm:w-[500px] md:w-[500px] rounded-2xl bg-white border border-gray-100"
              >
                <svg
                  xmlns="http://w3.org"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-quote h-10 w-10 text-[#d9a626] mb-4"
                >
                  <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                  <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                </svg>
                <p className="text-lg mb-5 italic">"{citation.texte}"</p>
                <hr className="mb-4 border-gray-100" />
                <h3 className="font-bold text-amber-800">{citation.auteur}</h3>
                <p className="text-sm text-gray-500 uppercase tracking-wide">
                  {citation.lieu} • {citation.categorie}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
