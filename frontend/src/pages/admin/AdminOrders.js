import React, { useEffect, useState } from 'react';
import { AdminSidebar } from './AdminDashboard';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import api from '@/utils/api';
import { toast } from 'sonner';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await api.get('/orders');
      setOrders(res.data);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('خطأ في تحميل الطلبات');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      const formData = new FormData();
      formData.append('status', newStatus);
      await api.put(`/orders/${orderId}/status`, formData);
      toast.success('تم تحديث حالة الطلب');
      loadOrders();
    } catch (error) {
      console.error('Error updating order:', error);
      toast.error('حدث خطأ');
    }
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      new: { label: 'جديد', className: 'badge-new' },
      processing: { label: 'قيد التنفيذ', className: 'badge-processing' },
      completed: { label: 'مكتمل', className: 'badge-completed' },
      cancelled: { label: 'ملغي', className: 'badge-cancelled' }
    };
    const s = statusMap[status] || statusMap.new;
    return <span className={`badge ${s.className}`}>{s.label}</span>;
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar active="orders" />
      
      <div className="flex-1 p-4 md:p-8 overflow-x-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="orders-title">
          إدارة الطلبات
        </h1>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">لا توجد طلبات بعد</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="orders-list">
            {orders.map(order => (
              <div key={order.id} className="bg-white rounded-xl p-4 md:p-6 border border-gray-100" data-testid={`order-${order.id}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="font-bold text-lg">{order.customer_name}</h3>
                    <p className="text-sm text-gray-500">{order.phone}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(order.created_at).toLocaleString('ar-SA')}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {getStatusBadge(order.status)}
                    <p className="text-xl font-bold text-pink-600">{order.total.toFixed(2)} MUR</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium mb-2">العنوان:</h4>
                  <p className="text-gray-600 text-sm">{order.address}</p>
                  {order.notes && (
                    <>
                      <h4 className="font-medium mt-2 mb-1">ملاحظات:</h4>
                      <p className="text-gray-600 text-sm">{order.notes}</p>
                    </>
                  )}
                </div>

                <div className="mb-4">
                  <h4 className="font-medium mb-2">المنتجات:</h4>
                  <div className="space-y-1">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span>{item.product_name} x{item.quantity}</span>
                        <span>{(item.price * item.quantity).toFixed(2)} MUR</span>
                      </div>
                    ))}
                  </div>
                  {order.coupon_code && (
                    <div className="flex justify-between text-sm text-green-600 mt-2">
                      <span>كوبون ({order.coupon_code})</span>
                      <span>-{order.discount.toFixed(2)} MUR</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                  <label className="text-sm font-medium">تغيير الحالة:</label>
                  <Select value={order.status} onValueChange={(val) => updateStatus(order.id, val)}>
                    <SelectTrigger className="w-full sm:w-48" data-testid={`status-select-${order.id}`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="new">جديد</SelectItem>
                      <SelectItem value="processing">قيد التنفيذ</SelectItem>
                      <SelectItem value="completed">مكتمل</SelectItem>
                      <SelectItem value="cancelled">ملغي</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;