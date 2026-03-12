import { createClient } from "@/lib/supabase/server";
import Link from "next/link";

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  // Fetch stats
  const [
    { count: totalProperties },
    { count: totalUsers },
    { count: totalAdmins },
  ] = await Promise.all([
    supabase.from("properties").select("*", { count: "exact", head: true }),
    supabase.from("user_roles").select("*", { count: "exact", head: true }),
    supabase
      .from("user_roles")
      .select("*", { count: "exact", head: true })
      .eq("role", "admin"),
  ]);

  // Fetch latest 5 properties
  const { data: recentProperties } = await supabase
    .from("properties")
    .select("id, title, location, price, is_rent, is_featured, created_at")
    .order("created_at", { ascending: false })
    .limit(5);

  const stats = [
    {
      label: "Total Properties",
      value: totalProperties ?? 0,
      icon: "apartment",
      color: "bg-mosque/10 text-mosque",
    },
    {
      label: "Total Users",
      value: totalUsers ?? 0,
      icon: "group",
      color: "bg-blue-50 text-blue-700",
    },
    {
      label: "Admins",
      value: totalAdmins ?? 0,
      icon: "admin_panel_settings",
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Regular Users",
      value: (totalUsers ?? 0) - (totalAdmins ?? 0),
      icon: "person",
      color: "bg-emerald-50 text-emerald-700",
    },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-nordic-dark">Overview</h1>
        <p className="text-nordic-dark/60 text-sm mt-1">
          Welcome to the LuxeEstate admin dashboard.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-5 shadow-sm border border-nordic-dark/5"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm text-nordic-dark/60 font-medium">{stat.label}</p>
              <span className={`material-icons text-xl p-2 rounded-xl ${stat.color}`}>
                {stat.icon}
              </span>
            </div>
            <p className="text-3xl font-bold text-nordic-dark">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent properties */}
      <div className="bg-white rounded-2xl shadow-sm border border-nordic-dark/5 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-nordic-dark/5">
          <h2 className="text-base font-semibold text-nordic-dark">
            Recent Properties
          </h2>
          <Link
            href="/admin/properties"
            className="text-sm text-mosque font-medium hover:opacity-70 transition-opacity"
          >
            View all →
          </Link>
        </div>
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
              </tr>
            </thead>
            <tbody className="divide-y divide-nordic-dark/5">
              {recentProperties?.map((p) => (
                <tr key={p.id} className="hover:bg-background-light/40 transition-colors">
                  <td className="px-6 py-4 font-medium text-nordic-dark truncate max-w-[200px]">
                    {p.title}
                  </td>
                  <td className="px-6 py-4 text-nordic-dark/60">{p.location}</td>
                  <td className="px-6 py-4 text-nordic-dark font-semibold">
                    ${Number(p.price).toLocaleString()}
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
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
