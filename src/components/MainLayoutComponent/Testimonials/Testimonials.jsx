"use client";

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';
import { AiFillStar } from "react-icons/ai";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Verified Buyer",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
    review: "The quality of the products exceeded my expectations. Shipping was incredibly fast, and the customer service team was very helpful with my sizing questions.",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Tech Enthusiast",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
    review: "I've ordered multiple gadgets from StoreX. Every single item arrives well-packaged and works perfectly. This is now my go-to store for electronics.",
    rating: 5
  },
  {
    id: 3,
    name: "Emma Wilson",
    role: "Regular Customer",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
    review: "Excellent variety and very competitive prices. I love the minimalist design of the website; it makes shopping so much easier and more enjoyable.",
    rating: 4
  },
  {
    id: 4,
    name: "David Smith",
    role: "Fashion Blogger",
    image: "https://randomuser.me/api/portraits/men/4.jpg",
    review: "Great experience overall! The return policy is very fair, though I haven't had to use it yet because everything fits perfectly. Highly recommended.",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-white">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm mb-3">Testimonials</h2>
        <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Our Customers Say</h3>
      </div>

      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        modules={[Pagination, Autoplay]}
        className="pb-16"
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="bg-gray-50 p-8 rounded-3xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all duration-300 h-full flex flex-col justify-between group">
              <div>
                <FaQuoteLeft className="text-blue-200 text-4xl mb-6 group-hover:text-blue-400 transition-colors" />
                <div className="flex gap-1 mb-4">
                  {[...Array(item.rating)].map((_, i) => (
                    <AiFillStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed italic mb-8">
                  "{item.review}"
                </p>
              </div>

              <div className="flex items-center gap-4 border-t border-gray-200 pt-6">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-100"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{item.name}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">{item.role}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Testimonials;