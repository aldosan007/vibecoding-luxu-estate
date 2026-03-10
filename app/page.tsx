import Navbar from "./components/Navbar";
import FeaturedCard from "./components/FeaturedCard";
import PropertyCard from "./components/PropertyCard";
import Pagination from "./components/Pagination/Pagination";
import SearchFilters from "./components/SearchFilters";
import { getFeaturedProperties, getMarketProperties } from "../lib/properties";
import type { Property } from "../lib/properties";
import { getTranslations } from "next-intl/server";

interface HomeProps {
  searchParams: Promise<{ 
    page?: string;
    q?: string;
    tag?: string;
    location?: string;
    minPrice?: string;
    maxPrice?: string;
    type?: string;
    beds?: string;
    baths?: string;
  }>;
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const currentPage = Math.max(1, parseInt(params.page ?? "1", 10));
  const t = await getTranslations("home");

  const isFilterApplied = Boolean(
    params.q || params.tag || params.location || params.minPrice || params.maxPrice || params.type || params.beds || params.baths
  );

  const [featuredProperties, marketResult] = await Promise.all([
    isFilterApplied ? Promise.resolve([]) : getFeaturedProperties(),
    getMarketProperties(currentPage, {
      q: params.q,
      tag: params.tag,
      location: params.location,
      minPrice: params.minPrice,
      maxPrice: params.maxPrice,
      type: params.type,
      beds: params.beds,
      baths: params.baths,
    }),
  ]);

  const { data: marketProperties, totalPages } = marketResult;

  // Adapt Supabase snake_case shape to the component prop shape expected by cards
  const toCardProp = (p: Property) => ({
    id: p.id,
    title: p.title,
    location: p.location,
    price: p.price,
    period: p.period ?? undefined,
    beds: p.beds,
    baths: p.baths,
    area: p.area,
    images: p.images,
    slug: p.slug ?? undefined,
    tag: p.tag ?? undefined,
    isRent: p.is_rent,
  });

  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <section className="py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-nordic-dark leading-tight">
              {t("heroTitle")} <span className="relative inline-block">
                <span className="relative z-10 font-medium">{t("heroHighlight")}</span>
                <span className="absolute bottom-2 left-0 w-full h-3 bg-mosque/20 -rotate-1 z-0"></span>
              </span>.
            </h1>

            <SearchFilters />
          </div>
        </section>

        {!isFilterApplied && featuredProperties.length > 0 && (
          <section className="mb-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl font-light text-nordic-dark">{t("featuredTitle")}</h2>
                <p className="text-nordic-muted mt-1 text-sm">{t("featuredSubtitle")}</p>
              </div>
              <a className="hidden sm:flex items-center gap-1 text-sm font-medium text-mosque hover:opacity-70 transition-opacity" href="#">
                {t("viewAll")} <span className="material-icons text-sm">arrow_forward</span>
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {featuredProperties.map((property) => (
                <FeaturedCard key={property.id} property={toCardProp(property)} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-light text-nordic-dark">{t("marketTitle")}</h2>
              <p className="text-nordic-muted mt-1 text-sm">{t("marketSubtitle")}</p>
            </div>
            <div className="hidden md:flex bg-white p-1 rounded-lg">
              <button className="px-4 py-1.5 rounded-md text-sm font-medium bg-nordic-dark text-white shadow-sm">{t("filterAll")}</button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark">{t("filterBuy")}</button>
              <button className="px-4 py-1.5 rounded-md text-sm font-medium text-nordic-muted hover:text-nordic-dark">{t("filterRent")}</button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {marketProperties.map((property) => (
              <PropertyCard 
                key={property.id} 
                property={toCardProp(property)} 
              />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} />
        </section>
      </main>
    </>
  );
}
