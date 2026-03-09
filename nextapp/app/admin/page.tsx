import type { Metadata } from "next";
import { AdminDashboardPage } from "@/components/pages/AdminDashboardPage";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "LiberiaMarket admin panel — approve ads, manage users, monitor platform activity.",
};

export default function Page() {
  return <AdminDashboardPage />;
}
