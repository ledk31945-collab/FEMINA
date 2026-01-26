import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Plus, Minus } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/context/CartContext';
import api from '@/utils/api';
import { toast } from 'sonner';

const ProductPage = () => {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ customer_name: '', rating: 5, comment: '' });

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      const [productRes, reviewsRes] = await Promise.all([
        api.get(`/products/${productId}`),
        api.get(`/products/${productId}/reviews`)
      ]);
      setProduct(productRes.data);
      setReviews(reviewsRes.data);
    } catch (error) {
      console.error('Error loading product:', error);
      toast.error('حدث خطأ في تحميل المنتج');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      await api.post(`/products/${productId}/reviews`, reviewForm);
      toast.success('تم إضافة التقييم');
      setReviewForm({ customer_name: '', rating: 5, comment: '' });
      loadProduct();
    } catch (error) {
      console.error('Error submitting review:', error);
      toast.error('حدث خطأ');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse">
            <div className="h-96 bg-gray-200 rounded-xl mb-8"></div>
            <div className="h-8 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
          <h2 className="text-2xl font-bold">لم يتم العثور على المنتج</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="sticky top-24">
              <div className="rounded-2xl overflow-hidden bg-gray-50">
                <img
                  src={product.image || 'https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?w=800'}
                  alt={product.name_ar}
                  className="w-full aspect-square object-cover"
                  data-testid="product-image"
                />
              </div>
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="product-name">
              {product.name_ar}
            </h1>
            <p className="text-gray-600 mb-4">{product.name}</p>
            
            {/* Rating */}
            {product.rating > 0 && (
              <div className="flex items-center space-x-2 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${i < product.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
                <span className="font-medium">{product.rating}</span>
                <span className="text-gray-400">({product.reviews_count} تقييم)</span>
              </div>
            )}

            <div className="mb-8">
              <p className="text-5xl font-bold text-pink-600 mb-2" data-testid="product-price">{product.price} ر.س</p>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h3 className="font-bold text-lg mb-3">الوصف</h3>
              <p className="text-gray-600 leading-relaxed" data-testid="product-description">{product.description_ar}</p>
              <p className="text-gray-500 text-sm mt-2">{product.description}</p>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block font-medium mb-3">الكمية</label>
              <div className="flex items-center space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  data-testid="decrease-quantity"
                >
                  <Minus className="w-4 h-4" />
                </Button>
                <span className="text-xl font-bold w-12 text-center" data-testid="quantity-value">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  data-testid="increase-quantity"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <Button
              className="btn-primary w-full md:w-auto text-lg py-6 px-12"
              onClick={handleAddToCart}
              data-testid="add-to-cart-button"
            >
              <ShoppingCart className="w-5 h-5 ml-2" />
              أضف إلى السلة
            </Button>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <div className="border-t border-gray-200 pt-16">
          <h2 className="text-3xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="reviews-title">
            التقييمات
          </h2>

          {/* Add Review Form */}
          <div className="bg-pink-50 rounded-2xl p-8 mb-12">
            <h3 className="font-bold text-xl mb-6">أضف تقييمك</h3>
            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div>
                <label className="block font-medium mb-2">الاسم</label>
                <Input
                  value={reviewForm.customer_name}
                  onChange={(e) => setReviewForm({...reviewForm, customer_name: e.target.value})}
                  required
                  data-testid="review-name-input"
                />
              </div>
              <div>
                <label className="block font-medium mb-2">التقييم</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map(rating => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => setReviewForm({...reviewForm, rating})}
                      data-testid={`rating-${rating}`}
                    >
                      <Star
                        className={`w-8 h-8 cursor-pointer transition-colors ${
                          rating <= reviewForm.rating
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block font-medium mb-2">التعليق</label>
                <Textarea
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm({...reviewForm, comment: e.target.value})}
                  rows={4}
                  required
                  data-testid="review-comment-input"
                />
              </div>
              <Button type="submit" className="btn-primary" data-testid="submit-review-button">
                إرسال التقييم
              </Button>
            </form>
          </div>

          {/* Reviews List */}
          <div className="space-y-6" data-testid="reviews-list">
            {reviews.length === 0 ? (
              <p className="text-gray-600 text-center py-8">لا توجد تقييمات بعد</p>
            ) : (
              reviews.map(review => (
                <div key={review.id} className="bg-white rounded-xl p-6 border border-gray-100" data-testid={`review-${review.id}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-bold">{review.customer_name}</p>
                      <div className="flex mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <span className="text-sm text-gray-400">
                      {new Date(review.created_at).toLocaleDateString('ar-SA')}
                    </span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductPage;