import type { Metadata } from "next";
import { ListingsPage } from "@/components/pages/ListingsPage";

export const metadata: Metadata = {
  title: "Browse Listings",
  description: "Search and filter thousands of listings for cars, phones, real estate and more across Liberia.",
};

export default function Page() {
  return <ListingsPage />;
}
