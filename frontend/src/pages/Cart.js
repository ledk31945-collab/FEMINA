import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, Tag } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/CartContext';
import api from '@/utils/api';
import { toast } from 'sonner';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, updateQuantity, removeFromCart, getSubtotal, getDiscount, getTotal, coupon, applyCoupon, removeCoupon } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    
    setValidatingCoupon(true);
    try {
      const res = await api.get(`/coupons/validate/${couponCode}`);
      applyCoupon(res.data);
    } catch (error) {
      toast.error(error.response?.data?.detail || 'كوبون غير صالح');
    } finally {
      setValidatingCoupon(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
          <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="empty-cart-message">
            سلة التسوق فارغة
          </h2>
          <p className="text-gray-600 mb-8">لم تقمي بإضافة أي منتجات بعد</p>
          <Link to="/category/all">
            <Button className="btn-primary" data-testid="continue-shopping-button">
              ابدئي التسوق
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-12" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="cart-title">
          سلة التسوق
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4" data-testid="cart-items">
            {cart.map(item => (
              <div key={item.id} className="bg-white rounded-xl p-6 border border-gray-100 flex gap-6" data-testid={`cart-item-${item.id}`}>
                <img
                  src={item.image || 'https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?w=200'}
                  alt={item.name_ar}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{item.name_ar}</h3>
                  <p className="text-sm text-gray-500 mb-3">{item.name}</p>
                  <p className="text-xl font-bold text-pink-600">{item.price} ر.س</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                    data-testid={`remove-item-${item.id}`}
                  >
                    <Trash2 className="w-5 h-5" />
                  </Button>
                  <div className="flex items-center space-x-2 bg-gray-100 rounded-full px-3 py-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6 p-0"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      data-testid={`decrease-${item.id}`}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="font-bold w-8 text-center" data-testid={`quantity-${item.id}`}>{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6 p-0"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      data-testid={`increase-${item.id}`}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-6 border border-pink-100 sticky top-24">
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
                ملخص الطلب
              </h2>

              {/* Coupon */}
              <div className="mb-6">
                <label className="block font-medium mb-2 text-sm">كود الخصم</label>
                {coupon ? (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Tag className="w-4 h-4 text-green-600" />
                      <span className="font-bold text-green-700">{coupon.code}</span>
                      <span className="text-sm text-green-600">-{coupon.discount_percentage}%</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={removeCoupon}
                      className="text-red-500 hover:text-red-600"
                      data-testid="remove-coupon-button"
                    >
                      إلغاء
                    </Button>
                  </div>
                ) : (
                  <div className="flex space-x-2">
                    <Input
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="أدخل الكود"
                      className="flex-1"
                      data-testid="coupon-input"
                    />
                    <Button
                      onClick={handleApplyCoupon}
                      disabled={validatingCoupon}
                      className="btn-secondary"
                      data-testid="apply-coupon-button"
                    >
                      {validatingCoupon ? 'جاري...' : 'تطبيق'}
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-600">
                  <span>المجموع الجزئي</span>
                  <span data-testid="subtotal">{getSubtotal().toFixed(2)} ر.س</span>
                </div>
                {coupon && (
                  <div className="flex justify-between text-green-600">
                    <span>الخصم</span>
                    <span data-testid="discount">-{getDiscount().toFixed(2)} ر.س</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between text-xl font-bold mb-6">
                <span>الإجمالي</span>
                <span className="text-pink-600" data-testid="total">{getTotal().toFixed(2)} ر.س</span>
              </div>

              <Button
                className="btn-primary w-full text-lg py-6"
                onClick={() => navigate('/checkout')}
                data-testid="checkout-button"
              >
                إتمام الطلب
              </Button>

              <Link to="/category/all">
                <Button variant="ghost" className="w-full mt-3" data-testid="continue-shopping-link">
                  متابعة التسوق
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Cart;