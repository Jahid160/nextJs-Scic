"use client"
import React from 'react';
import { HiOutlineTruck, HiOutlineShieldCheck, HiOutlineSupport, HiOutlineBadgeCheck } from "react-icons/hi";

const features = [
  {
    id: 1,
    title: "Free Shipping",
    description: "On all orders over $99",
    icon: <HiOutlineTruck className="text-3xl text-blue-600" />,
  },
  {
    id: 2,
    title: "Secure Payment",
    description: "100% protected checkout",
    icon: <HiOutlineShieldCheck className="text-3xl text-blue-600" />,
  },
  {
    id: 3,
    title: "24/7 Support",
    description: "Dedicated help center",
    icon: <HiOutlineSupport className="text-3xl text-blue-600" />,
  },
  {
    id: 4,
    title: "Quality Guarantee",
    description: "Verified premium products",
    icon: <HiOutlineBadgeCheck className="text-3xl text-blue-600" />,
  },
];

const Features = () => {
  return (
    <section className="py-16 bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => (
          <div 
            key={feature.id} 
            className="flex items-center gap-4 p-6 rounded-2xl border border-gray-50 hover:border-blue-100 hover:shadow-sm transition-all bg-white group"
          >
            <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
              {/* The icon color changes on hover */}
              <span className="group-hover:text-white">
                {feature.icon}
              </span>
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
              <p className="text-sm text-gray-500">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;