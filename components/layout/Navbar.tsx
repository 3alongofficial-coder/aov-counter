"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Crown } from "lucide-react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "🏠 หน้าแรก" },
    { href: "/counter", label: "⚔️ Counter Pick" },
    { href: "/heroes", label: "🦸 ฮีโร่ทั้งหมด" },
    { href: "/tier-list", label: "📊 Tier List" },
  ];

  return (
    <nav className="bg-gray-900 border-b border-gray-800 sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* ส่วนซ้าย: โลโก้ */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎮</span>
            <span className="font-bold text-lg text-white">
              AOV <span className="text-yellow-400">Counter</span>
            </span>
          </Link>

          {/* ส่วนกลาง: เมนูบนจอคอม (Desktop) */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors text-sm font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* ส่วนขวา: ปุ่มเข้าสู่ระบบ / Premium (จอคอม) */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/auth/subscription"
              className="flex items-center gap-1 px-4 py-2 bg-yellow-500 text-black font-bold rounded-full text-sm hover:bg-yellow-400 transition"
            >
              <Crown size={16} />
              สมัคร Premium
            </Link>
            <Link
              href="/auth/login"
              className="px-4 py-2 border border-gray-600 text-white rounded-full text-sm hover:bg-gray-800 transition"
            >
              เข้าสู่ระบบ
            </Link>
          </div>

          {/* ส่วนขวา: ปุ่ม 3 ขีด (จอโทรศัพท์) */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* เมนูที่กางออกมาเมื่อกดปุ่ม 3 ขีด (Mobile Menu) */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 mt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-gray-800 space-y-3 mt-2">
              <Link
                href="/auth/subscription"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-yellow-500 text-black font-bold rounded-lg"
              >
                <Crown size={18} /> สมัคร Premium
              </Link>
              <Link
                href="/auth/login"
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 border border-gray-600 text-white hover:bg-gray-800 rounded-lg text-center"
              >
                เข้าสู่ระบบ
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}