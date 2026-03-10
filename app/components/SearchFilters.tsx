"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SearchFiltersModal from "./SearchFiltersModal";

export default function SearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [tag, setTag] = useState(searchParams.get("tag") || "All");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams({ q: query, tag: tag === "All" ? undefined : tag });
  };

  const handleTagClick = (newTag: string) => {
    setTag(newTag);
    updateParams({ q: query, tag: newTag === "All" ? undefined : newTag });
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
    // Reset to page 1 on new search
    params.set("page", "1");
    router.push(`/?${params.toString()}`);
  };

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
          placeholder="Search by city, neighborhood, or address..." 
          type="text" 
        />
        <button type="submit" className="absolute inset-y-2 right-2 px-6 bg-mosque hover:bg-mosque/90 text-white font-medium rounded-lg transition-colors flex items-center justify-center shadow-lg shadow-mosque/20">
          Search
        </button>
      </form>

      <div className="flex items-center justify-center gap-3 overflow-x-auto hide-scroll py-2 px-4 -mx-4">
        {["All", "House", "Apartment", "Villa", "Penthouse"].map((t) => (
          <button 
            key={t}
            type="button"
            onClick={() => handleTagClick(t)}
            className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-medium transition-all ${
              tag === t 
                ? "bg-nordic-dark text-white shadow-lg shadow-nordic-dark/10 hover:-translate-y-0.5" 
                : "bg-white border border-nordic-dark/5 text-nordic-muted hover:text-nordic-dark hover:border-mosque/50 hover:bg-mosque/5"
            }`}
          >
            {t}
          </button>
        ))}
        
        <div className="w-px h-6 bg-nordic-dark/10 mx-2"></div>
        
        <button 
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="whitespace-nowrap flex items-center gap-1 px-4 py-2 rounded-full text-nordic-dark font-medium text-sm hover:bg-black/5 transition-colors"
        >
          <span className="material-icons text-base">tune</span> Filters
        </button>
      </div>

      <SearchFiltersModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        initialFilters={{
           location: searchParams.get('location') || '',
           minPrice: searchParams.get('minPrice') || '',
           maxPrice: searchParams.get('maxPrice') || '',
           type: searchParams.get('type') || 'Any Type',
           beds: searchParams.get('beds') || '1',
           baths: searchParams.get('baths') || '1',
           amenities: searchParams.get('amenities') ? searchParams.get('amenities')!.split(',') : []
        }}
        onApply={(filters) => {
           updateParams({
             location: filters.location || undefined,
             minPrice: filters.minPrice || undefined,
             maxPrice: filters.maxPrice || undefined,
             type: filters.type === 'Any Type' ? undefined : filters.type,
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
