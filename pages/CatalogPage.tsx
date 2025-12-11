import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronRight } from 'lucide-react';

const CatalogPage: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  
  const currentCategory = useMemo(() => {
    return category ? CATEGORIES.find(c => c.id === category) : null;
  }, [category]);

  const filteredProducts = useMemo(() => {
    if (!category) return PRODUCTS;
    return PRODUCTS.filter(p => p.category === category);
  }, [category]);

  return (
    <div className="min-h-screen pb-20 pt-10">
      {/* Header */}
      <div className="relative z-10 mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center md:text-left animate-[fadeIn_0.5s_ease-out]">
            <div className="inline-flex items-center space-x-2 text-sm text-primary-400 font-bold uppercase tracking-wider mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={14} />
              <span>Catalog</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              {currentCategory ? currentCategory.name : 'Full Catalog'}
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl leading-relaxed">
              {currentCategory 
                ? currentCategory.description 
                : 'Browse our complete collection of medical-grade mobility and rehabilitation aids. Designed for safety and independence.'}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters - Glass Panel */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="glass-panel p-6 rounded-2xl sticky top-24">
              <div className="flex items-center gap-2 mb-6 text-white font-display font-bold text-lg">
                <Filter size={20} className="text-primary-400" /> Filters
              </div>
              
              <div className="space-y-2">
                <Link 
                  to="/products"
                  className={`block px-4 py-2 rounded-lg text-sm transition-all ${!category ? 'bg-primary-500 text-white font-medium shadow-[0_0_15px_rgba(14,165,233,0.4)]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                  All Products
                </Link>
                {CATEGORIES.map(c => (
                  <Link 
                    key={c.id} 
                    to={`/products/${c.id}`}
                    className={`block px-4 py-2 rounded-lg text-sm transition-all ${category === c.id ? 'bg-primary-500 text-white font-medium shadow-[0_0_15px_rgba(14,165,233,0.4)]' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="h-full animate-[fadeInUp_0.5s_ease-out]">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-12 text-center">
                <p className="text-gray-400 text-lg">No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;