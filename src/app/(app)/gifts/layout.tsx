import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";

// Private app area: login is free, but a session is required.
// Public pages (homepage, guides, knowledge-base, calculators) stay open.
export default async function AuthGuardLayout({ children }: { children: ReactNode }) {
  const session = await getSession();
  if (!session) {
    redirect("/login");
  }
  return <>{children}</>;
}
