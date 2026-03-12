"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { signOut } from "@/app/login/actions";
import type { User } from "@supabase/supabase-js";

const navItems = [
  { href: "/admin", label: "Overview", icon: "dashboard" },
  { href: "/admin/properties", label: "Properties", icon: "apartment" },
  { href: "/admin/users", label: "Users", icon: "group" },
];

export default function AdminSidebar({ user }: { user: User }) {
  const pathname = usePathname();

  return (
    <aside className="w-64 shrink-0 bg-[#0f1f1c] flex flex-col min-h-screen">
      {/* Logo */}
      <div className="h-20 flex items-center px-6 border-b border-white/10">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-mosque flex items-center justify-center">
            <span className="material-icons text-white text-lg">apartment</span>
          </div>
          <span className="text-white font-semibold text-lg tracking-tight group-hover:opacity-80 transition-opacity">
            LuxeEstate
          </span>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        <p className="text-white/30 text-xs font-semibold uppercase tracking-wider px-2 mb-3">
          Management
        </p>
        {navItems.map((item) => {
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                isActive
                  ? "bg-mosque text-white"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              }`}
            >
              <span className="material-icons text-[20px]">{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* User & sign out */}
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3 mb-3 px-1">
          <div className="w-8 h-8 rounded-full bg-gray-600 overflow-hidden relative shrink-0">
            {user.user_metadata?.avatar_url && (
              <Image
                src={user.user_metadata.avatar_url}
                alt="Avatar"
                fill
                sizes="32px"
                className="object-cover"
              />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-white text-sm font-medium truncate">
              {user.user_metadata?.full_name || user.email}
            </p>
            <p className="text-white/40 text-xs truncate">Admin</p>
          </div>
        </div>
        <form action={signOut} className="w-full">
          <button
            type="submit"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/5 transition-all"
          >
            <span className="material-icons text-[18px]">logout</span>
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
