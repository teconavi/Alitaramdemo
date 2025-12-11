import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ArrowUpRight } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="group relative block h-full">
      <div className="glass-panel h-full rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary-500/50 hover:shadow-[0_0_30px_rgba(14,165,233,0.15)] flex flex-col">
        
        {/* Image Container */}
        <div className="relative aspect-[4/3] bg-white/5 overflow-hidden p-6 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0f172a]/50 z-10"></div>
          <img 
            src={product.imageUrl} 
            alt={product.name} 
            className="w-full h-full object-contain relative z-0 transform group-hover:scale-110 transition-transform duration-700"
          />
          
          <div className="absolute top-4 right-4 z-20">
            <div className="w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/10 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
              <ArrowUpRight size={20} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-grow relative z-20">
          <div className="mb-2">
            <span className="text-xs font-bold text-primary-400 uppercase tracking-wider">{product.category}</span>
          </div>
          <h3 className="text-lg font-display font-bold text-white mb-2 leading-snug group-hover:text-primary-400 transition-colors">
            {product.name}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-2 mb-4 flex-grow">
            {product.description}
          </p>
          
          <div className="pt-4 border-t border-white/5 flex items-center justify-between mt-auto">
            <span className="text-white font-mono font-medium">
              {product.priceRange}
            </span>
            <span className="text-xs text-gray-500">Consultation Req.</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;