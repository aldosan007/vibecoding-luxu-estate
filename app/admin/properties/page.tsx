import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "Properties – Admin | LuxeEstate" };

export default async function AdminPropertiesPage() {
  const supabase = await createClient();
  const { data: properties } = await supabase
    .from("properties")
    .select(
      "id, title, location, price, is_rent, is_featured, beds, baths, area, created_at"
    )
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-nordic-dark">Properties</h1>
        <p className="text-nordic-dark/60 text-sm mt-1">
          All {properties?.length ?? 0} properties in your database.
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-nordic-dark/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-background-light/60">
              <tr>
                <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">
                  Title
                </th>
                <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">
                  Location
                </th>
                <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">
                  Price
                </th>
                <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">
                  Type
                </th>
                <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">
                  Beds / Baths
                </th>
                <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">
                  Featured
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-nordic-dark/5">
              {properties?.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-background-light/40 transition-colors"
                >
                  <td className="px-6 py-4 font-medium text-nordic-dark max-w-[200px]">
                    <p className="truncate">{p.title}</p>
                  </td>
                  <td className="px-6 py-4 text-nordic-dark/60">{p.location}</td>
                  <td className="px-6 py-4 text-nordic-dark font-semibold">
                    ${Number(p.price).toLocaleString()}
                    {p.is_rent && (
                      <span className="text-xs text-nordic-dark/40 font-normal ml-1">
                        /mo
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        p.is_rent
                          ? "bg-blue-50 text-blue-700"
                          : "bg-emerald-50 text-emerald-700"
                      }`}
                    >
                      {p.is_rent ? "Rent" : "Sale"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-nordic-dark/70">
                    {String(p.beds)} bd · {String(p.baths)} ba
                  </td>
                  <td className="px-6 py-4">
                    {p.is_featured ? (
                      <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700">
                        ★ Featured
                      </span>
                    ) : (
                      <span className="text-nordic-dark/30 text-xs">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
