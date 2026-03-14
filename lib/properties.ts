import { supabase } from "./supabase";

export interface Property {
  id: string;
  title: string;
  description: string | null;
  location: string;
  price: number;
  period: string | null;
  beds: number;
  baths: number;
  area: number;
  year_built: number | null;
  parking: number | null;
  amenities: string[] | null;
  images: string[];
  slug: string | null;
  lat: number | null;
  lng: number | null;
  tag: string | null;
  is_rent: boolean;
  is_featured: boolean;
  is_active: boolean;
  created_at: string;
}

export interface PaginatedResult {
  data: Property[];
  count: number;
  totalPages: number;
  currentPage: number;
}

export const PAGE_SIZE = 8;

/** Fetch all featured properties (is_featured = true) */
export async function getFeaturedProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("is_featured", true)
    .eq("is_active", true)
    .order("created_at", { ascending: true })
    .limit(2);

  if (error) {
    console.error("Error fetching featured properties:", error.message);
    return [];
  }

  return data ?? [];
}

/** Fetch paginated market properties (is_featured = false) with filters */
export async function getMarketProperties(
  page: number = 1,
  filters?: {
    q?: string;
    tag?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    type?: string;
    beds?: string;
    baths?: string;
  }
): Promise<PaginatedResult> {
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from("properties")
    .select("*", { count: "exact" })
    .eq("is_featured", false)
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (filters) {
    if (filters.q) {
      const searchTerm = `%${filters.q}%`;
      query = query.or(`title.ilike.${searchTerm},location.ilike.${searchTerm},description.ilike.${searchTerm}`);
    }
    if (filters.tag && filters.tag !== 'All') {
      query = query.eq('tag', filters.tag);
    }
    if (filters.location) {
      query = query.ilike('location', `%${filters.location}%`);
    }
    if (filters.minPrice) {
      query = query.gte('price', parseInt(filters.minPrice));
    }
    if (filters.maxPrice) {
      query = query.lte('price', parseInt(filters.maxPrice));
    }
    if (filters.type && filters.type !== 'Any Type') {
      query = query.eq('tag', filters.type);
    }
    if (filters.beds) {
      query = query.gte('beds', parseInt(filters.beds));
    }
    if (filters.baths) {
      query = query.gte('baths', parseInt(filters.baths));
    }
  }

  const { data, error, count } = await query.range(from, to);

  if (error) {
    console.error("Error fetching market properties:", error.message);
    return { data: [], count: 0, totalPages: 0, currentPage: page };
  }

  const total = count ?? 0;
  const totalPages = Math.ceil(total / PAGE_SIZE);

  return {
    data: data ?? [],
    count: total,
    totalPages,
    currentPage: page,
  };
}

/** Fetch property by slug */
export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (error) {
    console.error(`Error fetching property by slug (${slug}):`, error.message);
    return null;
  }

  return data;
}
