import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import api from '@/utils/api';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [categoriesRes, productsRes] = await Promise.all([
        api.get('/categories'),
        api.get('/products')
      ]);
      setCategories(categoriesRes.data);
      setFeaturedProducts(productsRes.data.slice(0, 4));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="w-5 h-5 text-pink-600" />
                <span className="text-sm text-pink-600 font-medium uppercase tracking-wider">العناية المثالية</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-none" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="hero-title">
                جمالك يبدأ من هنا
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
                اكتشفي مجموعة متميزة من منتجات العناية والجمال المصممة خصيصًا لإبراز طبيعتك
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/category/all">
                  <Button className="btn-primary group" data-testid="shop-now-button">
                    تسوقي الآن
                    <ArrowRight className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/about">
                  <Button className="btn-secondary" data-testid="learn-more-button">
                    اعرفي المزيد
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1755034074327-9dcbdaf36981?crop=entropy&cs=srgb&fm=jpg&q=85"
                  alt="Hero"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  <span className="text-2xl font-bold">4.9</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">من عملائنا</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="categories-title">
              تصفحي بحسب الفئة
            </h2>
            <p className="text-gray-600 text-lg">اختاري ما يناسب احتياجاتك</p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-80 bg-gray-100 rounded-2xl animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="categories-grid">
              {categories.map((category, index) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to={`/category/${category.id}`}>
                    <div className="category-card aspect-[4/5] group" data-testid={`category-card-${category.id}`}>
                      <img
                        src={category.image || 'https://images.unsplash.com/photo-1755034074327-9dcbdaf36981?w=400'}
                        alt={category.name_ar}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 flex items-end p-6 z-10">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Playfair Display, serif' }}>
                            {category.name_ar}
                          </h3>
                          <p className="text-white/80 text-sm">{category.name}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="py-24 bg-gradient-to-b from-white to-pink-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="featured-title">
                منتجات مميزة
              </h2>
              <p className="text-gray-600 text-lg">أفضل ما لدينا</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" data-testid="featured-products">
              {featuredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Link to={`/product/${product.id}`}>
                    <div className="bg-white rounded-xl overflow-hidden card-hover border border-gray-100" data-testid={`product-card-${product.id}`}>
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

            <div className="text-center mt-12">
              <Link to="/category/all">
                <Button className="btn-primary" data-testid="view-all-button">
                  عرض جميع المنتجات
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default Home;