import React, { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { AdminSidebar } from './AdminDashboard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import api from '@/utils/api';
import { toast } from 'sonner';

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState({
    code: '',
    discount_percentage: '',
    min_purchase: '',
    max_uses: '',
    active: true
  });

  useEffect(() => {
    loadCoupons();
  }, []);

  const loadCoupons = async () => {
    try {
      const res = await api.get('/coupons');
      setCoupons(res.data);
    } catch (error) {
      console.error('Error loading coupons:', error);
      toast.error('خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const data = {
        ...form,
        code: form.code.toUpperCase(),
        discount_percentage: parseFloat(form.discount_percentage),
        min_purchase: parseFloat(form.min_purchase) || 0,
        max_uses: parseInt(form.max_uses) || 0
      };

      await api.post('/coupons', data);
      toast.success('تم إضافة الكوبون');
      
      setDialogOpen(false);
      resetForm();
      loadCoupons();
    } catch (error) {
      console.error('Error saving coupon:', error);
      toast.error('حدث خطأ');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الكوبون؟')) return;
    
    try {
      await api.delete(`/coupons/${id}`);
      toast.success('تم حذف الكوبون');
      loadCoupons();
    } catch (error) {
      console.error('Error deleting coupon:', error);
      toast.error('حدث خطأ');
    }
  };

  const resetForm = () => {
    setForm({
      code: '',
      discount_percentage: '',
      min_purchase: '',
      max_uses: '',
      active: true
    });
  };

  const openAddDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar active="coupons" />
      
      <div className="flex-1 p-4 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="coupons-title">
            إدارة الكوبونات
          </h1>
          <Button className="btn-primary w-full md:w-auto" onClick={openAddDialog} data-testid="add-coupon-button">
            <Plus className="w-4 h-4 ml-2" />
            إضافة كوبون
          </Button>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : coupons.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">لا توجد كوبونات بعد</p>
          </div>
        ) : (
          <div className="space-y-4" data-testid="coupons-list">
            {coupons.map(coupon => (
              <div key={coupon.id} className="bg-white rounded-xl p-6 border border-gray-100" data-testid={`coupon-${coupon.id}`}>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-bold text-2xl text-pink-600">{coupon.code}</h3>
                      <span className={`badge ${coupon.active ? 'badge-completed' : 'badge-cancelled'}`}>
                        {coupon.active ? 'فعال' : 'غير فعال'}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm text-gray-600">
                      <div>
                        <span className="font-medium">الخصم:</span> {coupon.discount_percentage}%
                      </div>
                      {coupon.min_purchase > 0 && (
                        <div>
                          <span className="font-medium">حد أدنى:</span> {coupon.min_purchase} ر.س
                        </div>
                      )}
                      {coupon.max_uses > 0 && (
                        <div>
                          <span className="font-medium">الاستخدامات:</span> {coupon.used_count} / {coupon.max_uses}
                        </div>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-red-600 hover:bg-red-50"
                    onClick={() => handleDelete(coupon.id)}
                    data-testid={`delete-${coupon.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Playfair Display, serif' }}>
                إضافة كوبون جديد
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>كود الكوبون *</Label>
                <Input
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  required
                  placeholder="SAVE20"
                  data-testid="code-input"
                />
              </div>
              <div>
                <Label>نسبة الخصم (%) *</Label>
                <Input
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  value={form.discount_percentage}
                  onChange={(e) => setForm({ ...form, discount_percentage: e.target.value })}
                  required
                  data-testid="discount-input"
                />
              </div>
              <div>
                <Label>الحد الأدنى للشراء (ر.س)</Label>
                <Input
                  type="number"
                  step="0.01"
                  value={form.min_purchase}
                  onChange={(e) => setForm({ ...form, min_purchase: e.target.value })}
                  data-testid="min-purchase-input"
                />
              </div>
              <div>
                <Label>الحد الأقصى للاستخدامات (0 = غير محدود)</Label>
                <Input
                  type="number"
                  value={form.max_uses}
                  onChange={(e) => setForm({ ...form, max_uses: e.target.value })}
                  data-testid="max-uses-input"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>الكوبون فعال</Label>
                <Switch
                  checked={form.active}
                  onCheckedChange={(checked) => setForm({ ...form, active: checked })}
                  data-testid="active-switch"
                />
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="btn-primary flex-1" data-testid="save-coupon-button">
                  إضافة
                </Button>
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  إلغاء
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default AdminCoupons;
