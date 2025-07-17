"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/assets/icons/Logo.png";
import { Button } from "@/components/ui/button";

const Navbar: React.FC = () => {
  const pathname = usePathname();
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Career", href: "/career" },
    { name: "Candidates", href: "/candidate" },
    { name: "About us", href: "/about" },
  ];

  return (
    <div className="flex items-center justify-between w-full px-10 py-4 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-12">
        <Link href="/">
          <Image src={Logo} alt="Logo" />
        </Link>
        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  pathname === item.href
                    ? "text-green-600"
                    : "text-gray-800 hover:text-green-600"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex items-center gap-4">
        <select
          className="text-sm font-medium text-gray-800 bg-gray-100 border-none rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-600 transition-colors duration-200"
          name="language"
          id="language"
        >
          <option value="en">EN</option>
          <option value="ru">RU</option>
          <option value="uz">UZ</option>
        </select>
        <Link href="/dashboard">
          <button className="py-2 px-5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors duration-200 shadow-md">
            Login as Talent
          </button>
        </Link>
      </div>
      <Button variant="outline">Button</Button>
    </div>
  );
};

export default Navbar;
