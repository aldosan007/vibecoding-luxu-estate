import { createClient } from "@/lib/supabase/server";
import AdminUserList from "../components/AdminUserList";

export const metadata = { title: "Users Directory – Admin | LuxeEstate" };

export default async function AdminUsersPage(props: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const resolvedParams = await props.searchParams;
  const page = parseInt(resolvedParams.page || "1", 10);
  const pageSize = 10;

  const supabase = await createClient();

  const { data: users, count, error } = await supabase
    .from("admin_users_view")
    .select("user_id, role, email, full_name, avatar_url, created_at", { count: "exact" })
    .order("created_at", { ascending: false })
    .range((page - 1) * pageSize, page * pageSize - 1);

  if (error) console.error("Error fetching users:", error.message);

  const totalUsers = count || 0;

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
      <AdminUserList users={userRows} totalUsers={totalUsers} currentPage={page} pageSize={pageSize} />
    </>
  );
}
