'use client';

import Link from 'next/link';
import { useAuth } from '../hooks/useAuth';
import { LogOut, Menu, X, Car } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push('/');
  };

  return (
    <nav className="sticky top-0 z-40 w-full bg-white border-b border-orange-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="bg-orange-100 p-2 rounded-xl group-hover:bg-orange-500 transition-colors">
                <Car className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Drive<span className="text-orange-500">Now</span></span>
            </Link>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link href="/" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Beranda</Link>
            <Link href="/vehicles" className="text-gray-600 hover:text-orange-500 font-medium transition-colors">Daftar Kendaraan</Link>
            
            {user ? (
              <div className="flex items-center gap-4 border-l pl-4 border-gray-200">
                <Link href="/dashboard" className="text-gray-900 font-semibold hover:text-orange-500 transition-colors">
                  {user.name}
                </Link>
                {user.role === 'admin' && (
                  <Link href="/dashboard/vehicles" className="text-sm bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-medium hover:bg-orange-200 transition-colors">
                    Admin Panel
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-medium transition-all shadow-md shadow-orange-200 hover:shadow-lg hover:shadow-orange-300"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-orange-500 focus:outline-none p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b shadow-lg absolute w-full animate-in slide-in-from-top-2">
          <div className="px-4 pt-2 pb-6 space-y-3">
            <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md font-medium">
              Beranda
            </Link>
            <Link href="/vehicles" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-700 hover:text-orange-500 hover:bg-orange-50 rounded-md font-medium">
              Daftar Kendaraan
            </Link>
            
            {user ? (
              <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
                <Link href="/dashboard" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-orange-600 font-semibold hover:bg-orange-50 rounded-md">
                  Dashboard ({user.name})
                </Link>
                {user.role === 'admin' && (
                  <Link href="/dashboard/vehicles" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-orange-700 bg-orange-50 font-semibold hover:bg-orange-100 rounded-md">
                    Manajemen Kendaraan (Admin)
                  </Link>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setIsOpen(false);
                  }}
                  className="flex items-center w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md font-medium"
                >
                  <LogOut className="w-5 h-5 mr-2" /> Logout
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-gray-100">
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-orange-500 text-white px-4 py-2 rounded-full font-medium shadow-md"
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
