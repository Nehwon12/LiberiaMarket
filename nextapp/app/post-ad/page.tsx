import type { Metadata } from "next";
import { PostAdPage } from "@/components/pages/PostAdPage";

export const metadata: Metadata = {
  title: "Post an Ad",
  description: "Sell your items quickly. Post a free ad on LiberiaMarket and reach thousands of buyers across Liberia.",
};

export default function Page() {
  return <PostAdPage />;
}
