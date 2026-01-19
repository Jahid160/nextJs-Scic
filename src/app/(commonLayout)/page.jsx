"use client";
import Banner from "@/components/MainLayoutComponent/Banner/banner";
import Blog from "@/components/MainLayoutComponent/Blog/Blog";

import ProductCard from "@/components/MainLayoutComponent/CardSection/CardSection";
import Features from "@/components/MainLayoutComponent/Feature/Feature";
import Newsletter from "@/components/MainLayoutComponent/NewsLetter/NewsLetter";
import Testimonials from "@/components/MainLayoutComponent/Testimonials/Testimonials";
import WhyChooseUs from "@/components/MainLayoutComponent/WhyChooseUs/WhyChooseUs";
import { useProductCardFetch } from "@/hook/productCardFetch/useProductCardFetch";
import React from "react";

const LandingPage = () => {

const { products, loading, error } = useProductCardFetch();
console.log(products);

  return (
    <div className="gap-4">
      <Banner />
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
            {products.splice(0,4).map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        )}
      </section>
      <div>
        <Features />
      </div>
      <div className="border-y-2">
        <WhyChooseUs />
      </div>
      <div>
        <Testimonials />
      </div>
      <div className=" border-y-2">
        <Newsletter />
      </div>
      <div>
        <Blog />
      </div>
    </div>
  );
};

export default LandingPage;
