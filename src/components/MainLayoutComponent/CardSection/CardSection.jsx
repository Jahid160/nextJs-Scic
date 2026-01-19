"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link'; // Import Link for navigation
import { HiOutlineShoppingBag, HiOutlineHeart, HiOutlineEye } from "react-icons/hi";
import { AiFillStar } from "react-icons/ai";

const ProductCard = ({ product }) => {
  // Destructuring updated product data including _id from MongoDB
  const { _id, title, price, oldPrice, image, rating, discount, category } = product;

  return (
    <div className="group relative bg-white border border-gray-100 rounded-2xl p-3 transition-all duration-300 hover:shadow-xl hover:border-blue-100">
      
      {/* 1. PRODUCT IMAGE & BADGE */}
      <div className="relative h-64 w-full overflow-hidden rounded-xl bg-gray-50">
        {discount && (
          <span className="absolute top-2 left-2 z-10 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md">
            -{discount}%
          </span>
        )}
        
        {/* Wishlist Button */}
        <button className="absolute top-2 right-2 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm">
          <HiOutlineHeart className="text-xl" />
        </button>

        {/* QUICK VIEW / DETAILS OVERLAY */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
          <Link 
            href={`/products/${_id}`} 
            className="flex items-center gap-2 bg-white text-slate-900 px-4 py-2 rounded-full font-semibold text-sm shadow-lg hover:bg-blue-600 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0"
          >
            <HiOutlineEye className="text-lg" />
            View Details
          </Link>
        </div>

        <Image
          src={image}
          alt={title}
          width={500} 
          height={500}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* 2. PRODUCT DETAILS */}
      <div className="mt-4 px-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-[10px] uppercase tracking-wider text-blue-600 font-bold">{category || "General"}</span>
          <div className="flex items-center gap-1">
            <AiFillStar className="text-yellow-400 text-sm" />
            <span className="text-xs text-gray-500 font-medium">{rating}</span>
          </div>
        </div>
        
        <Link href={`/products/${_id}`}>
          <h3 className="text-sm font-semibold text-gray-800 line-clamp-1 hover:text-blue-600 transition-colors cursor-pointer">
            {title}
          </h3>
        </Link>

        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-slate-900">${price}</span>
            {oldPrice && (
              <span className="text-xs text-gray-400 line-through">${oldPrice}</span>
            )}
          </div>

          {/* 3. ADD TO CART BUTTON */}
          {/* <button 
            className="p-2.5 bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition-all active:scale-90 shadow-md"
            aria-label="Add to cart"
          >
            <HiOutlineShoppingBag className="text-lg" />
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;