"use client";

import React from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { useProductCardFetch } from '@/hook/productCardFetch/useProductCardFetch';
import Link from 'next/link';

const Banner = () => {
  const { products, loading, error } = useProductCardFetch();
  if(loading){
    return <p>Loading.....</p>
  }
  const bannerProduct = products.splice(0,3)
  console.log(bannerProduct);
  
  // console.log(products);
  const slides = [
    {
      id: 1,
      title: "Premium Tech Collection",
      subtitle: "Up to 40% Off on Latest Gadgets",
      image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1600",
      btnText: "Shop Now",
    },
    {
      id: 2,
      title: "Minimalist Lifestyle",
      subtitle: "Modern Accessories for Daily Use",
      image: "https://images.unsplash.com/photo-1491933382434-500287f9b54b?auto=format&fit=crop&q=80&w=1600",
      btnText: "View Collection",
    },
  ];

  return (
    <section className="w-full">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-[400px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl"
      >
        {bannerProduct.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div 
              className="relative w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              {/* Overlay for better text readability */}
              <div className="absolute inset-0 bg-slate-900/40 flex items-center px-10 md:px-20">
                <div className="max-w-xl text-white space-y-4">
                  <h2 className="text-3xl md:text-6xl font-bold tracking-tighter animate-in fade-in slide-in-from-left duration-700">
                    {slide.title}
                  </h2>

                  <Link href={`products/${slide._id}`} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-semibold transition-all hover:scale-105 active:scale-95">
                    view Details
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Banner;