import { createClient } from "@/lib/supabase/server";
import UserRoleTable from "../components/UserRoleTable";

export const metadata = { title: "Users – Admin | LuxeEstate" };

export default async function AdminUsersPage() {
  const supabase = await createClient();

  // Query the admin_users_view which joins user_roles with auth.users metadata
  const { data: users, error } = await supabase
    .from("admin_users_view")
    .select("user_id, role, email, full_name, avatar_url, created_at")
    .order("created_at", { ascending: false });

  if (error) console.error("Error fetching users:", error.message);

  const userRows =
    users?.map((u) => ({
      user_id: u.user_id as string,
      role: u.role as string,
      email: u.email as string | null,
      full_name: u.full_name as string | null,
      avatar_url: u.avatar_url as string | null,
      created_at: u.created_at as string,
    })) ?? [];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-nordic-dark">Users</h1>
        <p className="text-nordic-dark/60 text-sm mt-1">
          {userRows.length} registered user{userRows.length !== 1 ? "s" : ""}.
          Change roles from the dropdown.
        </p>
      </div>
      <UserRoleTable users={userRows} />
    </div>
  );
}
