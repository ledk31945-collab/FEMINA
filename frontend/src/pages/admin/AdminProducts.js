import React, { useEffect, useState, useCallback } from 'react';
import { Plus, Edit, Trash2, Upload, X } from 'lucide-react';
import { AdminSidebar } from './AdminDashboard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import api from '@/utils/api';
import { toast } from 'sonner';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState({
    name: '',
    name_ar: '',
    description: '',
    description_ar: '',
    price: '',
    category_id: '',
    stock: '',
    image: ''
  });
  const [dragOver, setDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        api.get('/products'),
        api.get('/categories')
      ]);
      setProducts(productsRes.data);
      setCategories(categoriesRes.data);
    } catch (error) {
      console.error('Error loading data:', error);
      toast.error('خطأ في تحميل البيانات');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file || !file.type.startsWith('image/')) {
      toast.error('يرجى اختيار صورة');
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setForm({ ...form, image: res.data.url });
      toast.success('تم رفع الصورة');
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('خطأ في رفع الصورة');
    } finally {
      setUploading(false);
    }
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  }, [form]);

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const data = {
        ...form,
        price: parseFloat(form.price),
        stock: parseInt(form.stock) || 0
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, data);
        toast.success('تم تحديث المنتج');
      } else {
        await api.post('/products', data);
        toast.success('تم إضافة المنتج');
      }
      
      setDialogOpen(false);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('حدث خطأ');
    }
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setForm({
      name: product.name,
      name_ar: product.name_ar,
      description: product.description,
      description_ar: product.description_ar,
      price: product.price.toString(),
      category_id: product.category_id,
      stock: product.stock.toString(),
      image: product.image || ''
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا المنتج؟')) return;
    
    try {
      await api.delete(`/products/${id}`);
      toast.success('تم حذف المنتج');
      loadData();
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('حدث خطأ');
    }
  };

  const resetForm = () => {
    setForm({
      name: '',
      name_ar: '',
      description: '',
      description_ar: '',
      price: '',
      category_id: '',
      stock: '',
      image: ''
    });
    setEditingProduct(null);
  };

  const openAddDialog = () => {
    resetForm();
    setDialogOpen(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar active="products" />
      
      <div className="flex-1 p-4 md:p-8 overflow-x-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="products-title">
            إدارة المنتجات
          </h1>
          <Button className="btn-primary w-full md:w-auto" onClick={openAddDialog} data-testid="add-product-button">
            <Plus className="w-4 h-4 ml-2" />
            إضافة منتج
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 bg-gray-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-600 text-lg">لا توجد منتجات بعد</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="products-grid">
            {products.map(product => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden border border-gray-100" data-testid={`product-${product.id}`}>
                <div className="aspect-square bg-gray-100">
                  {product.image && (
                    <img
                      src={product.image}
                      alt={product.name_ar}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1 truncate">{product.name_ar}</h3>
                  <p className="text-sm text-gray-500 mb-2 truncate">{product.name}</p>
                  <p className="text-lg font-bold text-pink-600 mb-3">{product.price} ر.س</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => handleEdit(product)}
                      data-testid={`edit-${product.id}`}
                    >
                      <Edit className="w-4 h-4 ml-1" />
                      تعديل
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:bg-red-50"
                      onClick={() => handleDelete(product.id)}
                      data-testid={`delete-${product.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add/Edit Dialog */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle style={{ fontFamily: 'Playfair Display, serif' }}>
                {editingProduct ? 'تعديل المنتج' : 'إضافة منتج جديد'}
              </DialogTitle>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Image Upload with Drag & Drop */}
              <div>
                <Label>صورة المنتج</Label>
                <div
                  className={`drop-zone ${dragOver ? 'drag-over' : ''} ${form.image ? 'border-solid' : ''}`}
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  data-testid="drop-zone"
                >
                  {form.image ? (
                    <div className="relative">
                      <img src={form.image} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon"
                        className="absolute top-2 right-2"
                        onClick={() => setForm({ ...form, image: '' })}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-pink-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">
                        {uploading ? 'جاري الرفع...' : 'اسحب الصورة هنا أو انقر للاختيار'}
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        id="file-input"
                        onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0])}
                        data-testid="file-input"
                      />
                      <label htmlFor="file-input">
                        <Button type="button" variant="outline" size="sm" asChild>
                          <span>اختر صورة</span>
                        </Button>
                      </label>
                    </>
                  )}
                </div>
              </div>

              {/* Grid layout for responsive form */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>الاسم بالعربي *</Label>
                  <Input
                    value={form.name_ar}
                    onChange={(e) => setForm({ ...form, name_ar: e.target.value })}
                    required
                    data-testid="name-ar-input"
                  />
                </div>
                <div>
                  <Label>الاسم بالإنجليزي *</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    data-testid="name-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>الوصف بالعربي *</Label>
                  <Textarea
                    value={form.description_ar}
                    onChange={(e) => setForm({ ...form, description_ar: e.target.value })}
                    required
                    rows={3}
                    data-testid="description-ar-input"
                  />
                </div>
                <div>
                  <Label>الوصف بالإنجليزي *</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    required
                    rows={3}
                    data-testid="description-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label>السعر (ر.س) *</Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    required
                    data-testid="price-input"
                  />
                </div>
                <div>
                  <Label>الكمية</Label>
                  <Input
                    type="number"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    data-testid="stock-input"
                  />
                </div>
                <div>
                  <Label>الفئة *</Label>
                  <Select value={form.category_id} onValueChange={(val) => setForm({ ...form, category_id: val })} required>
                    <SelectTrigger data-testid="category-select">
                      <SelectValue placeholder="اختر الفئة" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(cat => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.name_ar}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="btn-primary flex-1" data-testid="save-product-button">
                  {editingProduct ? 'تحديث' : 'إضافة'}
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

export default AdminProducts;
