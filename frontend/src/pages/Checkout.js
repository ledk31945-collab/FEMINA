import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useCart } from '@/context/CartContext';
import api from '@/utils/api';
import { toast } from 'sonner';

const Checkout = () => {
  const navigate = useNavigate();
  const { cart, getSubtotal, getDiscount, getTotal, coupon, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({
    customer_name: '',
    phone: '',
    address: '',
    notes: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        customerName: form.customer_name,
        phone: form.phone,
        address: form.address,
        notes: form.notes,
        items: cart.map(item => ({
          id: item.id,
          nameAr: item.name_ar,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        subtotal: getSubtotal(),
        discount: getDiscount(),
        total: getTotal(),
        coupon: coupon?.code || null,
        status: 'new',
        date: new Date().toISOString()
      };

      // Save order to localStorage
      const orders = JSON.parse(localStorage.getItem('feminaOrders') || '[]');
      orders.push(orderData);
      localStorage.setItem('feminaOrders', JSON.stringify(orders));

      // Also save to backend API
      try {
        await api.post('/orders', {
          customer_name: form.customer_name,
          phone: form.phone,
          address: form.address,
          notes: form.notes,
          items: cart.map(item => ({
            product_id: item.id,
            product_name: item.name_ar,
            price: item.price,
            quantity: item.quantity
          })),
          subtotal: getSubtotal(),
          discount: getDiscount(),
          total: getTotal(),
          coupon_code: coupon?.code || null,
          status: 'new'
        });
      } catch (apiError) {
        console.log('Backend API not available, order saved locally');
      }

      // Prepare WhatsApp message
      const phoneNumber = '22232767250';
      let message = `*طلب جديد من Femina Glow* 🌸\n\n`;
      message += `*الاسم:* ${form.customer_name}\n`;
      message += `*رقم الهاتف:* ${form.phone}\n`;
      message += `*العنوان:* ${form.address}\n`;
      if (form.notes) {
        message += `*ملاحظات:* ${form.notes}\n`;
      }
      message += `\n*المنتجات:*\n`;
      
      cart.forEach((item, index) => {
        message += `${index + 1}. ${item.name_ar} × ${item.quantity} = ${(item.price * item.quantity).toFixed(2)} ر.س\n`;
      });
      
      message += `\n*المجموع الجزئي:* ${getSubtotal().toFixed(2)} ر.س\n`;
      if (coupon) {
        message += `*الخصم (${coupon.code}):* -${getDiscount().toFixed(2)} ر.س\n`;
      }
      message += `*الإجمالي:* ${getTotal().toFixed(2)} ر.س\n\n`;
      message += `شكراً لتسوقك معنا! 💕`;

      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

      setOrderPlaced(true);
      toast.success('تم إرسال طلبك بنجاح!');
      
      // Redirect to WhatsApp after 2 seconds
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        clearCart();
        navigate('/');
      }, 2000);
    } catch (error) {
      console.error('Error placing order:', error);
      toast.error('حدث خطأ في إرسال الطلب');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0 && !orderPlaced) {
    navigate('/cart');
    return null;
  }

  if (orderPlaced) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <CheckCircle className="w-24 h-24 mx-auto text-green-500 mb-6" data-testid="success-icon" />
          <h2 className="text-4xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="success-message">
            تم استلام طلبك بنجاح!
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            شكرًا لتسوقك معنا، سيتم التواصل معك قريبًا
          </p>
          <p className="text-sm text-gray-500">سيتم إعادة توجيهك إلى الصفحة الرئيسية...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="checkout-title">
          إتمام الطلب
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white rounded-2xl p-6 border border-gray-100">
                <h2 className="text-xl font-bold mb-6">معلومات التوصيل</h2>
                
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">الاسم الكامل *</Label>
                    <Input
                      id="name"
                      value={form.customer_name}
                      onChange={(e) => setForm({...form, customer_name: e.target.value})}
                      required
                      data-testid="name-input"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">رقم الجوال *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({...form, phone: e.target.value})}
                      required
                      placeholder="05xxxxxxxx"
                      data-testid="phone-input"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="address">العنوان *</Label>
                    <Textarea
                      id="address"
                      value={form.address}
                      onChange={(e) => setForm({...form, address: e.target.value})}
                      required
                      rows={3}
                      data-testid="address-input"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="notes">ملاحظات إضافية</Label>
                    <Textarea
                      id="notes"
                      value={form.notes}
                      onChange={(e) => setForm({...form, notes: e.target.value})}
                      rows={3}
                      data-testid="notes-input"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="btn-primary w-full text-lg py-6"
                disabled={loading}
                data-testid="place-order-button"
              >
                {loading ? 'جاري إرسال الطلب...' : 'تأكيد الطلب'}
              </Button>
            </form>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 border border-pink-100 sticky top-24">
              <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                ملخص الطلب
              </h2>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm" data-testid={`summary-item-${item.id}`}>
                    <span className="text-gray-600">{item.name_ar} x{item.quantity}</span>
                    <span className="font-medium">{(item.price * item.quantity).toFixed(2)} ر.س</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الجزئي</span>
                  <span data-testid="summary-subtotal">{getSubtotal().toFixed(2)} ر.س</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-green-600">
                    <span>الخصم ({coupon.code})</span>
                    <span data-testid="summary-discount">-{getDiscount().toFixed(2)} ر.س</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-2xl font-bold">
                <span>الإجمالي</span>
                <span className="text-pink-600" data-testid="summary-total">{getTotal().toFixed(2)} ر.س</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Checkout;