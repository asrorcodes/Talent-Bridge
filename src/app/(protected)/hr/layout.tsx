"use client";
import { usePathname, useRouter } from "next/navigation";
import { AssessmentOptions, Navbar } from "@/features/protected/hr";
import SideBar from "@/features/protected/hr/layout/SideBar";
import { useEffect } from "react";
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp * 1000;
    return Date.now() > exp;
  } catch {
    return true;
  }
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const registrationStep = localStorage.getItem("registrationStep");

    if (pathname.startsWith("/hr/dashboard")) {
      if (!token || isTokenExpired(token)) {
        localStorage.clear();
        router.replace("/hr/login");
        return;
      }

      if (registrationStep !== "COMPLETED") {
        router.replace("/hr/sign-up");
        return;
      }
    }
  }, [pathname, router]);



  const hideLayout =
    pathname === "/hr/login" ||
    pathname === "/hr/sign-up" ||
    pathname === "/hr/sign-up/otp" ||
    pathname === "/hr/sign-up/information";

  if (hideLayout) {
    return <>{children}</>;
  }

  return (
    <div>
      <Navbar />
      <div className="flex min-h-screen p-10 bg-blue-50">
        <SideBar />
        <main className="flex-1">{children}</main>
      </div>
      {/* {pathname === "/hr/dashboard" || <AssessmentOptions />} */}
    </div>
  );
}
