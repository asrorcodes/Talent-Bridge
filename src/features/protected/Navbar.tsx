"use client";

import Image from "next/image";
import Link from "next/link";
import Logo from "@/assets/icons/Logo.png";

const Navbar: React.FC = () => {
  return (
    <div className="flex items-center justify-between w-full px-10 py-4 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-12">
        <Link href="/">
          <Image src={Logo} alt="Logo" />
        </Link>
      </div>
      <div className="flex items-center gap-4"></div>
    </div>
  );
};

export default Navbar;
