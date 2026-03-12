"use client";

import { useState, useTransition } from "react";
import { updateUserRole } from "../actions";
import Image from "next/image";

interface UserRow {
  user_id: string;
  role: string;
  email: string | null;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
}

export default function UserRoleTable({ users }: { users: UserRow[] }) {
  const [isPending, startTransition] = useTransition();
  const [updating, setUpdating] = useState<string | null>(null);
  const [localRoles, setLocalRoles] = useState<Record<string, string>>(
    Object.fromEntries(users.map((u) => [u.user_id, u.role]))
  );

  function handleRoleChange(userId: string, newRole: "admin" | "user") {
    setUpdating(userId);
    setLocalRoles((prev) => ({ ...prev, [userId]: newRole }));
    startTransition(async () => {
      try {
        await updateUserRole(userId, newRole);
      } catch (e) {
        // Revert on error
        setLocalRoles((prev) => ({ ...prev, [userId]: users.find((u) => u.user_id === userId)?.role ?? "user" }));
        console.error(e);
      } finally {
        setUpdating(null);
      }
    });
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-nordic-dark/5 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-background-light/60">
            <tr>
              <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">User</th>
              <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">Email</th>
              <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">Joined</th>
              <th className="text-left px-6 py-3 text-nordic-dark/50 font-medium">Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-nordic-dark/5">
            {users.map((u) => {
              const isUpdating = updating === u.user_id && isPending;
              const currentRole = localRoles[u.user_id] ?? u.role;
              return (
                <tr key={u.user_id} className="hover:bg-background-light/40 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden relative shrink-0">
                        {u.avatar_url ? (
                          <Image src={u.avatar_url} alt="Avatar" fill sizes="32px" className="object-cover" />
                        ) : (
                          <span className="material-icons text-gray-400 text-xl flex items-center justify-center h-full">person</span>
                        )}
                      </div>
                      <span className="font-medium text-nordic-dark truncate max-w-[140px]">
                        {u.full_name || "—"}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-nordic-dark/60">{u.email || "—"}</td>
                  <td className="px-6 py-4 text-nordic-dark/60">
                    {new Date(u.created_at).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <select
                        value={currentRole}
                        disabled={isUpdating}
                        onChange={(e) => handleRoleChange(u.user_id, e.target.value as "admin" | "user")}
                        className={`text-sm border rounded-lg px-3 py-1.5 font-medium cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-mosque/30 ${
                          currentRole === "admin"
                            ? "bg-amber-50 border-amber-200 text-amber-700"
                            : "bg-background-light border-nordic-dark/10 text-nordic-dark/80"
                        } ${isUpdating ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                      {isUpdating && (
                        <span className="material-icons text-mosque text-base animate-spin">
                          refresh
                        </span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
