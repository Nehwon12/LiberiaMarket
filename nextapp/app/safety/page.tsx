import type { Metadata } from "next";
import { SafetyPage } from "@/components/pages/SafetyPage";

export const metadata: Metadata = {
  title: "Safety Tips",
  description: "Stay safe when buying and selling on LiberiaMarket. Learn how to avoid scams and protect yourself.",
};

export default function Page() {
  return <SafetyPage />;
}
