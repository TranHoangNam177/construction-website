import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────────────────
const STATS = [
  { value: 15, suffix: "+", label: "Năm thành lập" },
  { value: 320, suffix: "+", label: "Công trình hoàn thành" },
  { value: 98, suffix: "%", label: "Khách hàng hài lòng" },
  { value: 50, suffix: "+", label: "Kỹ sư & Kiến trúc sư" },
];

const TIMELINE = [
  {
    year: "2009",
    title: "Thành lập công ty",
    desc: "NNT Construction ra đời với đội ngũ 5 kỹ sư xây dựng đầu tiên, bắt đầu thi công các công trình nhà ở dân dụng tại TP.HCM.",
  },
  {
    year: "2013",
    title: "Mở rộng quy mô",
    desc: "Đội ngũ phát triển lên 20 người, mở rộng lĩnh vực sang công trình thương mại và văn phòng tại các quận trung tâm.",
  },
  {
    year: "2017",
    title: "Chứng nhận ISO",
    desc: "Đạt chứng nhận ISO 9001:2015 về hệ thống quản lý chất lượng, khẳng định cam kết với tiêu chuẩn quốc tế.",
  },
  {
    year: "2020",
    title: "100 công trình",
    desc: "Hoàn thành cột mốc 100 công trình, bao gồm biệt thự, nhà phố, văn phòng và nhà máy công nghiệp.",
  },
  {
    year: "2024",
    title: "Vươn tầm khu vực",
    desc: "Mở rộng hoạt động ra các tỉnh Bình Dương, Đồng Nai, Long An. Đội ngũ hơn 50 chuyên gia, 320+ công trình hoàn thành.",
  },
];

const TEAM = [
  {
    name: "Nguyễn Văn A",
    role: "Giám đốc điều hành",
    exp: "20 năm kinh nghiệm",
    avatar: "NVA",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Trần Thị B",
    role: "Trưởng phòng thiết kế",
    exp: "15 năm kinh nghiệm",
    avatar: "TTB",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Lê Minh C",
    role: "Kỹ sư trưởng kết cấu",
    exp: "12 năm kinh nghiệm",
    avatar: "LMC",
    color: "bg-green-100 text-green-700",
  },
  {
    name: "Phạm Quốc D",
    role: "Giám sát thi công",
    exp: "10 năm kinh nghiệm",
    avatar: "PQD",
    color: "bg-purple-100 text-purple-700",
  },
];

const VALUES = [
  {
    icon: "🎯",
    title: "Tận tâm",
    desc: "Đặt lợi ích khách hàng lên hàng đầu. Mỗi công trình đều được chúng tôi thực hiện như ngôi nhà của chính mình.",
  },
  {
    icon: "🔒",
    title: "Uy tín",
    desc: "Cam kết thực hiện đúng hợp đồng về chất lượng, tiến độ và chi phí. Không phát sinh ẩn, minh bạch từng hạng mục.",
  },
  {
    icon: "🌱",
    title: "Bền vững",
    desc: "Ứng dụng vật liệu xanh và công nghệ xây dựng tiên tiến để tạo ra các công trình thân thiện môi trường, bền vững lâu dài.",
  },
  {
    icon: "💡",
    title: "Sáng tạo",
    desc: "Không ngừng cập nhật xu hướng kiến trúc và kỹ thuật xây dựng mới nhất, mang đến giải pháp tối ưu cho từng dự án.",
  },
];

const CERTS = [
  { label: "ISO 9001:2015", sub: "Quản lý chất lượng" },
  { label: "Giấy phép xây dựng", sub: "Bộ Xây dựng cấp" },
  { label: "Chứng chỉ năng lực", sub: "Hạng I – Bộ XD" },
  { label: "Top 10 nhà thầu", sub: "TP.HCM 2023" },
];

const CERT_GALLERY = [
  {
    id: 1,
    img: "https://i.pinimg.com/736x/50/ff/5b/50ff5b2e2778e4011652e692b792a831.jpg",
    title: "Chứng chỉ năng lực hoạt động xây dựng",
    issuer: "Sở Xây dựng TP.HCM",
    number: "HCM-00065380",
    year: "2022",
  },
  {
    id: 2,
    img: "https://i.pinimg.com/736x/50/ff/5b/50ff5b2e2778e4011652e692b792a831.jpg",
    title: "Giấy chứng nhận đăng ký doanh nghiệp",
    issuer: "Phòng đăng ký kinh doanh TP.HCM",
    number: "3702338204",
    year: "2015",
  },
  {
    id: 3,
    img: "https://i.pinimg.com/736x/50/ff/5b/50ff5b2e2778e4011652e692b792a831.jpg",
    title: "Chứng nhận ISO 9001:2015",
    issuer: "Tổ chức chứng nhận quốc tế",
    number: "ISO-VN-2017-0042",
    year: "2017",
  },
];

// ── Counter hook ─────────────────────────────────────────────────────────────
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

// ── Reusable section heading ─────────────────────────────────────────────────
function SectionHead({ tag, title, center = false }) {
  return (
    <div className={center ? "text-center mb-14" : "mb-12"}>
      <p className="text-orange-500 font-semibold text-xs uppercase tracking-widest mb-2">
        {tag}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
        {title}
      </h2>
    </div>
  );
}

// ── Stat card với animated counter ───────────────────────────────────────────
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

// ── Main ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const [certOpen, setCertOpen] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setCertOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const [statsOn, setStatsOn] = useState(false);
  const statsRef = useRef(null);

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

  return (
    <div className="overflow-x-hidden">
      {/* ── PAGE HERO ─────────────────────────────────────────────────────── */}
      <section
        className="relative pt-32 pb-20 flex items-center"
        style={{
          background:
            "linear-gradient(135deg, #111 0%, #1c1c1e 60%, #2d1a0e 100%)",
        }}
      >
        {/* Lưới nền */}
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 40px,#fff 40px,#fff 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,#fff 40px,#fff 41px)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-orange-400 transition-colors">
              Trang chủ
            </Link>
            <span>/</span>
            <span className="text-orange-400">Giới thiệu</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 text-orange-400 text-xs font-semibold px-4 py-2 rounded-full mb-5 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
                Về chúng tôi
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-5">
                Xây dựng <span className="text-orange-500">niềm tin</span> từng
                công trình
              </h1>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Hơn 15 năm kinh nghiệm, NNT Construction tự hào là đơn vị thi
                công xây dựng uy tín hàng đầu tại TP.HCM — nơi mỗi công trình là
                một cam kết về chất lượng, tiến độ và sự tận tâm.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3.5 rounded-lg transition-colors text-sm"
                >
                  Liên hệ ngay →
                </Link>
                <Link
                  to="/projects"
                  className="border border-white/30 hover:border-white/60 text-white font-semibold px-7 py-3.5 rounded-lg transition-colors text-sm"
                >
                  Xem dự án
                </Link>
              </div>
            </div>

            {/* Right — quick stat cards */}
            <div className="grid grid-cols-2 gap-4">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors"
                >
                  <div className="text-3xl font-black text-orange-500 mb-1">
                    {s.value}
                    {s.suffix}
                  </div>
                  <div className="text-gray-300 text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STORY ─────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image collage */}
          <div className="relative h-[420px]">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=700&q=80"
              alt="Công trình NNT"
              className="absolute top-0 left-0 w-3/4 h-72 object-cover rounded-2xl shadow-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=500&q=80"
              alt="Đội ngũ NNT"
              className="absolute bottom-0 right-0 w-2/3 h-56 object-cover rounded-2xl shadow-xl border-4 border-white"
            />
            {/* Badge nổi */}
            <div className="absolute top-52 right-4 bg-orange-500 text-white rounded-2xl px-5 py-4 shadow-xl text-center z-10">
              <div className="text-3xl font-black leading-none">15+</div>
              <div className="text-xs font-semibold mt-1 opacity-90">
                Năm kinh nghiệm
              </div>
            </div>
          </div>

          {/* Text */}
          <div>
            <SectionHead
              tag="Câu chuyện của chúng tôi"
              title="Từ đam mê đến uy tín"
            />
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                NNT Construction được thành lập năm 2009 bởi những kỹ sư xây
                dựng trẻ đầy nhiệt huyết, với khát vọng mang đến những công
                trình chất lượng cao, giá cả minh bạch và đúng tiến độ cho người
                dân TP.HCM.
              </p>
              <p>
                Qua hơn 15 năm phát triển, chúng tôi đã hoàn thành hơn{" "}
                <strong className="text-gray-900">320 công trình</strong> lớn
                nhỏ — từ nhà ở dân dụng, biệt thự cao cấp đến văn phòng thương
                mại và nhà máy công nghiệp.
              </p>
              <p>
                Điều làm nên sức mạnh của NNT không chỉ là kỹ thuật, mà còn là
                <strong className="text-gray-900">
                  {" "}
                  văn hóa doanh nghiệp
                </strong>{" "}
                — đề cao sự tận tâm, trung thực và luôn đặt quyền lợi khách hàng
                lên trên hết.
              </p>
            </div>

            {/* Certs */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {CERTS.map((c) => (
                <div
                  key={c.label}
                  className="flex items-start gap-3 bg-gray-50 rounded-xl p-4 border border-gray-100"
                >
                  <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-orange-500 text-sm">✓</span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {c.label}
                    </div>
                    <div className="text-xs text-gray-400">{c.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS COUNTER ─────────────────────────────────────────────────── */}
      <section ref={statsRef} className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s) => (
            <StatCard key={s.label} {...s} active={statsOn} />
          ))}
        </div>
      </section>

      {/* ── VALUES ────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead
            tag="Giá trị cốt lõi"
            title="Những điều chúng tôi tin tưởng"
            center
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-12 h-12 bg-orange-50 group-hover:bg-orange-100 rounded-xl flex items-center justify-center text-2xl mb-5 transition-colors">
                  {v.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-3 group-hover:text-orange-500 transition-colors">
                  {v.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <SectionHead
            tag="Hành trình phát triển"
            title="Từ khởi đầu đến hôm nay"
            center
          />
          <div className="relative">
            {/* Đường kẻ dọc */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 -translate-x-1/2 hidden md:block" />

            <div className="space-y-10">
              {TIMELINE.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-0 items-start ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content box */}
                  <div
                    className={`md:w-[46%] ${i % 2 === 0 ? "md:pr-10 md:text-right" : "md:pl-10"}`}
                  >
                    <div className="bg-white border border-gray-100 hover:border-orange-200 hover:shadow-md rounded-2xl p-6 transition-all duration-300">
                      <div className="text-orange-500 font-black text-2xl mb-2">
                        {item.year}
                      </div>
                      <h4 className="font-bold text-gray-900 text-base mb-2">
                        {item.title}
                      </h4>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  {/* Dot giữa */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-6 w-4 h-4 rounded-full bg-orange-500 border-4 border-white shadow z-10" />

                  {/* Spacer bên còn lại */}
                  <div className="md:w-[46%]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ──────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead
            tag="Đội ngũ lãnh đạo"
            title="Con người tạo nên NNT"
            center
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group"
              >
                {/* Avatar */}
                <div
                  className={`w-16 h-16 rounded-full ${member.color} flex items-center justify-center text-xl font-black mx-auto mb-4`}
                >
                  {member.avatar}
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-1 group-hover:text-orange-500 transition-colors">
                  {member.name}
                </h3>
                <p className="text-orange-500 text-xs font-semibold mb-1">
                  {member.role}
                </p>
                <p className="text-gray-400 text-xs">{member.exp}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CERTIFICATES GALLERY ──────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHead
            tag="Pháp lý & Chứng nhận"
            title="Giấy tờ pháp lý đầy đủ"
            center
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {CERT_GALLERY.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setCertOpen(cert)}
                className="group cursor-pointer"
              >
                {/* Khung viền vàng kiểu chứng chỉ */}
                <div
                  className="relative rounded-xl overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl"
                  style={{
                    border: "3px solid #c9a84c",
                    boxShadow:
                      "0 0 0 1px #e8c96a, 0 4px 24px rgba(201,168,76,0.25)",
                  }}
                >
                  {/* Corner ornaments */}
                  {[
                    "top-0 left-0",
                    "top-0 right-0 rotate-90",
                    "bottom-0 right-0 rotate-180",
                    "bottom-0 left-0 -rotate-90",
                  ].map((pos, i) => (
                    <div
                      key={i}
                      className={`absolute ${pos} w-7 h-7 z-10 pointer-events-none`}
                    >
                      <svg viewBox="0 0 28 28" fill="none">
                        <path
                          d="M2 2 L14 2 L14 5 L5 5 L5 14 L2 14 Z"
                          fill="#c9a84c"
                        />
                        <path
                          d="M2 2 L14 2 L14 5 L5 5 L5 14 L2 14 Z"
                          fill="none"
                          stroke="#e8c96a"
                          strokeWidth="0.5"
                        />
                      </svg>
                    </div>
                  ))}

                  {/* Certificate image */}
                  <div className="relative aspect-[3/4] bg-amber-50 overflow-hidden">
                    <img
                      src={cert.img}
                      alt={cert.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Overlay khi hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 rounded-full px-5 py-2.5 text-sm font-semibold text-gray-800 flex items-center gap-2">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                        Xem chi tiết
                      </div>
                    </div>
                  </div>

                  {/* Info strip dưới ảnh */}
                  <div
                    className="px-4 py-3 text-center"
                    style={{
                      background:
                        "linear-gradient(135deg, #1a1200 0%, #2d1f00 100%)",
                      borderTop: "2px solid #c9a84c",
                    }}
                  >
                    <p className="text-xs font-bold text-amber-300 leading-snug line-clamp-2">
                      {cert.title}
                    </p>
                    <p className="text-amber-500/70 text-xs mt-1">
                      {cert.issuer}
                    </p>
                  </div>
                </div>

                {/* Label bên dưới card */}
                <div className="mt-3 text-center">
                  <p className="text-gray-500 text-xs">
                    Số:{" "}
                    <span className="font-mono text-gray-700">
                      {cert.number}
                    </span>
                  </p>
                  <p className="text-gray-400 text-xs">Cấp năm {cert.year}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Trust note */}
          <p className="text-center text-gray-400 text-sm mt-10">
            🔒 Tất cả giấy tờ đều được cấp bởi cơ quan nhà nước có thẩm quyền và
            còn hiệu lực.
          </p>
        </div>
      </section>

      {/* ── LIGHTBOX ──────────────────────────────────────────────────────── */}
      {certOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.88)" }}
          onClick={() => setCertOpen(null)}
        >
          <div
            className="relative max-w-lg w-full"
            onClick={(e) => e.stopPropagation()}
            style={{
              border: "3px solid #c9a84c",
              borderRadius: 16,
              boxShadow: "0 0 0 1px #e8c96a, 0 8px 48px rgba(201,168,76,0.4)",
            }}
          >
            {/* Corner ornaments */}
            {[
              "top-0 left-0",
              "top-0 right-0 rotate-90",
              "bottom-0 right-0 rotate-180",
              "bottom-0 left-0 -rotate-90",
            ].map((pos, i) => (
              <div
                key={i}
                className={`absolute ${pos} w-8 h-8 z-10 pointer-events-none`}
              >
                <svg viewBox="0 0 28 28" fill="none">
                  <path
                    d="M2 2 L14 2 L14 5 L5 5 L5 14 L2 14 Z"
                    fill="#c9a84c"
                  />
                </svg>
              </div>
            ))}

            {/* Close button */}
            <button
              onClick={() => setCertOpen(null)}
              className="absolute -top-4 -right-4 z-20 w-9 h-9 bg-gray-900 border border-amber-400/50 rounded-full flex items-center justify-center text-white hover:bg-orange-500 transition-colors"
            >
              ✕
            </button>

            {/* Image */}
            <div className="rounded-t-xl overflow-hidden">
              <img
                src={certOpen.img}
                alt={certOpen.title}
                className="w-full object-contain max-h-[70vh]"
              />
            </div>

            {/* Info */}
            <div
              className="px-6 py-4 rounded-b-xl text-center"
              style={{
                background: "linear-gradient(135deg, #1a1200 0%, #2d1f00 100%)",
                borderTop: "2px solid #c9a84c",
              }}
            >
              <p className="text-amber-300 font-bold text-sm">
                {certOpen.title}
              </p>
              <p className="text-amber-500/70 text-xs mt-1">
                {certOpen.issuer} · Số: {certOpen.number} · {certOpen.year}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-orange-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sẵn sàng hợp tác cùng chúng tôi?
          </h2>
          <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">
            Liên hệ ngay để được tư vấn miễn phí và nhận báo giá chi tiết trong
            24 giờ.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-orange-500 hover:bg-orange-50 font-bold px-8 py-4 rounded-lg transition-colors"
            >
              📞 Liên hệ ngay
            </Link>
            <Link
              to="/projects"
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-lg transition-colors"
            >
              Xem công trình →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
