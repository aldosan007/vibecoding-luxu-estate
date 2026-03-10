"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SearchFiltersModal from "./SearchFiltersModal";
import { useTranslations } from "next-intl";

export default function SearchFilters() {
  const t = useTranslations("searchFilters");
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const currentTag = searchParams.get("tag") || t("all");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ q: query, tag: currentTag === t("all") ? undefined : currentTag });
  };

  const handleTagClick = (newTag: string) => {
    updateParams({ q: query, tag: newTag === t("all") ? undefined : newTag });
  };

  const updateParams = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
    });
    params.set("page", "1");
    router.push(`/?${params.toString()}`);
  };

  const tags = [
    { key: "all", label: t("all") },
    { key: "house", label: t("house") },
    { key: "apartment", label: t("apartment") },
    { key: "villa", label: t("villa") },
    { key: "penthouse", label: t("penthouse") },
  ];

  return (
    <>
      <form onSubmit={handleSearch} className="relative group max-w-2xl mx-auto mb-8">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <span className="material-icons text-nordic-muted text-2xl group-focus-within:text-mosque transition-colors">search</span>
        </div>
        <input 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="block w-full pl-12 pr-4 py-4 rounded-xl border-none bg-white text-nordic-dark shadow-soft placeholder-nordic-muted/60 focus:ring-2 focus:ring-mosque focus:bg-white transition-all text-lg" 
          placeholder={t("placeholder")} 
          type="text" 
        />
        <button type="submit" className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20">
          {t("search")}
        </button>
      </form>

      <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
        {tags.map(({ key, label }) => (
          <button 
            key={key}
            type="button"
            onClick={() => handleTagClick(label)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
              currentTag === label
                ? "bg-nordic-dark text-white shadow-lg shadow-nordic-dark/10 hover:-translate-y-0.5" 
                : "bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5"
            }`}
          >
            {label}
          </button>
        ))}
        
        <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
        
        <button 
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark font-medium text-sm hover:bg-black/5 transition-colors"
        >
          <span className="material-icons text-base">tune</span> {t("filters")}
        </button>
      </div>

      <SearchFiltersModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialFilters={{
           location: searchParams.get('location') || '',
           minPrice: searchParams.get('minPrice') || '',
           maxPrice: searchParams.get('maxPrice') || '',
           type: searchParams.get('type') || '',
           beds: searchParams.get('beds') || '1',
           baths: searchParams.get('baths') || '1',
           amenities: searchParams.get('amenities') ? searchParams.get('amenities')!.split(',') : []
        }}
        onApply={(filters) => {
           updateParams({
             location: filters.location || undefined,
             minPrice: filters.minPrice || undefined,
             maxPrice: filters.maxPrice || undefined,
             type: filters.type || undefined,
             beds: filters.beds || undefined,
             baths: filters.baths || undefined,
             amenities: filters.amenities.length > 0 ? filters.amenities.join(',') : undefined
           });
           setIsModalOpen(false);
        }}
      />
    </>
  );
}
