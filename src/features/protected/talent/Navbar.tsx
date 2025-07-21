"use client";
import { useState } from "react";
import Bro from "@/assets/icons/bro.svg";
import Link from "next/link";

import {
  FaHeart,
  FaBell,
  FaRocket,
  FaLock,
  FaVolumeUp,
  FaCircle,
  FaUser,
  FaSignOutAlt,
  FaCog,
  FaTrophy,
  FaBullhorn,
  FaQuestionCircle,
} from "react-icons/fa";
import Image from "next/image";
import { Statistic } from "./index";
import { usePathname } from "next/navigation";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Ready to interview");

  const options = [
    {
      value: "Ready to interview",
      color: "#2ECC71",
      description:
        "You're actively looking for new work and ready to interview. Your job profile will be visible to startups.",
      percentage: "4%",
      icon: <FaRocket className="text-blue-500" />,
    },
    {
      value: "Open to offers",
      color: "#F39C12",
      description:
        "You're not looking but open to hear about new opportunities. Your job profile will be visible to startups.",
      icon: <FaVolumeUp className="text-orange-500" />,
    },
    {
      value: "Closed to offers",
      color: "#E74C3C",
      description:
        "You're not looking and don't want to hear about new opportunities. Your job profile will be hidden to startups.",
      icon: <FaLock className="text-red-500" />,
    },
  ];

  return (
    <div>
      <div
        className="flex items-center justify-between w-full px-10 py-4 border-b-2 border-[#07B012]"
        style={{
          background: "linear-gradient(271.73deg, #2D8934 0%, #166727 100%)",
        }}
      >
        <Link href="/dashboard">
          <h1 className="text-white text-2xl font-semibold">Talent bridge</h1>
        </Link>
        <div className="flex items-center gap-4 relative">
          <span className="bg-[#1C7229] p-3 rounded-lg text-white hover:bg-[#1a5e26] transition-colors cursor-pointer">
            <FaBell className="text-xl" />
          </span>
          <span className="bg-[#1C7229] p-3 rounded-lg text-white hover:bg-[#1a5e26] transition-colors cursor-pointer">
            <FaHeart className="text-lg" />
          </span>

          {/* Status Dropdown */}
          <div className="relative">
            <button
              className="bg-[#1C7229] px-4 py-2 rounded-lg text-white flex items-center gap-2 hover:bg-[#1a5e26] transition-colors w-[230px] justify-between"
              onClick={() => setIsOpen(!isOpen)}
            >
              <div className="flex items-center gap-2">
                <FaCircle
                  className="text-xs"
                  style={{
                    color: options.find((opt) => opt.value === selectedOption)
                      ?.color,
                  }}
                />
                <span className="truncate">{selectedOption}</span>
              </div>
              <span className="text-xs">{isOpen ? "▲" : "▼"}</span>
            </button>
            {isOpen && (
              <div className="absolute right-0 mt-2 w-[400px] bg-white rounded-lg shadow-xl z-10 overflow-hidden border border-gray-100">
                {options.map((option, index) => (
                  <div
                    key={index}
                    className={`p-3 hover:bg-gray-50 cursor-pointer transition-colors ${
                      selectedOption === option.value ? "bg-gray-50" : ""
                    }`}
                    onClick={() => {
                      setSelectedOption(option.value);
                      setIsOpen(false);
                    }}
                  >
                    <div className="flex items-start gap-3 border border-gray-200 rounded-lg p-3 hover:bg-green-50">
                      <span className="text-lg mt-0.5">{option.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-gray-900 truncate">
                            {option.value}
                          </p>
                          {option.percentage && (
                            <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded-full whitespace-nowrap">
                              {option.percentage}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {option.description}
                        </p>
                      </div>
                      <FaCircle
                        className="text-xs mt-1.5 flex-shrink-0"
                        style={{ color: option.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative">
            <div
              className="flex justify-between items-center gap-3 bg-[#1C7229] px-4 py-2 rounded-lg cursor-pointer hover:bg-[#1a5e26] transition-colors"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
            >
              <div className="flex items-center gap-2">
                <Image
                  src={Bro}
                  alt="Profile"
                  width={28}
                  height={28}
                  className="rounded-full border-2 border-blue-100"
                />
              </div>
              <span className="text-xs text-white">
                {isProfileOpen ? "▲" : "▼"}
              </span>
            </div>
            {isProfileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-20 border border-gray-100 overflow-hidden">
                {/* Profile Header */}
                <div className="p-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <Image
                      src={Bro}
                      alt="Profile"
                      width={40}
                      height={40}
                      className="rounded-full border-2 border-blue-100"
                    />
                    <div>
                      <h3 className="font-medium text-gray-900">John Doe</h3>
                      <p className="text-xs text-gray-500">john@example.com</p>
                    </div>
                  </div>
                </div>

                {/* Personal Section */}
                <div className="py-1">
                  <h4 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Personal
                  </h4>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <FaUser className="text-gray-500 flex-shrink-0" />
                    <span>Edit Profile</span>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <FaCog className="text-gray-500 flex-shrink-0" />
                    <span>Settings</span>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <FaBell className="text-gray-500 flex-shrink-0" />
                    <span>Notifications</span>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <FaTrophy className="text-gray-500 flex-shrink-0" />
                    <span>Achievements</span>
                  </Link>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <FaBullhorn className="text-gray-500 flex-shrink-0" />
                    <span>Referrals</span>
                  </Link>
                </div>

                {/* Support Section */}
                <div className="py-1 border-t border-gray-100">
                  <h4 className="px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Support
                  </h4>
                  <Link
                    href="#"
                    className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    <FaQuestionCircle className="text-gray-500 flex-shrink-0" />
                    <span>Help Center</span>
                  </Link>
                </div>

                {/* Logout */}
                <div className="py-1 border-t border-gray-100">
                  <button
                    onClick={() => {
                      alert("Logging out...");
                      setIsProfileOpen(false);
                    }}
                    className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                  >
                    <FaSignOutAlt className="text-red-500 flex-shrink-0" />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {pathname === "/dashboard" ? <Statistic /> : ""}
    </div>
  );
};

export default Navbar;
