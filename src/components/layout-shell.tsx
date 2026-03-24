"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/components/navbar";
import FooterSection from "@/components/footer-section";

export function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <FooterSection />
    </>
  );
}
