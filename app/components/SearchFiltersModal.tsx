"use client";

import { useState, useEffect } from "react";

export interface FilterState {
  location: string;
  minPrice: string;
  maxPrice: string;
  type: string;
  beds: string;
  baths: string;
  amenities: string[];
}

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialFilters: FilterState;
  onApply: (filters: FilterState) => void;
}

export default function SearchFiltersModal({ isOpen, onClose, initialFilters, onApply }: Props) {
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // Sync state if modal is reopened with new URL params
  useEffect(() => {
    if (isOpen) {
      setFilters(initialFilters);
    }
  }, [isOpen, initialFilters]);

  if (!isOpen) return null;

  const handleAmenityToggle = (amenity: string) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const amenitiesList = [
    { id: "pool", label: "Swimming Pool", icon: "pool" },
    { id: "gym", label: "Gym", icon: "fitness_center" },
    { id: "parking", label: "Parking", icon: "local_parking" },
    { id: "ac", label: "Air Conditioning", icon: "ac_unit" },
    { id: "wifi", label: "High-speed Wifi", icon: "wifi" },
    { id: "patio", label: "Patio / Terrace", icon: "deck" },
  ];

  return (
    <>
      <div className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm z-50 transition-opacity" onClick={onClose}></div>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <main className="pointer-events-auto relative w-full max-w-2xl bg-white rounded-xl shadow-2xl flex flex-col max-h-[90vh]">
          
          <header className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-white rounded-t-xl sticky top-0 z-30">
            <h1 className="text-2xl font-semibold tracking-tight text-gray-900">Filters</h1>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500">
              <span className="material-icons">close</span>
            </button>
          </header>

          <div className="flex-1 overflow-y-auto no-scrollbar p-8 space-y-10">
            
            <section>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Location</label>
              <div className="relative group">
                <span className="material-icons absolute left-4 top-3.5 text-gray-400 group-focus-within:text-mosque transition-colors">location_on</span>
                <input 
                  value={filters.location}
                  onChange={(e) => setFilters(f => ({ ...f, location: e.target.value }))}
                  className="w-full pl-12 pr-4 py-3 bg-[#f5f8f6] border-0 rounded-lg text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-mosque focus:bg-white transition-all shadow-sm" 
                  placeholder="City, neighborhood, or address" 
                  type="text" 
                />
              </div>
            </section>

            <section>
              <div className="flex justify-between items-end mb-4">
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Price Range</label>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#f5f8f6] p-3 rounded-lg border border-transparent focus-within:border-mosque/30 transition-colors">
                  <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">Min Price</label>
                  <div className="flex items-center">
                    <span className="text-gray-400 mr-1">$</span>
                    <input 
                      value={filters.minPrice}
                      onChange={(e) => setFilters(f => ({ ...f, minPrice: e.target.value }))}
                      className="w-full bg-transparent border-0 p-0 text-gray-900 font-medium focus:ring-0 text-sm" 
                      type="number" 
                      placeholder="0"
                    />
                  </div>
                </div>
                <div className="bg-[#f5f8f6] p-3 rounded-lg border border-transparent focus-within:border-mosque/30 transition-colors">
                  <label className="block text-[10px] text-gray-500 uppercase font-medium mb-1">Max Price</label>
                  <div className="flex items-center">
                    <span className="text-gray-400 mr-1">$</span>
                    <input 
                      value={filters.maxPrice}
                      onChange={(e) => setFilters(f => ({ ...f, maxPrice: e.target.value }))}
                      className="w-full bg-transparent border-0 p-0 text-gray-900 font-medium focus:ring-0 text-sm" 
                      type="number" 
                      placeholder="Any"
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Property Type</label>
                <div className="relative">
                  <select 
                    value={filters.type}
                    onChange={(e) => setFilters(f => ({ ...f, type: e.target.value }))}
                    className="w-full bg-[#f5f8f6] border-0 rounded-lg py-3 pl-4 pr-10 text-gray-900 appearance-none focus:ring-2 focus:ring-mosque cursor-pointer"
                  >
                    <option>Any Type</option>
                    <option>House</option>
                    <option>Apartment</option>
                    <option>Condo</option>
                    <option>Townhouse</option>
                    <option>Villa</option>
                    <option>Penthouse</option>
                  </select>
                  <span className="material-icons absolute right-3 top-3 text-gray-400 pointer-events-none">expand_more</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Bedrooms</span>
                  <div className="flex items-center space-x-3 bg-[#f5f8f6] rounded-full p-1">
                    <button 
                      onClick={() => setFilters(f => ({ ...f, beds: String(Math.max(1, parseInt(f.beds || "1") - 1)) }))}
                      className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-mosque transition-colors"
                    >
                      <span className="material-icons text-base">remove</span>
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">{filters.beds}+</span>
                    <button 
                      onClick={() => setFilters(f => ({ ...f, beds: String(parseInt(f.beds || "1") + 1) }))}
                      className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-mosque hover:bg-mosque hover:text-white transition-colors"
                    >
                      <span className="material-icons text-base">add</span>
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">Bathrooms</span>
                  <div className="flex items-center space-x-3 bg-[#f5f8f6] rounded-full p-1">
                    <button 
                      onClick={() => setFilters(f => ({ ...f, baths: String(Math.max(1, parseInt(f.baths || "1") - 1)) }))}
                      className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-500 hover:text-mosque transition-colors"
                    >
                      <span className="material-icons text-base">remove</span>
                    </button>
                    <span className="text-sm font-semibold w-4 text-center">{filters.baths}+</span>
                    <button 
                      onClick={() => setFilters(f => ({ ...f, baths: String(parseInt(f.baths || "1") + 1) }))}
                      className="w-8 h-8 rounded-full bg-white shadow-sm flex items-center justify-center text-mosque hover:bg-mosque hover:text-white transition-colors"
                    >
                      <span className="material-icons text-base">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">Amenities & Features</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {amenitiesList.map((amenity) => {
                  const isActive = filters.amenities.includes(amenity.id);
                  return (
                    <label key={amenity.id} className="cursor-pointer group relative">
                      <input 
                        className="peer sr-only" 
                        type="checkbox" 
                        checked={isActive}
                        onChange={() => handleAmenityToggle(amenity.id)}
                      />
                      <div className={`h-full px-4 py-3 rounded-lg border text-sm flex items-center justify-center gap-2 transition-all ${
                        isActive 
                          ? "border-mosque bg-mosque/10 text-mosque font-medium" 
                          : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
                      }`}>
                        <span className={`material-icons text-lg ${isActive ? "" : "text-gray-400 group-hover:text-gray-500"}`}>
                          {amenity.icon}
                        </span>
                        {amenity.label}
                      </div>
                      {isActive && (
                        <div className="absolute top-2 right-2 w-2 h-2 bg-mosque rounded-full opacity-100 transition-opacity"></div>
                      )}
                    </label>
                  );
                })}
              </div>
            </section>

          </div>

          <footer className="bg-white border-t border-gray-100 px-8 py-6 sticky bottom-0 z-30 flex items-center justify-between rounded-b-xl">
            <button 
              onClick={() => setFilters({ location: '', minPrice: '', maxPrice: '', type: 'Any Type', beds: '1', baths: '1', amenities: [] })}
              className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors underline decoration-gray-300 underline-offset-4"
            >
              Clear all filters
            </button>
            <button 
              onClick={() => onApply(filters)}
              className="bg-mosque hover:bg-mosque/90 text-white px-8 py-3 rounded-lg font-medium shadow-lg shadow-mosque/30 transition-all hover:shadow-mosque/40 flex items-center gap-2 transform active:scale-95"
            >
              Apply Filters
              <span className="material-icons text-sm">arrow_forward</span>
            </button>
          </footer>

        </main>
      </div>
    </>
  );
}
