// src/components/Nav.tsx
import React, { useState, useMemo, useRef, useEffect } from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";

interface NavProps {
  onCartClick: () => void;
  cartCount: number;
  onSearchChange?: (q: string) => void;
  onSelectProduct?: (p: Product) => void;
  onHomeClick?: () => void;
  onCategoryClick?: (category: string) => void;
  onServiceClick?: () => void;
  onContactClick?: () => void;
}

const Nav: React.FC<NavProps> = ({ onCartClick, cartCount, onSearchChange, onSelectProduct, onHomeClick, onCategoryClick, onServiceClick, onContactClick }) => {
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [focused, setFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [catOpen, setCatOpen] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const catRef = useRef<HTMLDivElement | null>(null);
  const categories = Array.from(new Set(products.map((p) => p.category)));
  const catIcons: { [key: string]: string } = {
    CPU: "🖥️",
    Mainboard: "⚙️",
    "VGA Card": "🎮",
    Memory: "💾",
    "M.2": "📀",
  };

  // debounce input
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query.trim()), 220);
    return () => clearTimeout(t);
  }, [query]);

  // notify parent when debounced changes
  useEffect(() => {
    onSearchChange?.(debounced);
  }, [debounced, onSearchChange]);

  // click-away: ปิดเมนู category เมื่อคลิกนอก
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      if (catOpen) {
        if (catRef.current && !catRef.current.contains(target) && containerRef.current && !containerRef.current.contains(target)) {
          setCatOpen(false);
        }
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [catOpen]);

  const results = useMemo(() => {
    const q = debounced.toLowerCase();
    if (!q) return [] as Product[];
    return products
      .filter((p) => (p.name + " " + (p.brand || "")).toLowerCase().includes(q))
      .slice(0, 6);
  }, [debounced]);

  useEffect(() => {
    // reset active index when results change
    setActiveIndex(results.length ? 0 : -1);
  }, [results]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const sel = results[activeIndex >= 0 ? activeIndex : 0];
      if (sel) selectProduct(sel);
    } else if (e.key === "Escape") {
      setFocused(false);
    }
  };

  const selectProduct = (p: Product) => {
    setQuery(p.name);
    setDebounced(p.name);
    onSearchChange?.(p.name);
    setFocused(false);
    onSelectProduct?.(p);
  };

  return (
    <nav className="w-full bg-blue-600 text-white shadow-md">
      <div className="w-full flex items-center px-6 py-3">
        {/* LEFT: Logo */}
        <div className="flex items-center flex-shrink-0">
          <h1 className="text-2xl font-bold">Comnajud</h1>
        </div>

        {/* MIDDLE: Search (takes available space) */}
        <div className="flex-1 flex justify-start px-6">
          <div className="hidden md:flex items-center px-3 py-1 w-96 relative" ref={containerRef}>
          <div className="flex items-center w-full bg-white rounded-lg shadow-sm">
            <input
              type="text"
              placeholder="ค้นหาสินค้า..."
              className="w-full p-2 outline-none text-sm text-black rounded-l-lg bg-transparent"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 150)}
              onKeyDown={handleKeyDown}
            />
            <div className="pr-3 text-gray-500">🔎</div>
          </div>

          {/* Dropdown */}
          {focused && results.length > 0 && (
            <div className="absolute top-full left-0 mt-2 w-full bg-white text-gray-800 rounded-xl shadow-lg z-50 overflow-hidden border divide-y divide-gray-100">
              {results.map((p, idx) => (
                <button
                  key={p.id}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => selectProduct(p)}
                  className={`w-full flex items-center gap-3 px-3 py-3 hover:bg-gray-50 transition ${idx === activeIndex ? 'bg-gray-50' : 'bg-white'}`}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-md overflow-hidden">
                    <img src={p.image || 'https://via.placeholder.com/48'} alt={p.name} className="max-w-full max-h-full object-contain" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="text-sm font-semibold text-gray-900 leading-tight truncate">{p.name}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wide mt-1">{p.brand} • {p.category}</div>
                  </div>
                  <div className="text-sm font-extrabold text-orange-600">{p.price?.toLocaleString() || ''}</div>
                </button>
              ))}
            </div>
          )}
          </div>
        </div>

        {/* RIGHT: Menu + Cart */}
        <div className="flex items-center gap-4 justify-end flex-shrink-0">
          <ul className="hidden md:flex items-center gap-4 font-semibold">
            <li className="cursor-pointer hover:text-gray-200" onClick={onHomeClick}>Home</li>
            <li className="relative">
              <button onClick={() => setCatOpen((s) => !s)} className="cursor-pointer hover:text-white/90 flex items-center gap-1 bg-transparent px-2 py-1 rounded focus:outline-none focus:ring-0">
                Category
                <span className="text-xs ml-1">▾</span>
              </button>
              {catOpen && (
                <div ref={catRef} className="absolute top-full right-0 mt-2 w-72 bg-white text-gray-800 rounded-xl shadow-lg z-50 overflow-hidden border border-gray-100">
                  <div className="px-3 py-2 bg-white">
                    <div className="text-sm font-semibold text-gray-700">หมวดหมู่สินค้า</div>
                  </div>
                  <div className="max-h-64 overflow-y-auto divide-y divide-gray-100 bg-white custom-scroll">
                    {categories.map((cat) => {
                      const count = products.filter((p) => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            onCategoryClick?.(cat);
                            setCatOpen(false);
                          }}
                          className="w-full flex items-center gap-3 px-3 py-3 bg-white text-gray-900 hover:bg-gray-50 transition text-left"
                        >
                          <div className="w-12 h-12 flex items-center justify-center bg-white border border-gray-100 rounded-md overflow-hidden">
                            <div className="text-lg text-blue-600">{catIcons[cat] || '📦'}</div>
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">{cat}</div>
                            <div className="text-xs text-gray-500 mt-0.5">{count} สินค้า</div>
                          </div>
                          <div className="text-sm font-semibold text-orange-600">ดู</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </li>
            <li className="cursor-pointer hover:text-gray-200" onClick={onServiceClick}>Service</li>
            <li className="cursor-pointer hover:text-gray-200" onClick={onContactClick}>Contact</li>
          </ul>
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
