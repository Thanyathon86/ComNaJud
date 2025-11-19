import React from "react";

interface ServiceProps {
  onHomeClick?: () => void;
  onShoppingClick?: () => void;
}

const Service: React.FC<ServiceProps> = ({ onHomeClick, onShoppingClick }) => {
  const services = [
    {
      icon: "🚚",
      title: "ส่งฟรีทั่วประเทศ",
      desc: "ส่งฟรีเมื่อซื้อสินค้าเกิน 2,000 บาท ไปยังที่อยู่ในประเทศไทย",
    },
    {
      icon: "🛡️",
      title: "รับประกัน 7 วัน",
      desc: "หากสินค้าชำรุดหรือมีปัญหา สามารถคืนเงินเต็มจำนวนได้",
    },
    {
      icon: "💳",
      title: "ชำระเงินง่าย",
      desc: "รองรับการชำระเงินผ่าน โอนธนาคาร ตู้ ATM ช้อปปี้เพย์ และบัตรเครดิต",
    },
    {
      icon: "📞",
      title: "ติดต่อสอบถาม",
      desc: "ทีมลูกค้าสัมพันธ์พร้อมให้ความช่วยเหลือ 24/7 ผ่าน โทร, แชท, อีเมล",
    },
    {
      icon: "✅",
      title: "สินค้าแท้ 100%",
      desc: "เรามีจดหมายประกันรับสินค้าแท้จากผู้ผลิตโดยตรง",
    },
    {
      icon: "💰",
      title: "ราคาแข่งขัน",
      desc: "เราประเมินราคาอย่างดีที่สุด และเสนอส่วนลดพิเศษสำหรับสมาชิก",
    },
  ];

  const benefits = [
    { title: "ความปลอดภัย", desc: "ข้อมูลส่วนตัวของคุณได้รับการคุ้มครอง" },
    { title: "ความเร็ว", desc: "ได้รับสินค้าภายใน 1-3 วันทำการ" },
    { title: "ความน่าเชื่อถือ", desc: "ปี 2009-2024 เป็นผู้นำในการขายอุปกรณ์คอมพิวเตอร์" },
    { title: "ความสะดวก", desc: "ช้อปปิ้งจากที่บ้าน ไม่ต้องไปเดินห้าง" },
  ];

  return (
    <main className="w-full custom-scroll">
      {/* HERO SECTION */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">บริการของเรา</h1>
          <p className="text-xl text-blue-100 mb-8">
            คอมน่าจัดมอบบริการที่ดีที่สุดเพื่อความพึงพอใจของลูกค้า
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">🎯 บริการของเรา</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="w-full py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">✨ ประโยชน์ที่คุณจะได้รับ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => (
              <div key={i} className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-6 text-center">
                <div className="text-4xl mb-3">
                  {i === 0 && "🔒"}
                  {i === 1 && "⚡"}
                  {i === 2 && "🏆"}
                  {i === 3 && "🎁"}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{benefit.title}</h3>
                <p className="text-gray-600 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STEPS SECTION */}
      <section className="w-full bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">📋 วิธีการสั่งซื้อ</h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch">
            {[
              { num: "1", title: "เลือกสินค้า", desc: "เรียกดูหมวดหมู่และเลือกสินค้าที่ต้องการ" },
              { num: "2", title: "เพิ่มลงตะกร้า", desc: "กำหนดจำนวนและเพิ่มเข้าตะกร้าสินค้า" },
              { num: "3", title: "ชำระเงิน", desc: "เลือกวิธีการชำระเงินที่สะดวก" },
              { num: "4", title: "รับสินค้า", desc: "รอการส่งมอบสินค้าไปที่ที่อยู่ของคุณ" },
            ].map((step, i) => (
              <div key={i} className="flex-1 bg-white rounded-lg shadow p-6 text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{step.title}</h3>
                <p className="text-gray-600 text-sm">{step.desc}</p>
                {i < 3 && <div className="hidden md:block absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 text-gray-400 text-2xl">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">พร้อมเริ่มต้นแล้วหรือ?</h2>
          <p className="text-lg text-orange-100 mb-8">
            เริ่มช้อปปิ้งสินค้าคุณภาพดีในราคาที่เหมาะสม
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={onShoppingClick}
              className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
            >
              ไปช้อปปิ้ง 🛍️
            </button>
            <button
              onClick={onHomeClick}
              className="bg-orange-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-700 transition"
            >
              กลับไปหน้าแรก 🏠
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Service;
