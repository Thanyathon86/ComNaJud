// src/components/Nav.tsx
import React from "react";

interface NavProps {
  onCartClick: () => void;
  cartCount: number;
}

const Nav: React.FC<NavProps> = ({ onCartClick, cartCount }) => {
  return (
    <nav className="w-full bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        
        {/* Logo */}
        <h1 className="text-2xl font-bold">Comnajud</h1>

        {/* MENU */}
        <ul className="hidden md:flex gap-6 font-semibold">
          <li className="cursor-pointer hover:text-gray-200">Home</li>
          <li className="cursor-pointer hover:text-gray-200">Category</li>
          <li className="cursor-pointer hover:text-gray-200">Service</li>
          <li className="cursor-pointer hover:text-gray-200">Contact</li>
        </ul>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-white text-black px-3 py-1 rounded-lg w-80">
          <input
            type="text"
            placeholder="ค้นหาสินค้า..."
            className="w-full p-1 outline-none text-sm"
          />
        </div>

        {/* Cart Button */}
        <div className="flex items-center gap-4">
          <button
            onClick={onCartClick}
            className="relative bg-orange-500 px-4 py-2 rounded hover:bg-orange-600"
          >
            🛒 ตะกร้า
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Nav;
