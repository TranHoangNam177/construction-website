import { useState } from "react";
import { Link } from "react-router-dom";

// ── Data ─────────────────────────────────────────────────────────────────────
const CONTACT_INFO = [
  {
    icon: "📍",
    label: "Địa chỉ",
    value: "123 Nguyễn Văn Linh, P.Tân Phong, Q.7, TP.HCM",
    href: null,
  },
  {
    icon: "📞",
    label: "Điện thoại",
    value: "0901 234 567",
    href: "tel:0901234567",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "info@nntconstruction.vn",
    href: "mailto:info@nntconstruction.vn",
  },
  {
    icon: "🕐",
    label: "Giờ làm việc",
    value: "Thứ 2 – Thứ 7: 8:00 – 17:30",
    href: null,
  },
];

const SERVICES_OPTIONS = [
  "Xây nhà trọn gói",
  "Công trình thương mại",
  "Nhà xưởng & Nhà máy",
  "Sửa chữa & Cải tạo",
  "Thiết kế nội thất",
  "Thiết kế kiến trúc",
  "Tư vấn & Báo giá",
];

const BUDGETS = [
  "Dưới 500 triệu",
  "500 triệu – 1 tỷ",
  "1 tỷ – 3 tỷ",
  "3 tỷ – 10 tỷ",
  "Trên 10 tỷ",
  "Chưa xác định",
];

// ── Component ─────────────────────────────────────────────────────────────────
const INIT = {
  name: "",
  phone: "",
  email: "",
  service: "",
  budget: "",
  address: "",
  message: "",
};

export default function ContactPage() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: "" }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Vui lòng nhập họ tên";
    if (!form.phone.trim()) e.phone = "Vui lòng nhập số điện thoại";
    else if (!/^(0|\+84)[0-9]{8,9}$/.test(form.phone.trim()))
      e.phone = "Số điện thoại không hợp lệ";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Email không hợp lệ";
    if (!form.service) e.service = "Vui lòng chọn dịch vụ";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    // Giả lập gọi API (thay bằng axios.post('/api/contacts', form) thực tế)
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl border text-sm transition-colors outline-none ${
      errors[field]
        ? "border-red-400 bg-red-50 focus:border-red-500"
        : "border-gray-200 bg-white focus:border-orange-400 hover:border-gray-300"
    }`;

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
            <span className="text-orange-400">Liên hệ</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
            Liên hệ <span className="text-orange-500">với chúng tôi</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-xl">
            Để lại thông tin, chuyên gia của NNT sẽ tư vấn và báo giá miễn phí
            trong vòng <strong className="text-white">24 giờ</strong>.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ──────────────────────────────────────────────────── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* ── LEFT: Contact info ─────────────────────────────────────── */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <p className="text-orange-500 font-semibold text-xs uppercase tracking-widest mb-2">
                  Thông tin liên hệ
                </p>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">
                  Nhiều cách để kết nối
                </h2>
                <p className="text-gray-500 text-sm">
                  Chọn kênh phù hợp hoặc điền form bên cạnh.
                </p>
              </div>

              {/* Info cards */}
              <div className="space-y-3">
                {CONTACT_INFO.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4 bg-white rounded-2xl p-5 border border-gray-100 hover:border-orange-200 hover:shadow-sm transition-all duration-200"
                  >
                    <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-semibold text-gray-900 hover:text-orange-500 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-gray-900">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="bg-white rounded-2xl p-5 border border-gray-100">
                <p className="text-sm font-semibold text-gray-900 mb-3">
                  Theo dõi chúng tôi
                </p>
                <div className="flex gap-3">
                  {[
                    { label: "Facebook", bg: "bg-blue-600", icon: "f" },
                    { label: "Zalo", bg: "bg-blue-500", icon: "Z" },
                    { label: "YouTube", bg: "bg-red-600", icon: "▶" },
                    { label: "TikTok", bg: "bg-gray-900", icon: "♪" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href="#"
                      className={`${s.bg} hover:opacity-80 w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold transition-opacity`}
                      title={s.label}
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Map embed */}
              <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm h-52">
                <iframe
                  title="Bản đồ NNT Construction"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.9482890498513!2d106.69765631462258!3d10.732823261967423!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f8c67c30f2b%3A0xe78f2f6d5c7ff0f4!2zTmd1eeG7hW4gVsSDbiBMaW5oLCBUw6JuIFBob25nLCBRdeG6rW4gNywgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oLCBWaWV0bmFt!5e0!3m2!1sen!2s!4v1617000000000!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>

            {/* ── RIGHT: Contact form ────────────────────────────────────── */}
            <div className="lg:col-span-3">
              {submitted ? (
                /* Success state */
                <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center h-full flex flex-col items-center justify-center">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mb-5">
                    ✅
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Gửi thành công!
                  </h3>
                  <p className="text-gray-500 max-w-sm mb-8">
                    Cảm ơn bạn đã liên hệ. Chuyên gia của NNT sẽ gọi lại trong
                    vòng <strong>24 giờ</strong> để tư vấn chi tiết.
                  </p>
                  <button
                    onClick={() => {
                      setForm(INIT);
                      setSubmitted(false);
                    }}
                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-xl transition-colors"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              ) : (
                /* Form */
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm"
                  noValidate
                >
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    Gửi yêu cầu tư vấn
                  </h3>
                  <p className="text-gray-400 text-sm mb-7">
                    Điền thông tin, chúng tôi sẽ liên hệ sớm nhất.
                  </p>

                  {/* Row 1: Name + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Họ và tên <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="Nguyễn Văn A"
                        value={form.name}
                        onChange={(e) => set("name", e.target.value)}
                        className={inputClass("name")}
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Số điện thoại <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="0901 234 567"
                        value={form.phone}
                        onChange={(e) => set("phone", e.target.value)}
                        className={inputClass("phone")}
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="email@example.com"
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Service + Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Dịch vụ quan tâm <span className="text-red-500">*</span>
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => set("service", e.target.value)}
                        className={inputClass("service")}
                      >
                        <option value="">-- Chọn dịch vụ --</option>
                        {SERVICES_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p className="text-red-500 text-xs mt-1">
                          {errors.service}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Ngân sách dự kiến
                      </label>
                      <select
                        value={form.budget}
                        onChange={(e) => set("budget", e.target.value)}
                        className={inputClass("budget")}
                      >
                        <option value="">-- Chọn ngân sách --</option>
                        {BUDGETS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="mb-4">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Địa chỉ công trình
                    </label>
                    <input
                      type="text"
                      placeholder="Số nhà, đường, phường/xã, quận/huyện..."
                      value={form.address}
                      onChange={(e) => set("address", e.target.value)}
                      className={inputClass("address")}
                    />
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                      Nội dung yêu cầu
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Mô tả sơ bộ công trình: diện tích đất, số tầng, phong cách mong muốn, yêu cầu đặc biệt..."
                      value={form.message}
                      onChange={(e) => set("message", e.target.value)}
                      className={`${inputClass("message")} resize-none`}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold py-4 rounded-xl transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Đang gửi...
                      </>
                    ) : (
                      "📨 Gửi yêu cầu tư vấn"
                    )}
                  </button>

                  <p className="text-center text-gray-400 text-xs mt-4">
                    🔒 Thông tin của bạn được bảo mật tuyệt đối
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── QUICK CONTACT BAR ─────────────────────────────────────────────── */}
      <section className="py-12 bg-gray-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              {
                icon: "📞",
                title: "Gọi ngay",
                value: "0901 234 567",
                href: "tel:0901234567",
                btn: "Gọi ngay",
                color: "bg-orange-500 hover:bg-orange-600",
              },
              {
                icon: "💬",
                title: "Zalo",
                value: "Chat trực tiếp với tư vấn viên",
                href: "https://zalo.me/0901234567",
                btn: "Nhắn Zalo",
                color: "bg-blue-500 hover:bg-blue-600",
              },
              {
                icon: "✉️",
                title: "Email",
                value: "info@nntconstruction.vn",
                href: "mailto:info@nntconstruction.vn",
                btn: "Gửi email",
                color: "bg-gray-600 hover:bg-gray-500",
              },
            ].map((c) => (
              <div
                key={c.title}
                className="bg-white/5 rounded-2xl p-6 border border-white/10"
              >
                <div className="text-3xl mb-3">{c.icon}</div>
                <p className="text-white font-semibold mb-1">{c.title}</p>
                <p className="text-gray-400 text-sm mb-4">{c.value}</p>
                <a
                  href={c.href}
                  className={`${c.color} text-white text-sm font-semibold px-6 py-2 rounded-lg transition-colors inline-block`}
                >
                  {c.btn}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
