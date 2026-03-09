/** Shared Property shape used by card components (camelCase to match existing components) */
export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  period?: string;
  beds: number;
  baths: number;
  area: number;
  imageUrl: string;
  images?: string[];
  slug?: string;
  lat?: number;
  lng?: number;
  tag?: string;
  isRent?: boolean;
}
