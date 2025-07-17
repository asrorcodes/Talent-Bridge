import React from "react";
import Link from "next/link";
import { IoHome } from "react-icons/io5";
import { RiFileList2Line } from "react-icons/ri";
import { MdStar } from "react-icons/md";
import { FiMessageSquare } from "react-icons/fi";
import { BiSearch } from "react-icons/bi";
import { BsPerson } from "react-icons/bs";

const SideBar = () => {
  return (
    <div className="w-64 min-h-screen  p-4">
      <nav className="space-y-2">
        <Link
          href="/dashboard"
          className="flex items-center gap-3 p-2 text-gray-800 hover:bg-blue-100 rounded-md transition-colors"
        >
          <IoHome className="text-xl" />
          <span className="text-sm font-medium">Home</span>
        </Link>
        <Link
          href="/assessments"
          className="flex items-center gap-3 p-2 text-gray-500 hover:bg-blue-100 rounded-md transition-colors"
        >
          <RiFileList2Line className="text-xl" />
          <span className="text-sm font-medium">Assessments</span>
        </Link>
        <Link
          href="/achievements"
          className="flex items-center gap-3 p-2 text-gray-500 hover:bg-blue-100 rounded-md transition-colors"
        >
          <MdStar className="text-xl" />
          <span className="text-sm font-medium">Achievements</span>
        </Link>
        <Link
          href="/messages"
          className="flex items-center gap-3 p-2 text-gray-500 hover:bg-blue-100 rounded-md transition-colors"
        >
          <FiMessageSquare className="text-xl" />
          <span className="text-sm font-medium">Messages</span>
        </Link>
        <Link
          href="/discover"
          className="flex items-center gap-3 p-2 text-gray-500 hover:bg-blue-100 rounded-md transition-colors"
        >
          <BiSearch className="text-xl" />
          <span className="text-sm font-medium">Discover</span>
        </Link>
        <Link
          href="/profile"
          className="flex items-center gap-3 p-2 text-gray-500 hover:bg-blue-100 rounded-md transition-colors"
        >
          <BsPerson className="text-xl" />
          <span className="text-sm font-medium">Profile</span>
        </Link>
      </nav>
    </div>
  );
};

export default SideBar;
