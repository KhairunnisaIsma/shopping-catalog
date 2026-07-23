"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useState } from "react";
import CartDrawer from "@/components/cart/CartDrawer";

export default function Navbar() {
  const items = useSelector((state: RootState) => state.cart.items);
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo Baru */}
          <Link
            href="/"
            className="text-3xl font-bold tracking-tight flex items-center gap-1"
          >
            <span className="text-[#293286]">Shop</span>
            <span className="text-[#015E45]">Catalog</span>
            <span className="text-[#F2C430]">-</span>
          </Link>

          {/* Cart Icon - Kuning */}
          <button
            onClick={() => setIsOpen(true)}
            className="relative p-3 bg-[#F2C430] hover:bg-amber-400 rounded-full transition shadow-md"
          >
            <ShoppingCart className="w-6 h-6 text-[#293286]" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-[#293286] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border border-[#293286]">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      <CartDrawer isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}