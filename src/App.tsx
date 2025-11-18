import React, { useState } from "react";
import Nav from "./components/Nav";
import SidebarLeft from "./components/Sidebar";
import ProductArea from "./components/Product";
import CartPanel from "./components/CartPanel";
import { CartProvider, useCart } from "./context/CartContext";

// ตัวหลักที่ห่อหุ้ม Application ทั้งหมด
const AppContent: React.FC = () => {
  // 1. State สำหรับจัดการหมวดหมู่สินค้าที่เลือกอยู่
  const [activeCategory, setActiveCategory] = useState<string>("CPU");
  // 2. State สำหรับจัดการการเปิด/ปิดแผงตะกร้า
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // ดึงข้อมูลตะกร้าจาก Context
  const { cart } = useCart();
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    // กำหนดให้ App ใช้ความสูงเต็มหน้าจอและจัดโครงสร้างแบบคอลัมน์ (Nav อยู่ด้านบน, Content อยู่ด้านล่าง)
    <div className="h-screen flex flex-col bg-gray-100 w-full">

      {/* 1. NAV BAR - แสดงอยู่ด้านบนสุด */}
      <Nav 
        onCartClick={() => setIsCartOpen(true)} 
        cartCount={cartCount} 
      />

      {/* 2. MAIN CONTENT AREA - ใช้พื้นที่ส่วนที่เหลือทั้งหมด และจัดโครงสร้างแบบแถว (Sidebar, ProductArea) */}
      {/* overflow-hidden: ป้องกันไม่ให้ส่วนนี้เกิด Scrollbar รวม, ProductArea จะจัดการ Scrollbar ภายในเอง */}
      <div className="flex flex-1 overflow-hidden w-full">
        
        {/* 3. SIDEBAR - ความกว้างคงที่ */}
        <SidebarLeft 
          active={activeCategory}
          onSelect={setActiveCategory} 
        />
        
        {/* 4. PRODUCT AREA - ใช้พื้นที่ที่เหลือทั้งหมด และเป็นส่วนที่ Scroll ได้ */}
        <ProductArea 
          activeCategory={activeCategory} 
        />
        
      </div>

      {/* 5. CART PANEL - แสดงแบบ Overlay ด้านบนสุด */}
      <CartPanel 
        open={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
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