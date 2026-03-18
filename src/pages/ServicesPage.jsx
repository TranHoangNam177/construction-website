import { useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────────────────
const SERVICES = [
  {
    id: 1,
    icon: "🏠",
    title: "Xây nhà trọn gói",
    short: "Thi công từ móng đến hoàn thiện",
    desc: "Chúng tôi đảm nhận toàn bộ quy trình xây dựng từ san lấp mặt bằng, thi công móng, kết cấu, xây tường, mái, cho đến hoàn thiện nội ngoại thất và bàn giao chìa khóa. Khách hàng chỉ cần nghiệm thu và nhận nhà.",
    features: [
      "Thiết kế kiến trúc + kết cấu",
      "Thi công phần thô",
      "Hoàn thiện nội thất",
      "Hệ thống điện – nước",
      "Sơn nước trong – ngoài",
      "Bàn giao & bảo hành",
    ],
    color: "bg-orange-50 border-orange-200",
    accent: "text-orange-500",
    badge: "Phổ biến nhất",
  },
  {
    id: 2,
    icon: "🏢",
    title: "Công trình thương mại",
    short: "Văn phòng, TTTM, khách sạn",
    desc: "Thi công các công trình thương mại quy mô lớn theo tiêu chuẩn kỹ thuật quốc tế. Đội ngũ kỹ sư giàu kinh nghiệm, phối hợp nhịp nhàng với tư vấn giám sát độc lập để đảm bảo chất lượng và tiến độ.",
    features: [
      "Thi công khung kết cấu",
      "Vách kính curtain wall",
      "Hệ thống M&E",
      "PCCC tự động",
      "Thang máy & thang bộ",
      "Bãi đậu xe ngầm",
    ],
    color: "bg-blue-50 border-blue-200",
    accent: "text-blue-600",
    badge: null,
  },
  {
    id: 3,
    icon: "🏭",
    title: "Nhà xưởng & Nhà máy",
    short: "Khung thép tiền chế công nghiệp",
    desc: "Thiết kế và thi công nhà xưởng, nhà máy công nghiệp theo tiêu chuẩn an toàn lao động và phòng cháy chữa cháy. Tối ưu không gian sản xuất, hệ thống thông gió và chiếu sáng tự nhiên.",
    features: [
      "Khung thép tiền chế",
      "Mái tôn cách nhiệt",
      "Sàn epoxy chịu tải",
      "Hệ thống loading dock",
      "PCCC công nghiệp",
      "Trạm điện & máy phát",
    ],
    color: "bg-gray-50 border-gray-200",
    accent: "text-gray-600",
    badge: null,
  },
  {
    id: 4,
    icon: "🔨",
    title: "Sửa chữa & Cải tạo",
    short: "Nâng cấp công trình hiện hữu",
    desc: "Đánh giá hiện trạng, lập phương án cải tạo tối ưu chi phí và thời gian. Thi công nhanh gọn, hạn chế tối đa ảnh hưởng đến sinh hoạt và kinh doanh của khách hàng.",
    features: [
      "Khảo sát & đánh giá hiện trạng",
      "Lập phương án cải tạo",
      "Gia cố kết cấu",
      "Thay thế hệ thống điện – nước",
      "Cải tạo kiến trúc",
      "Sơn lại & hoàn thiện",
    ],
    color: "bg-yellow-50 border-yellow-200",
    accent: "text-yellow-600",
    badge: null,
  },
  {
    id: 5,
    icon: "🎨",
    title: "Thiết kế nội thất",
    short: "Không gian sống tinh tế, hiện đại",
    desc: "Đội ngũ kiến trúc sư nội thất sáng tạo, am hiểu xu hướng quốc tế kết hợp đặc trưng văn hóa Việt. Thiết kế 3D trực quan trước khi thi công, đảm bảo không gian đúng như mong muốn.",
    features: [
      "Tư vấn phong cách & ý tưởng",
      "Thiết kế 3D trực quan",
      "Lựa chọn vật liệu – nội thất",
      "Thi công đồ gỗ theo yêu cầu",
      "Trang trí & soft decor",
      "Bàn giao hoàn thiện",
    ],
    color: "bg-pink-50 border-pink-200",
    accent: "text-pink-600",
    badge: null,
  },
  {
    id: 6,
    icon: "📐",
    title: "Thiết kế kiến trúc",
    short: "Hồ sơ thiết kế & xin phép xây dựng",
    desc: "Cung cấp dịch vụ thiết kế kiến trúc, kết cấu, điện nước đầy đủ theo quy định pháp luật xây dựng hiện hành. Hỗ trợ xin phép xây dựng, hoàn công trọn gói.",
    features: [
      "Thiết kế kiến trúc cơ sở",
      "Thiết kế kết cấu",
      "Thiết kế M&E",
      "Hồ sơ xin phép xây dựng",
      "Hồ sơ hoàn công",
      "Thẩm tra & phê duyệt",
    ],
    color: "bg-green-50 border-green-200",
    accent: "text-green-600",
    badge: null,
  },
];

const PACKAGES = [
  {
    name: "Tiết kiệm",
    price: "3.500.000",
    unit: "đ/m²",
    note: "Phần thô + hoàn thiện cơ bản",
    items: [
      "Thi công phần thô",
      "Trát tường xi măng",
      "Lát gạch nền thường",
      "Sơn trong ngoài 1 lớp",
      "Điện – nước âm tường",
      "Bảo hành 2 năm",
    ],
    highlight: false,
  },
  {
    name: "Tiêu chuẩn",
    price: "5.500.000",
    unit: "đ/m²",
    note: "Phổ biến nhất, đầy đủ tiện nghi",
    items: [
      "Toàn bộ gói Tiết kiệm",
      "Gạch cao cấp nhập khẩu",
      "Trần thạch cao phẳng",
      "Cửa nhôm hệ 4 cánh",
      "Thiết bị vệ sinh TOTO",
      "Bảo hành 3 năm",
    ],
    highlight: true,
  },
  {
    name: "Cao cấp",
    price: "8.500.000",
    unit: "đ/m²",
    note: "Vật liệu cao cấp, thiết kế riêng",
    items: [
      "Toàn bộ gói Tiêu chuẩn",
      "Thiết kế nội thất trọn gói",
      "Đá marble tự nhiên",
      "Gỗ công nghiệp cao cấp",
      "SmartHome tích hợp",
      "Bảo hành 5 năm",
    ],
    highlight: false,
  },
];

const FAQS = [
  {
    q: "Thời gian thi công một căn nhà 4 tầng mất bao lâu?",
    a: "Thông thường từ 6–9 tháng tùy diện tích và mức độ hoàn thiện. Chúng tôi cam kết tiến độ trong hợp đồng, phạt hợp đồng nếu chậm tiến độ.",
  },
  {
    q: "Chi phí xây dựng được tính như thế nào?",
    a: "Chi phí được tính theo m² sàn xây dựng, bao gồm nhân công và vật liệu. Chúng tôi báo giá chi tiết từng hạng mục, không phát sinh chi phí ẩn.",
  },
  {
    q: "NNT có đảm nhận thi công ngoài TP.HCM không?",
    a: "Có, chúng tôi đang hoạt động tại TP.HCM, Bình Dương, Đồng Nai, Long An. Với các tỉnh xa hơn, vui lòng liên hệ để được tư vấn thêm.",
  },
  {
    q: "Hợp đồng thi công bao gồm những gì?",
    a: "Hợp đồng nêu rõ khối lượng, đơn giá từng hạng mục, tiến độ thi công, phương thức thanh toán, chính sách bảo hành và điều khoản phạt vi phạm.",
  },
  {
    q: "Có thể thay đổi thiết kế trong quá trình thi công?",
    a: "Có thể thay đổi nhỏ. Tuy nhiên thay đổi lớn ảnh hưởng kết cấu cần được kỹ sư thẩm định và có thể phát sinh chi phí & thời gian bổ sung.",
  },
];

// ── Component ─────────────────────────────────────────────────────────────────
export default function ServicesPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeTab, setActiveTab] = useState(null);

  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-16"
        style={{
          background:
            "linear-gradient(135deg, #111 0%, #1c1c1e 60%, #2d1a0e 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 40px,#fff 40px,#fff 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,#fff 40px,#fff 41px)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <span className="text-orange-400">Dịch vụ</span>
          </div>
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
              Dịch vụ <span className="text-orange-500">xây dựng</span> toàn
              diện
            </h1>
            <p className="text-gray-400 text-lg leading-relaxed">
              Từ thiết kế đến thi công, chúng tôi cung cấp đầy đủ dịch vụ cho
              mọi loại công trình — nhà ở, thương mại đến công nghiệp.
            </p>
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold text-xs uppercase tracking-widest mb-2">
              Danh mục dịch vụ
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Chúng tôi cung cấp gì?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <div
                key={svc.id}
                className={`rounded-2xl p-7 border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer group relative ${
                  activeTab === svc.id
                    ? "shadow-xl -translate-y-1 border-orange-300"
                    : svc.color
                }`}
                onClick={() =>
                  setActiveTab(activeTab === svc.id ? null : svc.id)
                }
              >
                {svc.badge && (
                  <span className="absolute -top-3 left-6 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {svc.badge}
                  </span>
                )}

                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{svc.icon}</div>
                  <svg
                    className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${activeTab === svc.id ? "rotate-180 text-orange-500" : ""}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>

                <h3
                  className={`font-bold text-gray-900 text-lg mb-1 group-hover:text-orange-500 transition-colors ${activeTab === svc.id ? "text-orange-500" : ""}`}
                >
                  {svc.title}
                </h3>
                <p className="text-gray-500 text-sm mb-4">{svc.short}</p>

                {/* Expandable detail */}
                {activeTab === svc.id && (
                  <div className="border-t border-gray-200 pt-4 mt-2">
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {svc.desc}
                    </p>
                    <ul className="space-y-2">
                      {svc.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-center gap-2 text-sm text-gray-700"
                        >
                          <span className="w-4 h-4 rounded-full bg-orange-100 text-orange-500 flex items-center justify-center flex-shrink-0 text-xs">
                            ✓
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/contact"
                      className="mt-5 w-full block text-center bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
                    >
                      Yêu cầu báo giá →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING PACKAGES ──────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold text-xs uppercase tracking-widest mb-2">
              Bảng giá tham khảo
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Gói xây dựng nhà ở
            </h2>
            <p className="text-gray-500 mt-3 text-sm max-w-lg mx-auto">
              Giá tham khảo, báo giá chính xác sau khi khảo sát thực tế. Liên hệ
              để nhận báo giá chi tiết miễn phí.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl overflow-hidden transition-all duration-300 ${
                  pkg.highlight
                    ? "bg-orange-500 shadow-2xl shadow-orange-500/30 scale-105"
                    : "bg-white border border-gray-100 hover:shadow-lg"
                }`}
              >
                {pkg.highlight && (
                  <div className="bg-orange-600 text-orange-100 text-xs font-bold text-center py-2 tracking-widest uppercase">
                    ⭐ Được chọn nhiều nhất
                  </div>
                )}
                <div className="p-7">
                  <h3
                    className={`font-bold text-xl mb-1 ${pkg.highlight ? "text-white" : "text-gray-900"}`}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={`text-xs mb-5 ${pkg.highlight ? "text-orange-200" : "text-gray-400"}`}
                  >
                    {pkg.note}
                  </p>

                  <div className="mb-6">
                    <span
                      className={`text-3xl font-black ${pkg.highlight ? "text-white" : "text-orange-500"}`}
                    >
                      {pkg.price}
                    </span>
                    <span
                      className={`text-sm ml-1 ${pkg.highlight ? "text-orange-200" : "text-gray-500"}`}
                    >
                      {pkg.unit}
                    </span>
                  </div>

                  <ul className="space-y-3 mb-7">
                    {pkg.items.map((item) => (
                      <li
                        key={item}
                        className={`flex items-center gap-2.5 text-sm ${pkg.highlight ? "text-orange-50" : "text-gray-600"}`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 text-xs ${
                            pkg.highlight
                              ? "bg-orange-400 text-white"
                              : "bg-orange-100 text-orange-500"
                          }`}
                        >
                          ✓
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/contact"
                    className={`block text-center font-bold py-3 rounded-xl text-sm transition-colors ${
                      pkg.highlight
                        ? "bg-white text-orange-500 hover:bg-orange-50"
                        : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
                  >
                    Chọn gói này →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-orange-500 font-semibold text-xs uppercase tracking-widest mb-2">
              Câu hỏi thường gặp
            </p>
            <h2 className="text-3xl font-bold text-gray-900">
              Khách hàng hay hỏi
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div
                key={i}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  openFaq === i
                    ? "border-orange-300 shadow-md"
                    : "border-gray-200 hover:border-orange-200"
                }`}
              >
                <button
                  className="w-full px-6 py-4 flex items-center justify-between text-left gap-4"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span
                    className={`font-semibold text-sm leading-snug ${openFaq === i ? "text-orange-500" : "text-gray-900"}`}
                  >
                    {faq.q}
                  </span>
                  <svg
                    className={`w-5 h-5 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? "rotate-180 text-orange-500" : "text-gray-400"}`}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-orange-500">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Cần tư vấn dịch vụ phù hợp?
          </h2>
          <p className="text-orange-100 mb-7">
            Gọi cho chúng tôi hoặc để lại thông tin — chuyên gia sẽ liên hệ
            trong vòng 30 phút.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-orange-500 hover:bg-orange-50 font-bold px-8 py-3.5 rounded-lg transition-colors"
            >
              Yêu cầu tư vấn →
            </Link>
            <a
              href="tel:0901234567"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-3.5 rounded-lg transition-colors"
            >
              📞 0901 234 567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
