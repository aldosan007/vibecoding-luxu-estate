import { createClient } from "@/lib/supabase/server";
import AdminUserList from "../components/AdminUserList";

export const metadata = { title: "Users Directory – Admin | LuxeEstate" };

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
    <>
      <AdminUserList users={userRows} />
    </>
  );
}
