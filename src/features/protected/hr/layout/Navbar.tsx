"use client";
import { useState, useEffect, useRef } from "react";
import Bro from "@/assets/icons/bro.svg";
import notificationBadge from "@/assets/icons/notification-badge.svg";
import calendarIcon from "@/assets/icons/calendar.svg";
import Link from "next/link";
import {
  FaRocket,
  FaLock,
  FaVolumeUp,
  FaCircle,
  FaUser,
  FaSignOutAlt,
  FaTrophy,
  FaQuestionCircle,
  FaBuilding,
} from "react-icons/fa";
import Image from "next/image";
import { usePathname } from "next/navigation";
import Statistic from "./statistic/Statistic";
import { useLogout } from "../login/hooks/useLogout";
import NotificationPanel from "../../talent/layout/components/NotificationPanel";
import { useNotifications } from "../../talent/layout/hooks/useNotifications";

const Navbar: React.FC = () => {
  const [openMenu, setOpenMenu] = useState<"status" | "profile" | null>(null);
  const [selectedOption, setSelectedOption] = useState("Ready to interview");
  const pathname = usePathname();
  const logout = useLogout();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { notifications, count, markAsRead, markAllAsRead, isLoading } =
    useNotifications(0, 10);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div>
      <div
        className="flex items-center justify-between w-full px-10 py-4 border-b border-[#FFFFFF1A]"
        style={{
          background: "linear-gradient(271.73deg, #2D8934 0%, #166727 100%)",
        }}
      >
        <Link href="/talent/dashboard">
          <h1 className="text-white text-2xl font-semibold">Talent bridge</h1>
        </Link>

        <div ref={dropdownRef} className="flex items-center gap-4 relative">
          {/* Notifications Button */}
          <span
            onClick={() => setOpen(true)}
            className="bg-[#1C7229] p-2 sm:p-3 rounded-[10px] sm:rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition relative"
          >
            <Image
              src={notificationBadge}
              alt="notification"
              width={20}
              height={20}
              className="w-5 h-5"
            />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 text-white text-[10px] flex items-center justify-center">
                {count}
              </span>
            )}
          </span>

          {/* Heart */}
          <span className="bg-[#1C7229] p-3 rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition">
            <Image src={calendarIcon} alt="favorites" />
          </span>

          {/* Profile Dropdown */}
          <div className="relative">
            <div
              className="flex items-center gap-3 bg-[#1C7229] px-4 py-2 rounded-[12px] cursor-pointer hover:bg-[#1a5e26] transition"
              onClick={() =>
                setOpenMenu(openMenu === "profile" ? null : "profile")
              }
            >
              <Image
                src={Bro}
                alt="Profile"
                width={28}
                height={28}
                className="rounded-full border-2 border-blue-100"
              />
              <span className="text-xs text-white">
                {openMenu === "profile" ? (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {" "}
                    <path
                      d="M11.9473 10.0467L4.05371 10.0467C3.8603 10.0467 3.75969 9.81099 3.89648 9.67167L6.03418 7.53397L7.34668 6.2205C7.70475 5.86242 8.28841 5.86242 8.64648 6.2205L12.0996 9.67362C12.2388 9.81279 12.1402 10.0463 11.9473 10.0467Z"
                      fill="white"
                      stroke="white"
                    />{" "}
                  </svg>
                ) : (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {" "}
                    <path
                      d="M4.05273 5.95333H11.9463C12.1397 5.95333 12.2403 6.18901 12.1035 6.32833L9.96582 8.46603L8.65332 9.7795C8.29525 10.1376 7.71159 10.1376 7.35352 9.7795L3.90039 6.32638C3.76122 6.1872 3.85978 5.95368 4.05273 5.95333Z"
                      fill="white"
                      stroke="white"
                    />{" "}
                  </svg>
                )}
              </span>
            </div>

            {openMenu === "profile" && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-20 border">
                <div className="p-4 border-b">
                  <div className="flex items-center gap-3">
                    <Image
                      src={Bro}
                      alt="Profile"
                      width={40}
                      height={40}
                      className="rounded-full border-2 border-blue-100"
                    />
                    <div>
                      <h3 className="font-medium">John Doe</h3>
                      <p className="text-xs text-gray-500">john@example.com</p>
                    </div>
                  </div>
                </div>

                <div className="py-1">
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
                  >
                    <FaUser /> Edit Profile
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
                  >
                    <FaTrophy /> Achievements
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
                  >
                    <FaBuilding /> Edit company
                  </Link>
                </div>

                <div className="py-1 border-t">
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 hover:bg-gray-50"
                  >
                    <FaQuestionCircle /> Help Center
                  </Link>
                </div>

                {/* Logout */}
                <div className="py-1 border-t">
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-2 text-red-600 hover:bg-gray-50"
                  >
                    <FaSignOutAlt /> Logout
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Notification Panel */}
          <NotificationPanel
            open={open}
            onClose={() => setOpen(false)}
            onMarkAllRead={() => markAllAsRead()}
            onToggleRead={(id) => markAsRead(id)}
            notifications={
              isLoading
                ? []
                : notifications.map((n) => ({
                    id: n.id,
                    title: n.title,
                    message: n.content,
                    date: new Date(n.createdAt).toLocaleString(),
                    type: n.isRead ? "success" : "warning",
                    isRead: n.isRead,
                  }))
            }
          />
        </div>
      </div>

      {pathname === "/hr/dashboard" && <Statistic />}
    </div>
  );
};

export default Navbar;
