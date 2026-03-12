import Link from "next/link";
import Image from "next/image";
import { User } from "@supabase/supabase-js";

export default function AdminNavbar({ user }: { user: User }) {
  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-[#152e2a] border-b border-mosque/10 dark:border-mosque/20 backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Primary Nav */}
          <div className="flex items-center gap-12">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <span className="material-symbols-outlined text-mosque text-2xl">apartment</span>
              <span className="font-bold text-xl tracking-tight text-nordic-dark dark:text-white">LuxeEstate</span>
            </Link>
            <div className="hidden md:ml-10 md:flex md:space-x-8 h-full">
              <Link
                href="/admin"
                className="inline-flex items-center px-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-mosque hover:border-mosque/30 transition-colors dark:text-gray-400"
              >
                Dashboard
              </Link>
              <Link
                href="/admin/properties"
                className="inline-flex items-center px-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-mosque hover:border-mosque/30 transition-colors dark:text-gray-400"
              >
                Listings
              </Link>
              <Link
                href="/admin/users"
                className="inline-flex items-center px-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-mosque hover:border-mosque/30 transition-colors dark:text-gray-400"
              >
                Users
              </Link>
            </div>
          </div>
          {/* Secondary Nav / Profile */}
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full text-gray-400 hover:text-mosque hover:bg-mosque/5 transition-colors">
              <span className="material-icons text-xl">notifications_none</span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
              <div className="flex flex-col items-end hidden sm:flex">
                <span className="text-sm font-semibold text-nordic-dark dark:text-white">
                  {user.user_metadata?.full_name || "Admin User"}
                </span>
                <span className="text-xs text-mosque font-medium">Administrator</span>
              </div>
              <div className="h-9 w-9 rounded-full bg-gray-200 overflow-hidden ring-2 ring-white dark:ring-mosque/20 cursor-pointer relative">
                <Image
                  alt="User profile"
                  className="object-cover"
                  src={
                    user.user_metadata?.avatar_url ||
                    "https://lh3.googleusercontent.com/aida-public/AB6AXuDOGZK5Jq_Tqk2BeXWfDxdvC2hZTk8NkXNHZOtopr3wzo5wRJePwR6Et_adclI555nmrESUtcgsw4X_Ma93qr0_RpbhJZUwJoP9VlTB7WwH1rht3HXqwi_zi2VLEQKYYZaBo4jhEYrPpHFoX77JHQvI8E2FYvsCWf_zJATSQfBVzGa4e3uMQrTLGzBJZI0D3dpIcWbedg_0ArvWQZGCyPR8Xq5oTrWnb7D7Ge2geZrlnGgv7Fy_lu3486yJYbQ7Z2nt6HyEeUrDwrk"
                  }
                  fill
                  sizes="36px"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
