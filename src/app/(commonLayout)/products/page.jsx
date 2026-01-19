"use client"
import ProductCard from '@/components/MainLayoutComponent/CardSection/CardSection';
import { useProductCardFetch } from '@/hook/productCardFetch/useProductCardFetch';
import React from 'react';

const product = () => {
  const { products, loading, error } = useProductCardFetch();
  console.log(products);
  return (
    <div>
            <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">Our Products</h2>

        {/* Show Loading Spinner or Text */}
        {loading && (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
          </div>
        )}

        {/* Show Error Message */}
        {error && <p className="text-red-500 text-center">Error: {error}</p>}

        {/* Display Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default product;