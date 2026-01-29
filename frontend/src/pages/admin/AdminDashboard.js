import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Tag, LogOut, Grid3x3, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const AdminSidebar = ({ active }) => {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/admin/login');
    }
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  const menuItems = [
    { id: 'dashboard', label: 'لوحة التحكم', icon: LayoutDashboard, path: '/admin' },
    { id: 'products', label: 'المنتجات', icon: Package, path: '/admin/products' },
    { id: 'orders', label: 'الطلبات', icon: ShoppingCart, path: '/admin/orders' },
    { id: 'categories', label: 'الفئات', icon: Grid3x3, path: '/admin/categories' },
    { id: 'coupons', label: 'الكوبونات', icon: Tag, path: '/admin/coupons' },
    { id: 'reviews', label: 'التقييمات', icon: Star, path: '/admin/reviews' },
  ];

  return (
    <div className="w-64 bg-white border-l border-gray-200 min-h-screen p-6">
      <div className="mb-8">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 flex items-center justify-center text-white font-bold">
            FG
          </div>
          <span className="text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
            Femina Glow
          </span>
        </Link>
        {user && (
          <p className="text-sm text-gray-500 mt-2">مرحبًا، {user.username}</p>
        )}
      </div>

      <nav className="space-y-2">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <Link
              key={item.id}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-pink-100 text-pink-600 font-medium'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
              data-testid={`menu-${item.id}`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:bg-red-50"
          onClick={handleLogout}
          data-testid="logout-button"
        >
          <LogOut className="w-5 h-5 ml-2" />
          تسجيل الخروج
        </Button>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [stats, setStats] = React.useState({
    products: 0,
    orders: 0,
    categories: 0,
    revenue: 0
  });

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar active="dashboard" />
      
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="dashboard-title">
          لوحة التحكم
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600">المنتجات</h3>
              <Package className="w-8 h-8 text-pink-600" />
            </div>
            <p className="text-3xl font-bold" data-testid="products-count">{stats.products}</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600">الطلبات</h3>
              <ShoppingCart className="w-8 h-8 text-pink-600" />
            </div>
            <p className="text-3xl font-bold" data-testid="orders-count">{stats.orders}</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600">الفئات</h3>
              <Grid3x3 className="w-8 h-8 text-pink-600" />
            </div>
            <p className="text-3xl font-bold" data-testid="categories-count">{stats.categories}</p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-gray-600">الإيرادات</h3>
              <Tag className="w-8 h-8 text-pink-600" />
            </div>
            <p className="text-3xl font-bold" data-testid="revenue-amount">{stats.revenue} MUR</p>
          </div>
        </div>

        <div className="bg-white rounded-xl p-8 border border-gray-100">
          <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'Playfair Display, serif' }}>
            البداية السريعة
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Link to="/admin/products">
              <Button className="btn-primary w-full" data-testid="add-product-link">
                إضافة منتج جديد
              </Button>
            </Link>
            <Link to="/admin/orders">
              <Button className="btn-secondary w-full" data-testid="view-orders-link">
                عرض الطلبات
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
export { AdminSidebar };