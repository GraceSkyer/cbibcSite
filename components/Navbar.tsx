"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Landmark } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition">
            <Landmark className="h-8 w-8" />
            <span className="font-bold text-xl">世界中心银行</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="hover:text-blue-200 transition">
              首页
            </Link>
            <Link href="/education" className="hover:text-blue-200 transition">
              金融科普
            </Link>
            <Link href="/blockchain" className="hover:text-blue-200 transition">
              链上央行
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-800 transition"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block py-2 px-4 hover:bg-blue-800 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              首页
            </Link>
            <Link
              href="/education"
              className="block py-2 px-4 hover:bg-blue-800 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              金融科普
            </Link>
            <Link
              href="/blockchain"
              className="block py-2 px-4 hover:bg-blue-800 rounded transition"
              onClick={() => setIsOpen(false)}
            >
              链上央行
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

