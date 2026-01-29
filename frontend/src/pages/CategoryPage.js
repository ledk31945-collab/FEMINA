import React, { useEffect, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, SlidersHorizontal } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import api from '@/utils/api';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadProducts();
  }, [categoryId, searchParams]);

  const loadProducts = async () => {
    try {
      const searchTerm = searchParams.get('search');
      let query = {};
      
      if (categoryId !== 'all') {
        query.category_id = categoryId;
        const catRes = await api.get(`/categories`);
        const cat = catRes.data.find(c => c.id === categoryId);
        setCategory(cat);
      }
      
      if (searchTerm) {
        query.search = searchTerm;
      }

      const res = await api.get('/products', { params: query });
      setProducts(res.data);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.price >= priceRange[0] && p.price <= priceRange[1]
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Header */}
      <div className="hero-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="page-title">
            {category ? category.name_ar : 'جميع المنتجات'}
          </h1>
          {category && (
            <p className="text-gray-600 mt-2">{category.name}</p>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <p className="text-gray-600" data-testid="products-count">
            {filteredProducts.length} منتج
          </p>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden"
            data-testid="toggle-filters"
          >
            <SlidersHorizontal className="w-4 h-4 ml-2" />
            التصفية
          </Button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`md:w-64 ${showFilters ? 'block' : 'hidden md:block'}`}>
            <div className="bg-white rounded-xl p-6 border border-gray-100 sticky top-24">
              <h3 className="font-bold text-lg mb-6">تصفية بحسب</h3>
              
              {/* Price Range */}
              <div className="mb-6">
                <Label className="mb-4 block font-medium">السعر</Label>
                <Slider
                  min={0}
                  max={1000}
                  step={10}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="mb-4"
                  data-testid="price-slider"
                />
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{priceRange[0]} MUR</span>
                  <span>{priceRange[1]} MUR</span>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-96 bg-gray-100 rounded-xl animate-pulse"></div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">لا توجد منتجات</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="products-grid">
                {filteredProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Link to={`/product/${product.id}`}>
                      <div className="bg-white rounded-xl overflow-hidden card-hover border border-gray-100" data-testid={`product-${product.id}`}>
                        <div className="product-image-wrapper aspect-square">
                          <img
                            src={product.image || 'https://images.unsplash.com/photo-1747858989102-cca0f4dc4a11?w=400'}
                            alt={product.name_ar}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <h3 className="font-bold text-gray-900 mb-1">{product.name_ar}</h3>
                          <p className="text-sm text-gray-500 mb-2">{product.name}</p>
                          {product.rating > 0 && (
                            <div className="flex items-center space-x-1 mb-2">
                              <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                              <span className="text-sm font-medium">{product.rating}</span>
                              <span className="text-xs text-gray-400">({product.reviews_count})</span>
                            </div>
                          )}
                          <p className="text-xl font-bold text-pink-600">{product.price} MUR</p>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;