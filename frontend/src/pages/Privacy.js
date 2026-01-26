import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, FileText, AlertCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Privacy = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <div className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="privacy-title"
          >
            سياسة الاستخدام والخصوصية
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600 leading-relaxed"
          >
            نحن نحترم خصوصيتك ونحمي بياناتك
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="space-y-12">
          {/* Privacy Policy */}
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-pink-600" />
              </div>
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                سياسة الخصوصية
              </h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                في Femina Glow، نلتزم بحماية خصوصيتك وأمان معلوماتك الشخصية. نحن نجمع فقط المعلومات الضرورية لتقديم خدماتنا بشكل أفضل.
              </p>
              <p>
                المعلومات التي نجمعها تشمل: الاسم، رقم الهاتف، العنوان، والبريد الإلكتروني. نستخدم هذه المعلومات فقط لإتمام طلباتك والتواصل معك.
              </p>
            </div>
          </section>

          {/* Data Protection */}
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <Lock className="w-6 h-6 text-pink-600" />
              </div>
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                حماية البيانات
              </h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                نستخدم أحدث تقنيات التشفير والأمان لحماية بياناتك. لن نشارك معلوماتك مع أي طرف ثالث دون موافقتك.
              </p>
              <p>
                جميع المعاملات المالية تتم عبر بوابات دفع آمنة ومشفرة.
              </p>
            </div>
          </section>

          {/* Terms of Use */}
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-pink-600" />
              </div>
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                شروط الاستخدام
              </h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-600">
              <ul className="space-y-3 list-disc list-inside">
                <li>يجب أن تكون جميع المعلومات المقدمة صحيحة ودقيقة</li>
                <li>الأسعار قابلة للتغيير دون إشعار مسبق</li>
                <li>نحتفظ بالحق في رفض أي طلب دون إبداء الأسباب</li>
                <li>سياسة الإرجاع متاحة خلال 14 يومًا من الاستلام</li>
              </ul>
            </div>
          </section>

          {/* Shipping & Returns */}
          <section>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-pink-600" />
              </div>
              <h2 className="text-3xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                الشحن والإرجاع
              </h2>
            </div>
            <div className="prose prose-lg max-w-none text-gray-600">
              <p className="mb-4">
                <strong>الشحن:</strong> نقوم بالتوصيل إلى جميع مدن المملكة خلال 2-5 أيام عمل. تكلفة الشحن تحسب حسب المنطقة.
              </p>
              <p>
                <strong>الإرجاع:</strong> يمكنك إرجاع المنتجات خلال 14 يومًا من تاريخ الاستلام، بشرط أن تكون في حالتها الأصلية ولم يتم استخدامها.
              </p>
            </div>
          </section>
        </div>

        {/* Contact */}
        <div className="mt-16 p-8 bg-gradient-to-br from-pink-50 to-white rounded-2xl border border-pink-100">
          <h3 className="text-2xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
            هل لديك استفسار؟
          </h3>
          <p className="text-gray-600 mb-4">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية أو شروط الاستخدام، لا تتردد في التواصل معنا.
          </p>
          <p className="text-pink-600 font-medium">
            info@feminaglow.com | +966 50 123 4567
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Privacy;