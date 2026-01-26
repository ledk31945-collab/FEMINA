import React, { useEffect, useState } from 'react';
import { Star, Trash2 } from 'lucide-react';
import { AdminSidebar } from './AdminDashboard';
import { Button } from '@/components/ui/button';
import api from '@/utils/api';
import { toast } from 'sonner';

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsRes] = await Promise.all([
        api.get('/products')
      ]);
      setProducts(productsRes.data);

      // Load all reviews for all products
      const allReviews = [];
      for (const product of productsRes.data) {
        try {
          const reviewsRes = await api.get(`/products/${product.id}/reviews`);
          const productReviews = reviewsRes.data.map(review => ({
            ...review,
            product_name: product.name_ar,
            product_id: product.id
          }));
          allReviews.push(...productReviews);
        } catch (error) {
          console.error(`Error loading reviews for product ${product.id}:`, error);
        }
      }

      // Sort by date (newest first)
      allReviews.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
      setReviews(allReviews);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (reviewId, productId) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا التقييم؟')) return;
    
    try {
      // Note: We need to add a delete endpoint in the backend
      toast.info('ميزة حذف التقييم ستتوفر قريباً');
      // await api.delete(`/products/${productId}/reviews/${reviewId}`);
      // toast.success('تم حذف التقييم');
      // loadData();
    } catch (error) {
      console.error('Error deleting review:', error);
      toast.error('حدث خطأ');
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ));
  };

  const getAverageRating = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const getRatingDistribution = () => {
    const distribution = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar active="reviews" />
      
      <div className="flex-1 p-4 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="reviews-title">
          إدارة التقييمات
        </h1>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h3 className="text-gray-600 mb-2">إجمالي التقييمات</h3>
            <p className="text-3xl font-bold" data-testid="total-reviews">{reviews.length}</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h3 className="text-gray-600 mb-2">متوسط التقييم</h3>
            <div className="flex items-center gap-2">
              <p className="text-3xl font-bold" data-testid="average-rating">{getAverageRating()}</p>
              <div className="flex">
                {renderStars(Math.round(parseFloat(getAverageRating())))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h3 className="text-gray-600 mb-2">المنتجات المقيّمة</h3>
            <p className="text-3xl font-bold">
              {new Set(reviews.map(r => r.product_id)).size}
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <h3 className="text-gray-600 mb-2">تقييمات 5 نجوم</h3>
            <p className="text-3xl font-bold text-yellow-500">
              {getRatingDistribution()[5]}
            </p>
          </div>
        </div>

        {/* Rating Distribution */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 mb-8">
          <h2 className="text-xl font-bold mb-4">توزيع التقييمات</h2>
          <div className="space-y-3">
            {[5, 4, 3, 2, 1].map(rating => {
              const count = getRatingDistribution()[rating];
              const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
              return (
                <div key={rating} className="flex items-center gap-4">
                  <div className="flex items-center gap-1 w-20">
                    <span className="font-medium">{rating}</span>
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  </div>
                  <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 transition-all duration-300"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-gray-600 w-16 text-right">{count} ({percentage.toFixed(0)}%)</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews List */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
            <p className="text-gray-600 text-lg">لا توجد تقييمات بعد</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="reviews-list">
            {reviews.map(review => (
              <div key={review.id} className="bg-white rounded-xl p-6 border border-gray-100" data-testid={`review-${review.id}`}>
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-bold text-lg">{review.customer_name}</h3>
                        <p className="text-sm text-gray-500 mb-2">{review.product_name}</p>
                        <div className="flex items-center gap-2">
                          <div className="flex">
                            {renderStars(review.rating)}
                          </div>
                          <span className="text-sm font-medium">{review.rating}.0</span>
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">
                        {new Date(review.created_at).toLocaleDateString('ar-SA', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => handleDelete(review.id, review.product_id)}
                    data-testid={`delete-${review.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReviews;
