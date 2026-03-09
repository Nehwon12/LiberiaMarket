import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingsPage } from "@/components/pages/ListingsPage";

export const metadata: Metadata = {
  title: "Browse Listings",
  description: "Search and filter thousands of listings for cars, phones, real estate and more across Liberia.",
};

export default function Page() {
  // Suspense boundary required because ListingsPage calls useSearchParams()
  return (
    <Suspense fallback={<div className="flex items-center justify-center min-h-screen text-gray-400">Loading listings…</div>}>
      <ListingsPage />
    </Suspense>
  );
}
