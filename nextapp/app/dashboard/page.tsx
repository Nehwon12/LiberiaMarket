import type { Metadata } from "next";
import { DashboardPage } from "@/components/pages/DashboardPage";

export const metadata: Metadata = {
  title: "My Dashboard",
  description: "Manage your ads, saved listings, messages, and profile on LiberiaMarket.",
};

export default function Page() {
  return <DashboardPage />;
}
