import { Navbar, SideBar } from "@/features/protected/index";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div >
      <Navbar />
      <div className="flex min-h-screen p-5 bg-blue-50">
        <SideBar />
        <main className="flex-1 p-4">{children}</main>
      </div>
    </div>
  );
}
