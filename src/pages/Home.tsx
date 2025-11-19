import React from "react";
import { products } from "../data/products";
import type { Product } from "../data/products";

interface HomeProps {
  onProductClick?: (product: Product) => void;
  onShoppingClick?: () => void;
  onCategoryClick?: (category: string) => void;
}

const Home: React.FC<HomeProps> = ({ onProductClick, onShoppingClick, onCategoryClick }) => {
  // Get featured products (first 4)
  const featured = products.slice(0, 4);
  
  // Group products by category
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">ยินดีต้อนรับสู่ Comnajud</h1>
          <p className="text-xl text-gray-100 mb-8">
            ชุดคอมพิวเตอร์และอุปกรณ์ที่ดีที่สุดในราคาที่เหมาะสม
          </p>
          <button
            onClick={onShoppingClick}
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg text-lg transition"
          >
            🛍️ เริ่มช้อปปิ้ง
          </button>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">📌 สินค้าแนะนำ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((p) => (
              <div
                key={p.id}
                onClick={() => onProductClick?.(p)}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1 cursor-pointer overflow-hidden"
              >
                <div className="h-48 bg-gray-100 flex items-center justify-center">
                  <img
                    src={p.image || "https://via.placeholder.com/200"}
                    alt={p.name}
                    className="max-w-full max-h-full object-contain p-4"
                  />
                </div>
                <div className="p-4">
                  <p className="text-orange-600 font-bold text-sm mb-2">{p.brand}</p>
                  <h3 className="text-gray-800 font-semibold text-sm mb-3 line-clamp-2">
                    {p.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-orange-600 font-extrabold text-lg">
                      {p.price.toLocaleString()}.-
                    </span>
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
                      {p.category}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES SHOWCASE */}
      <section className="w-full py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">🎯 หมวดหมู่สินค้า</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat) => {
              const count = products.filter((p) => p.category === cat).length;
              const icon: { [key: string]: string } = {
                CPU: "🖥️",
                Mainboard: "⚙️",
                "VGA Card": "🎮",
                Memory: "💾",
                "M.2": "📀",
                Harddisk: "💿",
                "Solid State Drive": "🖲️",
                Case: "📦",
                "Power Supply": "🔌",
                "CPU Cooler": "❄️",
                Monitor: "🖥️",
                Keyboard: "⌨️",
                Mouse: "🖱️",
              };
              return (
                <div
                  key={cat}
                  className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-6 shadow-md hover:shadow-lg transition cursor-pointer"
                >
                  <div className="text-4xl mb-3">{icon[cat] || "📦"}</div>
                  <h3 className="text-xl font-bold mb-2">{cat}</h3>
                  <p className="text-blue-100 text-sm mb-4">{count} รายการ</p>
                  <button
                    onClick={() => onCategoryClick?.(cat)}
                    className="bg-white text-blue-600 font-semibold py-2 px-4 rounded-lg text-sm hover:bg-gray-100 transition"
                  >
                    ดูสินค้า →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="w-full bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">💎 ทำไมต้องเลือก Comnajud?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "✅", title: "สินค้าแท้ 100%", desc: "สินค้าแท้จากผู้ผลิต" },
              { icon: "🚚", title: "ส่งฟรี", desc: "ส่งฟรีเมื่อซื้อเกิน 2000" },
              { icon: "💰", title: "ราคาถูกที่สุด", desc: "ราคาแข่งขันกับตลาด" },
              { icon: "🛡️", title: "รับประกัน 7 วัน", desc: "คืนเงินเต็มจำนวน" },
            ].map((f, i) => (
              <div key={i} className="bg-white rounded-lg p-6 text-center shadow-sm">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">พร้อมเริ่มช้อปปิ้งแล้วหรือยัง?</h2>
          <p className="text-lg text-orange-100 mb-8">
            เรียบรวมชุดคอมพิวเตอร์และอุปกรณ์ที่คุณต้องการ
          </p>
          <button
            onClick={onShoppingClick}
            className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg text-lg hover:bg-gray-100 transition"
          >
            ไปที่หน้าช้อปปิ้ง →
          </button>
        </div>
      </section>
    </main>
  );
};

export default Home;
