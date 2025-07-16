import { Footer, Navbar } from "@/components";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="px-4 py-6 ">{children}</main>
      <Footer />
    </div>
  );
}
