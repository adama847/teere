import Link from "next/link";
import { Globe } from "lucide-react";
export default function HeroesPage() {
    return (
        <div className="mt-15">
            <h1 className="text-2xl font-bold text-center mb-4">Héros Africains</h1>
            <p className="text-gray-500 text-center">Les personnalités qui ont façonné l'histoire et la culture du continent.</p>
            <div className="grid grid-cols-1 p-4 md:grid-cols-3 gap-6">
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

                 {/* /-- Patrice Lumumba / */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold">Patrice Lumumba</h3>
                    <p className="text-amber-600 text-sm font-medium mb-2">Héros de l'Indépendance</p>
                    <p className="text-gray-500 text-sm">RD Congo · 1925–1961</p>
                    <p className="text-sm mt-3">Premier ministre de la République du Congo, figure emblématique de l'indépendance et du panafricanisme.</p>
                </div>

                {/* /-- Wangari Maathai / */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold">Wangari Maathai</h3>
                    <p className="text-amber-600 text-sm font-medium mb-2">Mère des Arbres</p>
                    <p className="text-gray-500 text-sm">Kenya · 1940–2011</p>
                    <p className="text-sm mt-3">Première femme africaine lauréate du prix Nobel de la paix, fondatrice du Mouvement de la Ceinture Verte.</p>
                </div>
`
                {/* /-- Léopold Sédar Senghor` / */}
                <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg transition-all">
                    <h3 className="text-xl font-semibold">Poète-Président</h3>
                    <p className="text-amber-600 text-sm font-medium mb-2">Sénégal · 1906–2001</p>
                    <p className="text-gray-500 text-sm">Kenya · 1940–2011</p>
                    <p className="text-sm mt-3">Premier président du Sénégal, poète de la Négritude et membre de l'Académie française.</p>
                </div>
            </div>
        </div>
    );
}
