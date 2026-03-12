"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

export default function AdminNavbar({
  userFullName,
  avatarUrl,
}: {
  userFullName: string;
  avatarUrl: string;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const supabase = createClient();

  const handleLogout = async () => {
    setLoggingOut(true);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  const links = [
    { name: "Dashboard", href: "/admin", exact: true },
    { name: "Listings", href: "/admin/properties", exact: false },
    { name: "Tenants", href: "/admin/users", exact: false },
    { name: "Finance", href: "#", exact: false },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-primary/10 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-bold text-lg">H</div>
              <span className="font-bold text-xl tracking-tight text-nordic">Haven</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              {links.map((link) => {
                const isActive = link.exact
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`inline-flex items-center h-full px-3 pt-1 border-b-2 text-sm transition-colors ${
                      isActive
                        ? "border-primary text-primary font-bold bg-primary/5"
                        : "border-transparent text-gray-500 font-medium hover:text-primary hover:border-primary/30 hover:bg-gray-50/50"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-gray-400 hover:text-primary hover:bg-primary/5 transition-colors">
              <span className="material-icons text-xl">notifications_none</span>
            </button>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="px-3 py-1.5 rounded-lg text-sm font-medium text-red-600 border border-transparent hover:bg-red-50 hover:border-red-100 transition-all flex items-center gap-2"
              title="Logout"
            >
              <span className="material-icons text-[18px]">logout</span>
              <span className="hidden sm:inline">{loggingOut ? "..." : "Logout"}</span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-semibold text-nordic">{userFullName}</span>
                <span className="text-xs text-gray-500">Premium Agent</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white cursor-pointer relative">
                <img
                  alt="User profile"
                  className="h-full w-full object-cover"
                  src={avatarUrl}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
