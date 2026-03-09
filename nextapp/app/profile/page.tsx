import { redirect } from "next/navigation";

// Profile redirects to the dashboard profile tab
export default function ProfilePage() {
  redirect("/dashboard");
}
