"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

// React Icons Imports
import { 
  HiOutlineMenuAlt2, 
  HiOutlineX, 
  HiOutlineHome, 
  HiOutlineShoppingBag, 
  HiOutlineCollection, 
  HiOutlineTag,
  HiOutlineUser
} from "react-icons/hi";
import { FiChevronDown } from "react-icons/fi";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef(null);
  const profileRef = useRef(null);

  // Define links with icons
  const navLinks = [
    { name: 'Home', href: '/', icon: <HiOutlineHome /> },
    { name: 'Products', href: '/products', icon: <HiOutlineShoppingBag /> },
    { name: 'AddProduct', href: '/Add-Product', icon: <HiOutlineCollection /> },
    { name: 'Deals', href: '/deals', icon: <HiOutlineTag /> },
  ];

  // Click Outside Logic
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) setIsMenuOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target)) setIsProfileOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className=" top-0 w-full z-50 bg-slate-900 border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between relative">
        
        {/* LEFT: MOBILE TOGGLE & LOGO */}
        <div className="flex items-center gap-4" ref={menuRef}>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-2xl text-gray-400 hover:text-white transition-colors"
          >
            {isMenuOpen ? <HiOutlineX /> : <HiOutlineMenuAlt2 />}
          </button>

          <Link href="/" className="text-xl font-bold tracking-tighter">
            STORE<span className="text-blue-500">X</span>
          </Link>

          {/* MOBILE SIDE MENU (Positioned Down of Logo) */}
          {isMenuOpen && (
            <div className="md:hidden absolute top-16 left-0 w-64 bg-slate-900 border-r border-b border-white/10 shadow-2xl py-4 z-40 animate-in slide-in-from-left duration-300">
              <div className="flex flex-col px-3 gap-1">
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold ml-4 mb-2">Menu</p>
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link 
                      key={link.name} 
                      href={link.href} 
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-all ${
                        isActive 
                        ? 'bg-blue-600/10 text-blue-500 border-l-2 border-blue-500' 
                        : 'text-gray-300 hover:bg-white/5'
                      }`}
                    >
                      <span className="text-xl">{link.icon}</span>
                      <span className="text-sm font-medium">{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* CENTER: DESKTOP NAV (Centered) */}
        <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center space-x-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-blue-400 ${
                pathname === link.href ? 'text-blue-500' : 'text-gray-400'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* RIGHT: PROFILE DROPDOWN */}
        <div className="relative" ref={profileRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-1.5 rounded-full border border-white/10 hover:border-blue-500 transition-all bg-slate-800"
          >
            <HiOutlineUser className="text-xl text-gray-300" />
            <FiChevronDown className={`text-gray-500 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-48 bg-slate-900 border border-white/10 rounded-xl shadow-2xl py-2 z-50 animate-in fade-in zoom-in duration-150">
              <Link href="/profile" className="block px-4 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white">Settings</Link>
              <Link href="/orders" className="block px-4 py-2 text-sm text-gray-400 hover:bg-white/5 hover:text-white">My Orders</Link>
              <hr className="my-2 border-white/5" />
              <button className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors">Logout</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;