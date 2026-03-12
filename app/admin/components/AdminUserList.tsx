"use client";

import { useState, useTransition } from "react";
import { updateUserRole } from "../actions";
import Link from "next/link";

interface UserRow {
  user_id: string;
  role: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
}

export default function AdminUserList({ 
  users, 
  totalUsers = 0, 
  currentPage = 1, 
  pageSize = 10 
}: { 
  users: UserRow[];
  totalUsers?: number;
  currentPage?: number;
  pageSize?: number;
}) {
  const [isPending, startTransition] = useTransition();
  const [updating, setUpdating] = useState<string | null>(null);
  const [localRoles, setLocalRoles] = useState<Record<string, string>>(
    Object.fromEntries(users.map((u) => [u.user_id, u.role]))
  );
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  function handleRoleChange(userId: string, newRole: "admin" | "user") {
    setUpdating(userId);
    setLocalRoles((prev) => ({ ...prev, [userId]: newRole }));
    setOpenDropdownId(null);
    startTransition(async () => {
      try {
        await updateUserRole(userId, newRole);
      } catch (e) {
        setLocalRoles((prev) => ({
          ...prev,
          [userId]: users.find((u) => u.user_id === userId)?.role ?? "user",
        }));
        console.error(e);
      } finally {
        setUpdating(null);
      }
    });
  }

  const totalPages = Math.ceil(totalUsers / pageSize);

  return (
    <>
      <nav className="bg-card-white border-b border-nordic/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-12">
            <Link href="/" className="flex-shrink-0 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">apartment</span>
              <span className="font-bold text-lg text-nordic tracking-tight">LuxeEstate</span>
            </Link>
            <div className="hidden md:flex space-x-8">
              <Link className="text-nordic/60 hover:text-primary px-1 py-2 text-sm font-medium transition-colors" href="/admin">Dashboard</Link>
              <Link className="text-nordic/60 hover:text-primary px-1 py-2 text-sm font-medium transition-colors" href="/admin/properties">Listings</Link>
              <span className="text-primary border-b-2 border-primary px-1 py-2 text-sm font-medium">Users</span>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <button className="text-nordic/60 hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-xl">search</span>
            </button>
            <button className="text-nordic/60 hover:text-primary transition-colors relative">
              <span className="material-symbols-outlined text-xl">notifications</span>
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
            </button>
            <button className="flex items-center gap-2 ml-2">
              <div className="h-8 w-8 rounded-full bg-nordic/10 flex items-center justify-center overflow-hidden border border-nordic/10">
                <span className="material-symbols-outlined text-nordic/60 text-lg">person</span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      <header className="w-full pt-8 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-nordic dark:text-white">User Directory</h1>
            <p className="text-nordic/60 dark:text-gray-400 mt-1 text-sm">Manage user access and roles for your properties.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
            <div className="relative group w-full md:w-80">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="material-icons text-nordic/40 group-focus-within:text-primary text-xl">search</span>
              </div>
              <input className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-white dark:bg-gray-800 text-nordic dark:text-white shadow-soft placeholder-nordic/30 focus:ring-2 focus:ring-primary focus:bg-white transition-all text-sm" placeholder="Search by name, email..." type="text"/>
            </div>
            <button className="inline-flex items-center justify-center px-4 py-2.5 border border-primary text-sm font-medium rounded-lg text-primary bg-transparent hover:bg-primary/5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors whitespace-nowrap">
              <span className="material-icons text-lg mr-2">add</span>
              Add User
            </button>
          </div>
        </div>
        <div className="mt-8 flex gap-6 border-b border-nordic/10 overflow-x-auto hide-scroll">
          <button className="pb-3 text-sm font-semibold text-primary border-b-2 border-primary whitespace-nowrap">All Users</button>
          <button className="pb-3 text-sm font-medium text-nordic/60 hover:text-nordic transition-colors whitespace-nowrap">Agents</button>
          <button className="pb-3 text-sm font-medium text-nordic/60 hover:text-nordic transition-colors whitespace-nowrap">Brokers</button>
          <button className="pb-3 text-sm font-medium text-nordic/60 hover:text-nordic transition-colors whitespace-nowrap">Admins</button>
        </div>
      </header>
      
      <main className="flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full pb-12 space-y-4">
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 text-xs font-semibold uppercase tracking-wider text-nordic/50 mb-2">
          <div className="col-span-4">User Details</div>
          <div className="col-span-3">Role &amp; Status</div>
          <div className="col-span-3">Performance</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {users.map((u, index) => {
          const isUpdating = updating === u.user_id && isPending;
          const currentRole = localRoles[u.user_id] ?? u.role;
          const isAdmin = currentRole === "admin";
          const dropdownOpen = openDropdownId === u.user_id;
          
          // Mimic the HTML design cards alternating active/normal
          const cardClass = isAdmin 
            ? "user-card group relative bg-active-green dark:bg-primary/20 rounded-xl p-5 shadow-sm border border-transparent hover:shadow-soft flex flex-col md:grid md:grid-cols-12 gap-4 items-center z-10"
            : "user-card group relative bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:bg-active-green dark:hover:bg-primary/20 flex flex-col md:grid md:grid-cols-12 gap-4 items-center z-10";

          return (
            <div key={u.user_id} className={cardClass}>
              <div className="col-span-12 md:col-span-4 flex items-center w-full">
                <div className="relative flex-shrink-0">
                  <img 
                    alt={`Portrait of ${u.full_name || 'User'}`} 
                    className={`h-12 w-12 rounded-full object-cover ${isAdmin ? 'border-2 border-white dark:border-primary' : ''}`} 
                    src={u.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuC56qX3A4ZIRCJqxha17327kptmQpANrrIT6CLj09DTQ7ZLjB0fF9cMlC1MCJKAs3hr5oUDilNrCcdzUdLAZtwX25YQblIBzVpUSa4XfyFc_WJDGvW0T1svVr884aNmze31Cl_2UkKik03EROGXyke1i6PuTAZaAtf8yMN8xLPJIAdQ5Gc1m_SqkCpADlwXPZ8fL-BWzj4Ck3PpZ1GjAGsyq9Ul9L3SmH_UnJzI-NbipFCmtQI2JJiB0TiUhogRjIBNn8TCUkubVhs"} 
                  />
                  {!isAdmin && <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-400 ring-2 ring-white"></span>}
                </div>
                <div className="ml-4 overflow-hidden">
                  <div className="text-sm font-bold text-nordic dark:text-white truncate">{u.full_name || 'Unknown User'}</div>
                  <div className="text-xs text-nordic/70 dark:text-gray-300 truncate">{u.email}</div>
                  <div className="mt-1 text-[10px] px-2 py-0.5 inline-block bg-gray-50 dark:bg-white/10 rounded text-nordic/50 dark:text-gray-400 group-hover:bg-white/50 transition-colors">ID: #{u.user_id.substring(0,8).toUpperCase()}</div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-3 w-full flex items-center justify-between md:justify-start gap-4">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${isAdmin ? 'bg-primary/10 text-primary' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'}`}>
                  {isAdmin ? 'Administrator' : 'User'}
                </span>
                <div className="flex items-center text-xs text-nordic/60 dark:text-gray-400">
                  <span className="material-icons text-[14px] mr-1 text-primary">check_circle</span>
                  Active
                </div>
              </div>
              <div className="col-span-12 md:col-span-3 w-full grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-nordic/50">Properties</div>
                  <div className="text-sm font-semibold text-nordic dark:text-white">{index * 4 + 8}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-nordic/50">Sales (YTD)</div>
                  <div className="text-sm font-semibold text-nordic dark:text-white">${index + 1}.2M</div>
                </div>
              </div>
              <div className="col-span-12 md:col-span-2 w-full flex justify-end relative">
                <button 
                  onClick={() => setOpenDropdownId(dropdownOpen ? null : u.user_id)}
                  className={`inline-flex items-center px-4 py-2 border shadow-sm text-xs font-medium rounded-lg focus:outline-none transition-colors w-full md:w-auto justify-center ${isAdmin ? 'border-nordic/10 bg-white dark:bg-gray-800 text-nordic hover:bg-nordic hover:text-white' : 'border-gray-200 dark:border-gray-600 bg-transparent text-nordic/70 dark:text-gray-300 hover:border-nordic hover:text-nordic dark:hover:text-white dark:hover:border-gray-400 group-hover:bg-white group-hover:shadow-sm'}`}
                >
                  {isUpdating ? "Saving..." : "Change Role"}
                  <span className="material-icons text-[16px] ml-2">{dropdownOpen ? "expand_less" : "expand_more"}</span>
                </button>
                {dropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpenDropdownId(null)}></div>
                    <div className="absolute top-full right-0 mt-2 w-48 rounded-lg shadow-dropdown bg-primary ring-1 ring-black ring-opacity-5 focus:outline-none overflow-hidden z-50 origin-top-right animate-fade-in-down">
                      <div className="py-1">
                        <button onClick={() => handleRoleChange(u.user_id, "admin")} className="w-full text-left group flex items-center px-4 py-3 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors">
                          <span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">shield</span>
                          Administrator
                        </button>
                        <button onClick={() => handleRoleChange(u.user_id, "user")} className="w-full text-left group flex items-center px-4 py-3 text-xs text-white/70 hover:bg-white/10 hover:text-white transition-colors">
                          <span className="material-icons text-sm mr-3 text-white/50 group-hover:text-white">person</span>
                          User
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </main>
      <footer className="mt-auto border-t border-nordic/5 bg-background-light dark:bg-background-dark py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-nordic/60 dark:text-gray-400">
                Showing <span className="font-medium text-nordic dark:text-white">{(currentPage - 1) * pageSize + 1}</span> to <span className="font-medium text-nordic dark:text-white">{Math.min(currentPage * pageSize, totalUsers)}</span> of <span className="font-medium text-nordic dark:text-white">{totalUsers}</span> users
              </p>
            </div>
            <div>
              <nav aria-label="Pagination" className="relative z-0 inline-flex rounded-md shadow-none -space-x-px">
                {currentPage > 1 ? (
                  <Link href={`/admin/users?page=${currentPage - 1}`} className="relative inline-flex items-center px-2 py-2 rounded-l-md text-sm font-medium text-nordic/50 hover:text-primary transition-colors">
                    <span className="sr-only">Previous</span>
                    <span className="material-icons text-xl">chevron_left</span>
                  </Link>
                ) : (
                  <button disabled className="relative inline-flex items-center px-2 py-2 rounded-l-md text-sm font-medium text-nordic/30 disabled:opacity-50">
                    <span className="sr-only">Previous</span>
                    <span className="material-icons text-xl">chevron_left</span>
                  </button>
                )}
                <a aria-current="page" className="z-10 bg-primary text-white relative inline-flex items-center px-4 py-2 text-sm font-medium rounded-md mx-1 shadow-sm" href="#">
                  {currentPage}
                </a>
                {currentPage < totalPages ? (
                  <Link href={`/admin/users?page=${currentPage + 1}`} className="relative inline-flex items-center px-2 py-2 rounded-r-md text-sm font-medium text-nordic/50 hover:text-primary transition-colors">
                    <span className="sr-only">Next</span>
                    <span className="material-icons text-xl">chevron_right</span>
                  </Link>
                ) : (
                  <button disabled className="relative inline-flex items-center px-2 py-2 rounded-r-md text-sm font-medium text-nordic/30 disabled:opacity-50">
                    <span className="sr-only">Next</span>
                    <span className="material-icons text-xl">chevron_right</span>
                  </button>
                )}
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
