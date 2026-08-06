import { redirect } from "next/navigation";
import { AdminLogin } from "@/components/admin-login";
import { getAdminConfig, isAdminSessionAuthenticated } from "@/lib/admin-auth";

export default async function AdminLoginPage() {
  if (await isAdminSessionAuthenticated()) {
    redirect("/admin");
  }

  return <AdminLogin configured={Boolean(getAdminConfig())} />;
}
