"use client"
import { Footer, Navbar } from '@/features/public'

// import { Footer, Navbar } from "@/components";
import { usePathname } from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLayouthidden = ['/login', '/sign-up'].includes(pathname);
  
  return (
    <div className="min-h-screen bg-gray-50">
      {!isLayouthidden && <Navbar />}
      <main className={`${!isLayouthidden &&  'px-4 py-6'} `}>{children}</main>
      {!isLayouthidden && <Footer />}
    </div>
  );
}
