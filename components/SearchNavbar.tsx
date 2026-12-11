"use client";

import { useState } from "react";
import SiteNavbar from "@/components/SiteNavbar";
import { SearchBar } from "@/components/search/SearchBar";
import { noQuery, type Query } from "@/lib/search";

export default function SearchNavbar({
  backHref,
  backLabel,
  initialQuery,
}: {
  backHref?: string;
  backLabel?: string;
  initialQuery?: Query;
}) {
  const [query, setQuery] = useState<Query>(initialQuery ?? noQuery);

  return (
    <SiteNavbar
      tone="search"
      backHref={backHref}
      backLabel={backLabel}
      center={<SearchBar query={query} onChange={setQuery} />}
    />
  );
}
