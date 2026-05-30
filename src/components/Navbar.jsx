"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-slate-950 text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold text-sky-400"
        >
          DriveEase
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-sky-400">
            Home
          </Link>

          <Link href="/cars" className="hover:text-sky-400">
            Cars
          </Link>

          <Link href="/bookings" className="hover:text-sky-400">
            Bookings
          </Link>

          <Link href="/login">
            <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700">
              Login
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}