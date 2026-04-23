// components/SearchBar.tsx
"use client";

import { useState } from "react";

export default function SearchBar({ onSearch }: any) {
  const [query, setQuery] = useState("");

  return (
    <input
      type="text"
      placeholder="Rechercher un pays..."
      className="border p-2 rounded w-full"
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        onSearch(e.target.value);
      }}
    />
  );
}