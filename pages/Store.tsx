
import React from 'react';
import PageTitle from '../components/PageTitle';
import { ShoppingCart } from 'lucide-react';

const products = [
  { id: 1, name: 'Goon4wavy Signature Hoodie', price: '$85.00', image: 'https://i.imgur.com/yP3f8pX.jpeg' },
  { id: 2, name: 'Snow Tiger Spirit Tee', price: '$35.00', image: 'https://i.imgur.com/9r3c3eL.jpeg' },
  { id: 3, name: '"Winter Soul" Album Vinyl', price: '$45.00', image: 'https://i.imgur.com/qL3g7qW.jpeg' },
  { id: 4, name: 'Benny Signature Snapback', price: '$30.00', image: 'https://i.imgur.com/0o3e8rR.jpeg' },
  { id: 5, name: 'Crystal Flow Beanie', price: '$25.00', image: 'https://i.imgur.com/yG6f3hM.jpeg' },
  { id: 6, name: 'LIRR Luxury Scarf', price: '$120.00', image: 'https://i.imgur.com/aH4g2kL.jpeg' },
];

const ProductCard: React.FC<{ product: typeof products[0] }> = ({ product }) => (
  <div className="bg-brand-card rounded-lg shadow-lg overflow-hidden group border border-transparent hover:border-brand-cyan transition-all duration-300">
    <div className="overflow-hidden">
      <img src={product.image} alt={product.name} className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500" />
    </div>
    <div className="p-4">
      <h3 className="text-lg font-bold text-white">{product.name}</h3>
      <p className="text-brand-cyan text-xl font-semibold mt-1">{product.price}</p>
      <button className="mt-4 w-full bg-brand-blue hover:bg-brand-cyan text-white font-bold py-2 px-4 rounded-full flex items-center justify-center transition-colors duration-300">
        <ShoppingCart size={18} className="mr-2" />
        Add to Cart
      </button>
    </div>
  </div>
);

const Store: React.FC = () => {
  return (
    <div>
      <PageTitle title="The Vault" subtitle="Official Benny Merchandise" />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Store;
