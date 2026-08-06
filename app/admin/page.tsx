import { redirect } from "next/navigation";
import { AdminDashboard } from "@/components/admin-dashboard";
import { isAdminSessionAuthenticated } from "@/lib/admin-auth";

export default async function AdminPage() {
  if (!(await isAdminSessionAuthenticated())) {
    redirect("/admin/login");
  }

  return <AdminDashboard />;
}
