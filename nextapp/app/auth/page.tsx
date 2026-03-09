import type { Metadata } from "next";
import { AuthPage } from "@/components/pages/AuthPage";

export const metadata: Metadata = {
  title: "Sign In / Register",
};

export default function Page() {
  return <AuthPage />;
}
