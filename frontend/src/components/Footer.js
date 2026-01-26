import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-white to-pink-50 border-t border-pink-100 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white font-bold">
                FG
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-pink-400 bg-clip-text text-transparent" style={{ fontFamily: 'Playfair Display, serif' }}>
                Femina Glow
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              متجرك الموثوق لمنتجات العناية والجمال
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors" data-testid="social-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors" data-testid="social-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors" data-testid="social-twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  الرئيسية
                </Link>
              </li>
              <li>
                <Link to="/category/all" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  المنتجات
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  من نحن
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  تواصل معنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">خدمة العملاء</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  سياسة الاستخدام
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  الشحن والتوصيل
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-pink-600 transition-colors text-sm">
                  سياسة الإرجاع
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-gray-900 mb-4">تواصل معنا</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-gray-600 text-sm">
                <Phone className="w-4 h-4 text-pink-600" />
                <span dir="ltr">+222 32 76 72 50</span>
              </li>
              <li className="flex items-center space-x-2 text-gray-600 text-sm">
                <Mail className="w-4 h-4 text-pink-600" />
                <span>info@feminaglow.com</span>
              </li>
              <li className="flex items-start space-x-2 text-gray-600 text-sm">
                <MapPin className="w-4 h-4 text-pink-600 mt-0.5" />
                <span>نواكشوط، موريتانيا<br />عرفات - كرفور ديسق</span>
              </li>
              <li className="text-gray-600 text-sm font-medium">
                مفتوح 24/7
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-pink-100 mt-8 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            &copy; 2025 Femina Glow. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;