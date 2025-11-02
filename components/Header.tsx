'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">V</span>
            </div>
            <span className="font-bold text-xl gradient-text">VideoAI</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            <Link
              href="/"
              className={`${
                isActive('/') ? 'text-purple-600 font-semibold' : 'text-gray-600 hover:text-gray-900'
              } transition-colors`}
            >
              Home
            </Link>
            <Link
              href="/generate"
              className={`${
                isActive('/generate') ? 'text-purple-600 font-semibold' : 'text-gray-600 hover:text-gray-900'
              } transition-colors`}
            >
              Generate
            </Link>
            <Link
              href="/gallery"
              className={`${
                isActive('/gallery') ? 'text-purple-600 font-semibold' : 'text-gray-600 hover:text-gray-900'
              } transition-colors`}
            >
              Gallery
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
              Sign In
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white gradient-bg rounded-lg hover:opacity-90 transition-opacity">
              Get Started
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
