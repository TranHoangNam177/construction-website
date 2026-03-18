import { useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────────────────
const ALL_PROJECTS = [
  {
    id: 1,
    title: "Biệt thự Thảo Điền",
    category: "Nhà ở",
    location: "Quận 2, TP.HCM",
    year: 2024,
    area: "320m²",
    duration: "8 tháng",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    desc: "Biệt thự đơn lập 3 tầng phong cách hiện đại, sân vườn rộng, hồ bơi riêng. Sử dụng vật liệu cao cấp, hệ thống smarthome tích hợp.",
  },
  {
    id: 2,
    title: "Văn phòng Sunrise Tower",
    category: "Thương mại",
    location: "Quận 7, TP.HCM",
    year: 2024,
    area: "1200m²",
    duration: "12 tháng",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    desc: "Tòa văn phòng 8 tầng đạt chuẩn LEED, hệ thống kính cường lực tiết kiệm năng lượng, thang máy tốc độ cao.",
  },
  {
    id: 3,
    title: "Nhà phố liên kế Bình Chánh",
    category: "Nhà ở",
    location: "Bình Chánh, TP.HCM",
    year: 2023,
    area: "180m²",
    duration: "6 tháng",
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800&q=80",
    desc: "Chuỗi 12 nhà phố liên kế thiết kế đồng bộ, diện tích 5x18m, 3.5 tầng, nội thất hoàn thiện bàn giao.",
  },
  {
    id: 4,
    title: "Nhà máy sản xuất Đồng Nai",
    category: "Công nghiệp",
    location: "Đồng Nai",
    year: 2023,
    area: "5000m²",
    duration: "10 tháng",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    desc: "Nhà xưởng khung thép tiền chế, mái tôn cách nhiệt, hệ thống thông gió công nghiệp, tải trọng sàn 2T/m².",
  },
  {
    id: 5,
    title: "Chung cư mini Gò Vấp",
    category: "Nhà ở",
    location: "Gò Vấp, TP.HCM",
    year: 2023,
    area: "450m²",
    duration: "9 tháng",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    desc: "Tòa chung cư mini 7 tầng, 21 căn hộ diện tích 30-45m², đầy đủ tiện ích, thang máy, hầm xe.",
  },
  {
    id: 6,
    title: "Khách sạn Mũi Né",
    category: "Thương mại",
    location: "Phan Thiết",
    year: 2022,
    area: "2400m²",
    duration: "14 tháng",
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    desc: "Resort boutique 4 sao, 32 phòng, hồ bơi vô cực, nhà hàng, khu spa. Phong cách nhiệt đới kết hợp hiện đại.",
  },
  {
    id: 7,
    title: "Kho xưởng Bình Dương",
    category: "Công nghiệp",
    location: "Bình Dương",
    year: 2022,
    area: "3200m²",
    duration: "7 tháng",
    img: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80",
    desc: "Kho logistics hiện đại, hệ thống loading dock 6 cửa, sàn epoxy chịu tải, phòng PCCC đạt chuẩn.",
  },
  {
    id: 8,
    title: "Biệt thự vườn Long An",
    category: "Nhà ở",
    location: "Long An",
    year: 2022,
    area: "500m²",
    duration: "10 tháng",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    desc: "Biệt thự vườn 2 tầng rộng 500m², sân vườn 800m², hồ cá, tiểu cảnh xanh, không gian sống gần gũi thiên nhiên.",
  },
  {
    id: 9,
    title: "Trung tâm thương mại quận 9",
    category: "Thương mại",
    location: "TP. Thủ Đức, TP.HCM",
    year: 2021,
    area: "8000m²",
    duration: "18 tháng",
    img: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&q=80",
    desc: "TTTM 5 tầng, 120 gian hàng, 2 tầng hầm xe, hệ thống HVAC trung tâm, phòng cháy chữa cháy tự động.",
  },
];

const CATEGORIES = ["Tất cả", "Nhà ở", "Thương mại", "Công nghiệp"];

// ── Component ─────────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const [filter, setFilter] = useState("Tất cả");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "Tất cả"
      ? ALL_PROJECTS
      : ALL_PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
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
            <span className="text-orange-400">Dự án</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Công trình <span className="text-orange-500">đã thực hiện</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Hơn 320 công trình lớn nhỏ đã hoàn thành — mỗi dự án là một cam kết
            về chất lượng và uy tín.
          </p>

          {/* Stats inline */}
          <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-white/10">
            {[
              ["320+", "Công trình"],
              ["15+", "Năm KN"],
              ["3", "Tỉnh/TP"],
            ].map(([v, l]) => (
              <div key={l}>
                <div className="text-2xl font-bold text-orange-500">{v}</div>
                <div className="text-gray-400 text-sm">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTER + GRID ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  filter === cat
                    ? "bg-orange-500 text-white shadow-md"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-orange-300 hover:text-orange-500"
                }`}
              >
                {cat}
                <span
                  className={`ml-1.5 text-xs ${filter === cat ? "text-orange-200" : "text-gray-400"}`}
                >
                  (
                  {cat === "Tất cả"
                    ? ALL_PROJECTS.length
                    : ALL_PROJECTS.filter((p) => p.category === cat).length}
                  )
                </span>
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelected(project)}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                {/* Image */}
                <div className="relative overflow-hidden h-56">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  <span className="absolute top-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                    {project.year}
                  </span>
                  {/* Hover overlay button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-white/90 text-gray-800 text-xs font-semibold px-4 py-2 rounded-full">
                      Xem chi tiết →
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3 className="font-bold text-gray-900 text-base mb-2 group-hover:text-orange-500 transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-400">
                    <span>📍 {project.location}</span>
                    <span>📐 {project.area}</span>
                    <span>🕐 {project.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              Không có dự án nào trong danh mục này.
            </div>
          )}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-orange-500">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Bạn có dự án cần thi công?
          </h2>
          <p className="text-orange-100 mb-7">
            Liên hệ ngay để được tư vấn và báo giá miễn phí trong 24 giờ.
          </p>
          <Link
            to="/contact"
            className="bg-white text-orange-500 hover:bg-orange-50 font-bold px-8 py-3.5 rounded-lg transition-colors"
          >
            Liên hệ ngay →
          </Link>
        </div>
      </section>

      {/* ── DETAIL MODAL ─────────────────────────────────────────────────── */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)" }}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selected.img}
                alt={selected.title}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-9 h-9 bg-black/60 hover:bg-black/80 text-white rounded-full flex items-center justify-center transition-colors text-sm"
              >
                ✕
              </button>
              <span className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                {selected.category}
              </span>
            </div>

            <div className="p-7">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {selected.title}
              </h2>

              <div className="grid grid-cols-3 gap-4 mb-5 p-4 bg-gray-50 rounded-xl">
                {[
                  ["📍", "Địa điểm", selected.location],
                  ["📐", "Diện tích", selected.area],
                  ["🕐", "Thời gian", selected.duration],
                ].map(([icon, label, val]) => (
                  <div key={label} className="text-center">
                    <div className="text-lg mb-1">{icon}</div>
                    <div className="text-xs text-gray-400 mb-0.5">{label}</div>
                    <div className="text-sm font-semibold text-gray-800">
                      {val}
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6">
                {selected.desc}
              </p>

              <div className="flex gap-3">
                <Link
                  to="/contact"
                  onClick={() => setSelected(null)}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl text-center text-sm transition-colors"
                >
                  Liên hệ tư vấn →
                </Link>
                <button
                  onClick={() => setSelected(null)}
                  className="px-6 border border-gray-200 hover:border-gray-300 text-gray-600 rounded-xl text-sm transition-colors"
                >
                  Đóng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
