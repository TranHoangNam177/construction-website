import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            <span className="text-white font-bold text-lg">NNT Construction</span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400 mb-5">
            Chuyên thi công xây dựng nhà ở, công trình thương mại và công nghiệp
            với hơn 15 năm kinh nghiệm tại TP.HCM.
          </p>
          <div className="flex gap-3">
            {['fb', 'zl', 'yt'].map(s => (
              <a key={s} href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-orange-500 flex items-center justify-center transition-colors text-xs font-bold text-white">
                {s.toUpperCase()}
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Liên kết nhanh</h4>
          <ul className="space-y-2 text-sm">
            {[
              ['Trang chủ', '/'],
              ['Dự án', '/projects'],
              ['Dịch vụ', '/services'],
              ['Về chúng tôi', '/about'],
              ['Liên hệ', '/contact'],
            ].map(([label, path]) => (
              <li key={path}>
                <Link to={path} className="hover:text-orange-400 transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-white font-semibold mb-4">Dịch vụ</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            {[
              'Xây nhà trọn gói',
              'Thi công thô',
              'Hoàn thiện nội thất',
              'Sửa chữa cải tạo',
              'Thiết kế kiến trúc',
              'Tư vấn xây dựng',
            ].map(s => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Liên hệ</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2">
              <span>📍</span>
              <span className="text-gray-400">123 Nguyễn Văn Linh, Q.7, TP.HCM</span>
            </li>
            <li className="flex gap-2">
              <span>📞</span>
              <a href="tel:0901234567" className="hover:text-orange-400 transition-colors">0901 234 567</a>
            </li>
            <li className="flex gap-2">
              <span>✉️</span>
              <a href="mailto:info@nntconstruction.vn" className="hover:text-orange-400 transition-colors">info@nntconstruction.vn</a>
            </li>
            <li className="flex gap-2">
              <span>🕐</span>
              <span className="text-gray-400">Thứ 2 – Thứ 7: 8:00 – 17:30</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 py-5 px-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} NNT Construction. All rights reserved.
      </div>
    </footer>
  )
}