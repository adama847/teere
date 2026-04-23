// components/CountryCard.tsx
import Link from "next/link";

export default function CountryCard({ country }: any) {
  return (
    <Link href={`/countries/${country.slug}`}>
      <div className="border rounded-xl p-4 hover:shadow-lg transition">
        <img src={country.flag} className="w-full h-40 object-cover rounded" />
        <h2 className="text-lg font-semibold mt-2">{country.name}</h2>
        <p className="text-sm text-gray-500">{country.region}</p>
      </div>
    </Link>
  );
}