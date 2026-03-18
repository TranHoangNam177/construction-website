import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";

// ── Dữ liệu 5 slides ────────────────────────────────────────────────────────
const SLIDES = [
  {
    id: 1,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=85",
    tag: "Nhà ở cao cấp",
    title: "THIẾT KẾ NHÀ ĐẸP",
    subtitle: "Uy tín – Chuyên nghiệp – Phụng sự",
    desc: "Kiến tạo không gian sống hoàn hảo, kết hợp thẩm mỹ hiện đại và công năng tối ưu.",
  },
  {
    id: 2,
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=85",
    tag: "Công trình thương mại",
    title: "XÂY DỰNG THƯƠNG MẠI",
    subtitle: "Đẳng cấp – Bền vững – Đúng tiến độ",
    desc: "Văn phòng, trung tâm thương mại và khách sạn thi công theo chuẩn quốc tế.",
  },
  {
    id: 3,
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=85",
    tag: "Biệt thự sang trọng",
    title: "BIỆT THỰ CAO CẤP",
    subtitle: "Sang trọng – Độc đáo – Đẳng cấp",
    desc: "Mỗi công trình là tác phẩm nghệ thuật, phản ánh cá tính riêng của gia chủ.",
  },
  {
    id: 4,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=85",
    tag: "Công nghiệp & nhà máy",
    title: "NHÀ XƯỞNG & NHÀ MÁY",
    subtitle: "Chắc chắn – Tối ưu – Hiệu quả",
    desc: "Thiết kế và thi công nhà xưởng, nhà máy công nghiệp tối ưu hóa không gian sản xuất.",
  },
  {
    id: 5,
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1600&q=85",
    tag: "Nhà phố hiện đại",
    title: "NHÀ PHỐ HIỆN ĐẠI",
    subtitle: "Tinh tế – Thông minh – Tiết kiệm",
    desc: "Tối ưu diện tích đất hẹp, tạo ra không gian sống rộng rãi, thoáng đãng và hiện đại.",
  },
];

const STATS = [
  { value: 15, suffix: "+", label: "Năm kinh nghiệm" },
  { value: 320, suffix: "+", label: "Công trình hoàn thành" },
  { value: 98, suffix: "%", label: "Khách hàng hài lòng" },
  { value: 50, suffix: "+", label: "Kỹ sư & Kiến trúc sư" },
];

const SERVICES = [
  {
    icon: "🏠",
    title: "Xây nhà trọn gói",
    desc: "Thi công từ móng đến hoàn thiện, bàn giao chìa khóa đúng tiến độ.",
  },
  {
    icon: "🏢",
    title: "Công trình thương mại",
    desc: "Xây dựng văn phòng, TTTM, khách sạn đảm bảo tiêu chuẩn kỹ thuật.",
  },
  {
    icon: "🏭",
    title: "Xưởng & Nhà máy",
    desc: "Thi công nhà xưởng, nhà máy công nghiệp tối ưu không gian sản xuất.",
  },
  {
    icon: "🔨",
    title: "Sửa chữa & Cải tạo",
    desc: "Nâng cấp công trình cũ nhanh chóng, ít ảnh hưởng sinh hoạt.",
  },
  {
    icon: "🎨",
    title: "Thiết kế nội thất",
    desc: "Không gian sống hiện đại, sang trọng phù hợp phong cách của bạn.",
  },
  {
    icon: "📐",
    title: "Thiết kế kiến trúc",
    desc: "Lập hồ sơ thiết kế, kết cấu và xin phép xây dựng đầy đủ.",
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "Biệt thự Thảo Điền",
    category: "Nhà ở",
    location: "Quận 2, TP.HCM",
    year: 2024,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
  },
  {
    id: 2,
    title: "Văn phòng Sunrise Tower",
    category: "Thương mại",
    location: "Quận 7, TP.HCM",
    year: 2024,
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
  },
  {
    id: 3,
    title: "Nhà phố liên kế Bình Chánh",
    category: "Nhà ở",
    location: "Bình Chánh, TP.HCM",
    year: 2023,
    img: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
  },
  {
    id: 4,
    title: "Nhà máy Đồng Nai",
    category: "Công nghiệp",
    location: "Đồng Nai",
    year: 2023,
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
  },
  {
    id: 5,
    title: "Chung cư mini Gò Vấp",
    category: "Nhà ở",
    location: "Gò Vấp, TP.HCM",
    year: 2023,
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
  },
  {
    id: 6,
    title: "Khách sạn Mũi Né",
    category: "Thương mại",
    location: "Phan Thiết",
    year: 2022,
    img: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80",
  },
];

const WHY_US = [
  {
    icon: "✅",
    title: "Cam kết tiến độ",
    desc: "Bàn giao đúng hạn. Phạt hợp đồng nếu chậm tiến độ.",
  },
  {
    icon: "💎",
    title: "Vật liệu chính hãng",
    desc: "100% vật liệu có nguồn gốc rõ ràng, chất lượng kiểm chứng.",
  },
  {
    icon: "🛡️",
    title: "Bảo hành 5 năm",
    desc: "Bảo hành kết cấu 5 năm, điện nước 2 năm sau bàn giao.",
  },
  {
    icon: "💰",
    title: "Giá minh bạch",
    desc: "Báo giá chi tiết từng hạng mục, không phát sinh chi phí ẩn.",
  },
];

// ── Counter animation ────────────────────────────────────────────────────────
function useCounter(target, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, active]);
  return count;
}

function StatCard({ value, suffix, label, active }) {
  const count = useCounter(value, 1800, active);
  return (
    <div className="text-center">
      <div className="text-4xl md:text-5xl font-bold text-orange-500 mb-1">
        {active ? count : 0}
        {suffix}
      </div>
      <div className="text-gray-300 text-sm font-medium">{label}</div>
    </div>
  );
}

// ── Main Component ───────────────────────────────────────────────────────────
export default function HomePage() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [statsOn, setStatsOn] = useState(false);
  const [filter, setFilter] = useState("Tất cả");
  const timerRef = useRef(null);
  const statsRef = useRef(null);

  // ── Auto slide ──────────────────────────────────────────────────────────
  const goTo = useCallback(
    (idx) => {
      if (animating) return;
      setAnimating(true);
      setCurrent(idx);
      setTimeout(() => setAnimating(false), 700);
    },
    [animating],
  );

  const next = useCallback(
    () => goTo((current + 1) % SLIDES.length),
    [current, goTo],
  );
  const prev = useCallback(
    () => goTo((current - 1 + SLIDES.length) % SLIDES.length),
    [current, goTo],
  );

  useEffect(() => {
    timerRef.current = setInterval(next, 7000);
    return () => clearInterval(timerRef.current);
  }, [next]);

  // Pause on hover
  const pauseSlider = () => clearInterval(timerRef.current);
  const resumeSlider = () => {
    timerRef.current = setInterval(next, 7000);
  };

  // ── Stats intersection observer ─────────────────────────────────────────
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setStatsOn(true);
      },
      { threshold: 0.3 },
    );
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const categories = ["Tất cả", "Nhà ở", "Thương mại", "Công nghiệp"];
  const filtered =
    filter === "Tất cả"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="overflow-x-hidden">
      {/* ══════════════════════════════════════════════════════
          HERO SLIDER
      ══════════════════════════════════════════════════════ */}
      <section
        className="relative w-full h-screen min-h-[600px] overflow-hidden select-none"
        onMouseEnter={pauseSlider}
        onMouseLeave={resumeSlider}
      >
        {/* Slides */}
        {SLIDES.map((slide, i) => (
          <div
            key={slide.id}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{
              opacity: i === current ? 1 : 0,
              zIndex: i === current ? 1 : 0,
            }}
          >
            {/* Background image */}
            <img
              src={slide.img}
              alt={slide.title}
              className="w-full h-full object-cover"
              style={{
                transform: i === current ? "scale(1.05)" : "scale(1)",
                transition: "transform 6s ease-out",
              }}
            />
            {/* Overlay gradient */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(17,17,17,0.85) 0%, rgba(17,17,17,0.5) 55%, rgba(17,17,17,0.1) 100%)",
              }}
            />
          </div>
        ))}

        {/* Content */}
        <div className="absolute inset-0 z-10 flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full">
            <div className="max-w-2xl">
              {/* Tag badge */}
              <div
                key={`tag-${current}`}
                className="inline-flex items-center gap-2 mb-5"
                style={{ animation: "slideUp 0.6s ease forwards" }}
              >
                <span className="w-8 h-0.5 bg-orange-500"></span>
                <span className="text-orange-400 text-sm font-semibold uppercase tracking-widest">
                  {SLIDES[current].tag}
                </span>
              </div>

              {/* Title */}
              <h1
                key={`title-${current}`}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4"
                style={{ animation: "slideUp 0.7s ease 0.1s both" }}
              >
                {SLIDES[current].title}
              </h1>

              {/* Subtitle */}
              <p
                key={`sub-${current}`}
                className="text-orange-400 font-bold text-base sm:text-lg tracking-widest mb-5 uppercase"
                style={{ animation: "slideUp 0.7s ease 0.2s both" }}
              >
                {SLIDES[current].subtitle}
              </p>

              {/* Desc */}
              <p
                key={`desc-${current}`}
                className="text-gray-300 text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
                style={{ animation: "slideUp 0.7s ease 0.3s both" }}
              >
                {SLIDES[current].desc}
              </p>

              {/* Buttons */}
              <div
                key={`btn-${current}`}
                className="flex flex-col sm:flex-row gap-4"
                style={{ animation: "slideUp 0.7s ease 0.4s both" }}
              >
                <Link
                  to="/contact"
                  className="bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold px-8 py-4 rounded-lg transition-all duration-200 text-center text-sm uppercase tracking-wide"
                >
                  Nhận báo giá miễn phí →
                </Link>
                <Link
                  to="/projects"
                  className="border-2 border-white/60 hover:border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-all duration-200 text-center text-sm uppercase tracking-wide"
                >
                  Xem công trình
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={prev}
          className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-orange-500 border border-white/20 hover:border-orange-500 text-white flex items-center justify-center transition-all duration-200"
          aria-label="Slide trước"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          onClick={next}
          className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/40 hover:bg-orange-500 border border-white/20 hover:border-orange-500 text-white flex items-center justify-center transition-all duration-200"
          aria-label="Slide sau"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Dots + progress bar */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="relative h-1 rounded-full overflow-hidden transition-all duration-300"
                style={{
                  width: i === current ? 40 : 20,
                  background: "rgba(255,255,255,0.3)",
                }}
                aria-label={`Slide ${i + 1}`}
              >
                {i === current && (
                  <span
                    className="absolute inset-y-0 left-0 bg-orange-500 rounded-full"
                    style={{ animation: "progress 7s linear forwards" }}
                  />
                )}
              </button>
            ))}
          </div>
          <span className="text-white/50 text-xs font-mono">
            {String(current + 1).padStart(2, "0")} /{" "}
            {String(SLIDES.length).padStart(2, "0")}
          </span>
        </div>

        {/* Thumbnail strip */}
        <div className="absolute bottom-8 right-6 z-20 hidden lg:flex flex-col gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              className="relative w-16 h-10 rounded overflow-hidden border-2 transition-all duration-200"
              style={{
                borderColor:
                  i === current ? "#f97316" : "rgba(255,255,255,0.2)",
                opacity: i === current ? 1 : 0.5,
              }}
            >
              <img src={s.img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* CSS animations */}
        <style>{`
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(28px); }
            to   { opacity: 1; transform: translateY(0); }
          }
          @keyframes progress {
            from { width: 0%; }
            to   { width: 100%; }
          }
        `}</style>
      </section>

      {/* ══════════════════════════════════════════════════════
          STATS BAR
      ══════════════════════════════════════════════════════ */}
      <section ref={statsRef} className="bg-gray-900 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} active={statsOn} />
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          SERVICES
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">
              Dịch vụ của chúng tôi
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Giải pháp xây dựng toàn diện
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto text-sm">
              Từ thiết kế đến thi công, chúng tôi cung cấp đầy đủ dịch vụ cho
              mọi loại công trình.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-orange-300 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2 group-hover:text-orange-500 transition-colors">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          PROJECTS
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-2">
                Công trình tiêu biểu
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Dự án đã thực hiện
              </h2>
            </div>
            <Link
              to="/projects"
              className="text-orange-500 font-medium hover:text-orange-600 text-sm"
            >
              Xem tất cả →
            </Link>
          </div>

          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === cat
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-orange-50 hover:text-orange-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.id}`}
                className="group rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative overflow-hidden h-56">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {p.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 text-base mb-1 group-hover:text-orange-500 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    📍 {p.location} · {p.year}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          WHY US
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="text-orange-500 font-semibold text-sm uppercase tracking-widest mb-3">
              Tại sao chọn chúng tôi
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Cam kết của NNT Construction
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_US.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 text-center border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all duration-300"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════════════════════ */}
      <section className="py-20 bg-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sẵn sàng bắt đầu dự án của bạn?
          </h2>
          <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
            Liên hệ ngay để được tư vấn miễn phí và nhận báo giá chi tiết trong
            vòng 24 giờ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-orange-500 hover:bg-orange-50 font-bold px-8 py-4 rounded-lg transition-colors inline-flex items-center gap-2"
            >
              📞 Liên hệ ngay
            </Link>
            <a
              href="tel:0901234567"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Gọi: 0901 234 567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
