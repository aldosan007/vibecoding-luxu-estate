import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export const metadata = { title: "Properties Dashboard – Admin | LuxeEstate" };

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const resolvedParams = await searchParams;
  const page = parseInt(resolvedParams.page || "1", 10);
  const pageSize = 10;
  
  const supabase = await createClient();

  // Fetch paginated properties with exact count
  const { data: properties, count } = await supabase
    .from("properties")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);

  const totalListings = count || 0;
  const activeProperties = totalListings > 0 ? Math.floor(totalListings * 0.8) : 0;
  const pendingSale = totalListings - activeProperties;
  
  const totalPages = Math.ceil(totalListings / pageSize);

  const { data: { user } } = await supabase.auth.getUser();

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white dark:bg-[#152e2a] border-b border-primary/10 dark:border-primary/20 backdrop-blur-md bg-opacity-90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
                <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg">H</div>
                <span className="font-bold text-xl tracking-tight text-nordic dark:text-white">Haven</span>
              </Link>
              <div className="hidden md:ml-10 md:flex md:space-x-8">
                <Link className="inline-flex items-center px-1 pt-1 border-b-2 border-primary text-sm font-medium text-nordic dark:text-white" href="/admin">
                  Dashboard
                </Link>
                <Link className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-primary hover:border-primary/30 transition-colors dark:text-gray-400" href="/admin/properties">
                  Listings
                </Link>
                <Link className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-primary hover:border-primary/30 transition-colors dark:text-gray-400" href="/admin/users">
                  Tenants
                </Link>
                <Link className="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-primary hover:border-primary/30 transition-colors dark:text-gray-400" href="#">
                  Finance
                </Link>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 rounded-full text-gray-400 hover:text-primary hover:bg-primary/5 transition-colors">
                <span className="material-icons text-xl">notifications_none</span>
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
                <div className="flex flex-col items-end hidden sm:flex">
                  <span className="text-sm font-semibold text-nordic dark:text-white">{user?.user_metadata?.full_name || "Alex Morgan"}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400">Premium Agent</span>
                </div>
                <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white dark:ring-primary/20 cursor-pointer">
                  <img 
                    alt="User profile" 
                    className="h-full w-full object-cover" 
                    src={user?.user_metadata?.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuDOGZK5Jq_Tqk2BeXWfDxdvC2hZTk8NkXNHZOtopr3wzo5wRJePwR6Et_adclI555nmrESUtcgsw4X_Ma93qr0_RpbhJZUwJoP9VlTB7WwH1rht3HXqwi_zi2VLEQKYYZaBo4jhEYrPpHFoX77JHQvI8E2FYvsCWf_zJATSQfBVzGa4e3uMQrTLGzBJZI0D3dpIcWbedg_0ArvWQZGCyPR8Xq5oTrWnb7D7Ge2geZrlnGgv7Fy_lu3486yJYbQ7Z2nt6HyEeUrDwrk"}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-nordic dark:text-white tracking-tight">My Properties</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your portfolio and track performance.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-white dark:bg-[#152e2a] border border-gray-200 dark:border-primary/30 text-nordic dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-primary/10 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm inline-flex items-center gap-2">
              <span className="material-icons text-base">filter_list</span> Filter
            </button>
            <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md shadow-primary/20 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2">
              <span className="material-icons text-base">add</span> Add New Property
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-[#152e2a] p-5 rounded-xl border border-primary/10 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Listings</p>
              <p className="text-2xl font-bold text-nordic dark:text-white mt-1">{totalListings}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <span className="material-icons">apartment</span>
            </div>
          </div>
          <div className="bg-white dark:bg-[#152e2a] p-5 rounded-xl border border-primary/10 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Properties</p>
              <p className="text-2xl font-bold text-nordic dark:text-white mt-1">{activeProperties}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-hint-green flex items-center justify-center text-primary">
              <span className="material-icons">check_circle</span>
            </div>
          </div>
          <div className="bg-white dark:bg-[#152e2a] p-5 rounded-xl border border-primary/10 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Pending Sale</p>
              <p className="text-2xl font-bold text-nordic dark:text-white mt-1">{pendingSale}</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center text-orange-600 dark:text-orange-400">
              <span className="material-icons">pending</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#152e2a] rounded-xl shadow-sm border border-gray-200 dark:border-primary/20 overflow-hidden">
          <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50/50 dark:bg-primary/5 border-b border-gray-100 dark:border-primary/10 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            <div className="col-span-6">Property Details</div>
            <div className="col-span-2">Price</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {properties?.map((p, index) => {
            const isPending = index % 5 === 1;
            const isSold = index % 5 === 3;
            const defaultImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuAk2ZSdNOQ0gAXqtE2fb8NByvZ3XDhK1eHyPrIVVzkKRxP--gmwVUs_dFtYH7ySMZBDJ9dUfLhxw1HqhJRxo0T5qrmKZz1GjWXADnSf4hEPvVDRm0aKTl3gRRF5M9S5wRufLo8fKI5Py_un_8jurvEW2rsKLVZXiOt9hZvHtaEHizJmZZC2ncBfdpPfu9UtyE_aFK_1NSxqRUcAyEWvWqLel7QMCA0_DAS7ch6BAEubDCw3iSjElZ-uF5TUlSkdQudUUhJJJ83mUuI";
            const imageUrl = p.images?.[0] || defaultImg;

            return (
              <div key={p.id} className="group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 border-b border-gray-100 dark:border-primary/10 hover:bg-background-light dark:hover:bg-primary/5 transition-colors items-center">
                <div className="col-span-12 md:col-span-6 flex gap-4 items-center">
                  <div className="relative h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200">
                    <img alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" src={imageUrl} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-nordic dark:text-white group-hover:text-primary transition-colors cursor-pointer truncate max-w-[200px] sm:max-w-xs">{p.title}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-[200px] sm:max-w-xs">{p.location}</p>
                    <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400 dark:text-gray-500">
                      <span className="flex items-center gap-1"><span className="material-icons text-[14px]">bed</span> {p.beds} Beds</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                      <span className="flex items-center gap-1"><span className="material-icons text-[14px]">bathtub</span> {p.baths} Baths</span>
                      <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                      <span>{p.area} sqft</span>
                    </div>
                  </div>
                </div>

                <div className="col-span-6 md:col-span-2">
                  <div className="text-base font-semibold text-nordic dark:text-gray-200">${Number(p.price).toLocaleString()}</div>
                  <div className="text-xs text-gray-400">{p.is_rent ? `Monthly: $${Number(p.price).toLocaleString()}` : "For Sale"}</div>
                </div>

                <div className="col-span-6 md:col-span-2">
                  {isPending ? (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mr-1.5"></span>
                      Pending
                    </span>
                  ) : isSold ? (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mr-1.5"></span>
                      Sold
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-hint-green text-primary border border-primary/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5"></span>
                      Active
                    </span>
                  )}
                </div>

                <div className="col-span-12 md:col-span-2 flex items-center justify-end gap-2">
                  <button className="p-2 rounded-lg text-gray-400 hover:text-primary hover:bg-hint-green/30 transition-all tooltip-trigger" title="Edit Property">
                    <span className="material-icons text-xl">edit</span>
                  </button>
                  <button className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all tooltip-trigger" title="Delete Property">
                    <span className="material-icons text-xl">delete_outline</span>
                  </button>
                </div>
              </div>
            );
          })}

          <div className="px-6 py-4 border-t border-gray-100 dark:border-primary/20 flex items-center justify-between bg-gray-50/50 dark:bg-primary/5">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              Showing <span className="font-medium text-nordic dark:text-white">{(page - 1) * pageSize + 1}</span> to <span className="font-medium text-nordic dark:text-white">{Math.min(page * pageSize, totalListings)}</span> of <span className="font-medium text-nordic dark:text-white">{totalListings}</span> results
            </div>
            <div className="flex gap-2">
              {page > 1 ? (
                <Link href={`/admin?page=${page - 1}`} className="px-3 py-1 text-sm border border-gray-200 dark:border-primary/30 rounded-md text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-primary/20 transition-colors">
                  Previous
                </Link>
              ) : (
                <button disabled className="px-3 py-1 text-sm border border-gray-200 dark:border-primary/30 rounded-md text-gray-600 dark:text-gray-300 disabled:opacity-50">
                  Previous
                </button>
              )}
              {page < totalPages ? (
                <Link href={`/admin?page=${page + 1}`} className="px-3 py-1 text-sm border border-gray-200 dark:border-primary/30 rounded-md text-gray-600 dark:text-gray-300 hover:bg-white dark:hover:bg-primary/20 transition-colors">
                  Next
                </Link>
              ) : (
                <button disabled className="px-3 py-1 text-sm border border-gray-200 dark:border-primary/30 rounded-md text-gray-600 dark:text-gray-300 disabled:opacity-50">
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-auto border-t border-gray-200 dark:border-primary/20 bg-white dark:bg-[#152e2a]">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-400 dark:text-gray-500">© 2026 Haven Property Management. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
