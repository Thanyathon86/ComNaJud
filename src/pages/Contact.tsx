import React, { useState } from "react";

interface ContactProps {
  onHomeClick?: () => void;
}

const Contact: React.FC<ContactProps> = ({ onHomeClick }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`ขอบคุณ ${formData.name} เราจะติดต่อกลับภายใน 24 ชั่วโมง`);
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const contactInfo = [
    {
      icon: "📍",
      title: "ที่อยู่",
      content: "123 ถนนอิเล็กทรอนิกส์ เขตพระโขนง กรุงเทพมหานคร 10110",
    },
    {
      icon: "📞",
      title: "โทรศัพท์",
      content: "02-123-4567 / 085-123-4567",
    },
    {
      icon: "✉️",
      title: "อีเมล",
      content: "support@comnajud.com / info@comnajud.com",
    },
    {
      icon: "🕐",
      title: "เวลาทำการ",
      content: "จันทร์-ศุกร์: 09:00-18:00 น. | เสาร์-อาทิตย์: ปิด",
    },
  ];

  return (
    <main className="w-full">
      {/* HERO SECTION */}
      <section className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold mb-4">ติดต่อเรา</h1>
          <p className="text-xl text-purple-100 mb-8">
            เรายินดีที่จะตอบคำถามและฟังข้อเสนอแนะของคุณ
          </p>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="w-full bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">📞 ข้อมูลติดต่อ</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition transform hover:-translate-y-1"
              >
                <div className="text-4xl mb-3">{info.icon}</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{info.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{info.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT FORM & MAP SECTION */}
      <section className="w-full bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* FORM */}
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-6">📝 ส่งข้อความให้เรา</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="ชื่อของคุณ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">อีเมล *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">โทรศัพท์</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="08x-xxx-xxxx"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ข้อความ *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="กรุณาระบุข้อมูลที่ต้องการให้เรารู้..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition"
                >
                  ส่งข้อความ 📤
                </button>
              </form>
            </div>

            {/* MAP & SOCIAL */}
            <div className="space-y-6">
              {/* MAP MOCKUP */}
              <div className="bg-gradient-to-br from-blue-200 to-cyan-200 rounded-xl h-64 flex items-center justify-center shadow-md">
                <div className="text-center">
                  <div className="text-5xl mb-2">🗺️</div>
                  <p className="text-gray-700 font-semibold">Google Maps</p>
                  <p className="text-gray-600 text-sm">123 ถนนอิเล็กทรอนิกส์, ม.เทพ</p>
                </div>
              </div>

              {/* SOCIAL MEDIA */}
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">🔗 ติดตามเรา</h3>
                <div className="flex gap-4">
                  {[
                    { icon: "📘", label: "Facebook", color: "bg-blue-600" },
                    { icon: "🐦", label: "Twitter", color: "bg-cyan-500" },
                    { icon: "📷", label: "Instagram", color: "bg-pink-500" },
                    { icon: "▶️", label: "YouTube", color: "bg-red-600" },
                  ].map((social, i) => (
                    <button
                      key={i}
                      className={`${social.color} text-white px-4 py-2 rounded-lg text-2xl hover:opacity-80 transition`}
                    >
                      {social.icon}
                    </button>
                  ))}
                </div>
              </div>

              {/* FAQ PREVIEW */}
              <div className="bg-purple-50 rounded-xl p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">❓ คำถามที่พบบ่อย</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• เวลาจัดส่งสินค้านานเท่าไร?</li>
                  <li>• สามารถเปลี่ยนสินค้าได้หรือไม่?</li>
                  <li>• มีวิธีการชำระเงินอะไรบ้าง?</li>
                  <li>• มีการรับประกันหรือไม่?</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">พบปัญหาหรือต้องการช่วยเหลือ?</h2>
          <p className="text-lg text-purple-100 mb-6">ทีมของเราพร้อมให้บริการคุณตลอดเวลา</p>
          <button
            onClick={onHomeClick}
            className="bg-white text-purple-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
          >
            กลับไปหน้าแรก 🏠
          </button>
        </div>
      </section>
    </main>
  );
};

export default Contact;
