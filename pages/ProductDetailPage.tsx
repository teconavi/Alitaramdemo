import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../constants';
import Button from '../components/Button';
import { AlertCircle, Check, Phone, Info } from 'lucide-react';
import NotFoundPage from './NotFoundPage';

const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const product = PRODUCTS.find(p => p.id === productId);

  if (!product) {
    return <NotFoundPage />;
  }

  const category = CATEGORIES.find(c => c.id === product.category);

  return (
    <div className="min-h-screen py-12 pt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav className="flex mb-8 text-sm">
          <Link to="/" className="text-gray-500 hover:text-primary-400 transition-colors">Home</Link>
          <span className="mx-3 text-gray-700">/</span>
          <Link to="/products" className="text-gray-500 hover:text-primary-400 transition-colors">Products</Link>
          <span className="mx-3 text-gray-700">/</span>
          <Link to={`/products/${category?.id}`} className="text-gray-500 hover:text-primary-400 transition-colors">{category?.name}</Link>
          <span className="mx-3 text-gray-700">/</span>
          <span className="text-white font-medium">{product.name}</span>
        </nav>

        <div className="glass-panel rounded-3xl overflow-hidden border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* Image Section */}
            <div className="p-8 lg:p-12 bg-white/5 flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative w-full max-w-md aspect-[4/3]">
                 <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-contain drop-shadow-2xl transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Info Section */}
            <div className="p-8 lg:p-12 flex flex-col relative">
              <div className="mb-8">
                <span className="inline-block bg-primary-500/10 border border-primary-500/20 text-primary-400 text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider shadow-[0_0_10px_rgba(14,165,233,0.1)]">
                  {category?.name}
                </span>
                <h1 className="text-4xl font-display font-bold text-white mb-4 leading-tight">{product.name}</h1>
                <p className="text-2xl font-light text-primary-400">{product.priceRange}</p>
                <p className="text-xs text-gray-500 mt-2">* Final price depends on sizing and configuration.</p>
              </div>

              <div className="prose prose-invert prose-sm text-gray-400 mb-10 leading-relaxed">
                <p>{product.longDescription}</p>
              </div>

              {/* Consultation Callout */}
              <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-2xl p-6 mb-10 backdrop-blur-sm">
                <div className="flex items-start">
                  <AlertCircle className="text-yellow-500 flex-shrink-0 mt-1" size={24} />
                  <div className="ml-4">
                    <h3 className="text-lg font-display font-bold text-yellow-500 mb-1">Consultation Required</h3>
                    <p className="text-sm text-yellow-200/80 mb-6">
                      To ensure this product is safe and sized correctly for you, we require a brief consultation with our specialists.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button to="/consultation" variant="primary">
                        Request Consultation
                      </Button>
                      <Button to="/consultation" variant="outline" className="border-yellow-500/30 text-yellow-500 hover:bg-yellow-500/10 hover:border-yellow-500 hover:text-yellow-400">
                        <Phone size={16} className="mr-2" /> Check Availability
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="mb-10">
                <h3 className="text-lg font-display font-bold text-white mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center mr-3 mt-0.5">
                        <Check size={14} className="text-green-400" />
                      </div>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Use Cases */}
              <div className="mb-10">
                 <h3 className="text-lg font-display font-bold text-white mb-4">Ideal For</h3>
                 <div className="flex flex-wrap gap-2">
                   {product.useCases.map((useCase, idx) => (
                     <span key={idx} className="bg-white/5 border border-white/10 text-gray-300 px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-colors cursor-default">
                       {useCase}
                     </span>
                   ))}
                 </div>
              </div>

              {/* Specs */}
              <div>
                <h3 className="text-lg font-display font-bold text-white mb-4">Technical Specs</h3>
                <div className="bg-white/5 border border-white/5 rounded-2xl p-6">
                  <dl className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                    {Object.entries(product.specs).map(([key, value]) => (
                      <div key={key} className="sm:col-span-1 border-b border-white/5 pb-2 last:border-0 sm:last:border-b sm:border-b">
                        <dt className="text-xs font-medium text-gray-500 uppercase tracking-wide">{key}</dt>
                        <dd className="mt-1 text-sm text-white font-mono">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Funding Info */}
              <div className="mt-8 flex items-center text-sm text-gray-500 bg-black/20 p-4 rounded-xl">
                <Info size={16} className="mr-3 text-primary-400 flex-shrink-0" />
                <span>Eligible for provincial funding or insurance coverage.</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;