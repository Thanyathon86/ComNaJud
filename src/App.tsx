import React, { useState } from "react";
import Nav from "./components/Nav";
import SidebarLeft from "./components/Sidebar";
import ProductArea from "./components/Product";
import CartPanel from "./components/CartPanel";
import ProductDetailModal from "./components/ProductDetailModal";
import Home from "./pages/Home";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import { CartProvider, useCart } from "./context/CartContext";
import type { Product } from "./data/products";

// ตัวหลักที่ห่อหุ้ม Application ทั้งหมด
const AppContent: React.FC = () => {
  // 1. State สำหรับจัดการหมวดหมู่สินค้าที่เลือกอยู่
  const [activeCategory, setActiveCategory] = useState<string>("CPU");
  // 2. State สำหรับจัดการการเปิด/ปิดแผงตะกร้า
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  // 3. State สำหรับจัดการ Modal รายละเอียดสินค้า
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  // 4. State สำหรับการค้นหา
  const [searchQuery, setSearchQuery] = useState<string>("");
  // 5. State สำหรับแสดงหน้า Home หรือ Shopping
  const [showHome, setShowHome] = useState<boolean>(true);
  // 6. State สำหรับแสดงหน้า Service
  const [showService, setShowService] = useState<boolean>(false);
  // 7. State สำหรับแสดงหน้า Contact
  const [showContact, setShowContact] = useState<boolean>(false);

  // ดึงข้อมูลตะกร้าจาก Context
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  const handleDetailClick = (product: Product) => {
    // เปิด Modal รายละเอียดสินค้า
    setSelectedProduct(product);
  };

  return (
    // กำหนดให้ App ใช้ความสูงเต็มหน้าจอและจัดโครงสร้างแบบคอลัมน์ (Nav อยู่ด้านบน, Content อยู่ด้านล่าง)
    <div className="h-screen w-screen flex flex-col bg-gray-100 overflow-hidden">

      {/* 1. NAV BAR - แสดงอยู่ด้านบนสุด */}
      <Nav 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={cartCount}
        onSearchChange={(q: string) => setSearchQuery(q)}
        onSelectProduct={handleDetailClick}
        onHomeClick={() => {
          setShowHome(true);
          setShowService(false);
        }}
        onServiceClick={() => {
          setShowService(true);
          setShowHome(false);
          setShowContact(false);
        }}
        onContactClick={() => {
          setShowContact(true);
          setShowHome(false);
          setShowService(false);
        }}
        onCategoryClick={(cat) => {
          setActiveCategory(cat);
          setShowHome(false);
          setShowService(false);
        }}
      />

      {/* 2. MAIN CONTENT AREA */}
      {showHome ? (
        <div className="flex-1 overflow-y-auto">
          <Home 
            onProductClick={handleDetailClick}
            onShoppingClick={() => {
              setShowHome(false);
              setShowService(false);
            }}
            onCategoryClick={(cat) => {
              setActiveCategory(cat);
              setShowHome(false);
              setShowService(false);
            }}
          />
        </div>
      ) : showService ? (
        <div className="flex-1 overflow-y-auto">
          <Service 
            onHomeClick={() => {
              setShowHome(true);
              setShowService(false);
              setShowContact(false);
            }}
            onShoppingClick={() => {
              setShowHome(false);
              setShowService(false);
              setShowContact(false);
            }}
          />
        </div>
      ) : showContact ? (
        <div className="flex-1 overflow-y-auto">
          <Contact 
            onHomeClick={() => {
              setShowHome(true);
              setShowService(false);
              setShowContact(false);
            }}
          />
        </div>
      ) : (
        <div className="flex flex-1 overflow-hidden w-full">
          {/* 3. SIDEBAR - ความกว้างคงที่ */}
          <SidebarLeft 
            active={activeCategory}
            onSelect={setActiveCategory} 
          />
          
          {/* 4. PRODUCT AREA - ใช้พื้นที่ที่เหลือทั้งหมด และเป็นส่วนที่ Scroll ได้ */}
          <ProductArea 
            activeCategory={activeCategory}
            onDetailClick={handleDetailClick}
            searchQuery={searchQuery}
          />
        </div>
      )}

      {/* 5. CART PANEL - แสดงแบบ Overlay ด้านบนสุด */}
      <CartPanel 
        open={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />

      {/* 6. PRODUCT DETAIL MODAL */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />

    </div>
  );
};

// Component ห่อหุ้มที่ใส่ Context Provider
const App: React.FC = () => (
  // Context Provider ต้องห่อหุ้มคอมโพเนนต์ทั้งหมดที่ต้องเข้าถึง Cart State
  <CartProvider>
    <AppContent />
  </CartProvider>
);

export default App;