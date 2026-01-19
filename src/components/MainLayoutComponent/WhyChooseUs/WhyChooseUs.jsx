import React from 'react';
import { HiCheckCircle } from "react-icons/hi";

const WhyChooseUs = () => {
  const points = [
    {
      title: "Handpicked Quality",
      desc: "Every product in our store goes through a strict quality control process."
    },
    {
      title: "Sustainable Sourcing",
      desc: "We partner with brands that prioritize eco-friendly manufacturing."
    },
    {
      title: "Ethical Commerce",
      desc: "Transparent pricing with no hidden costs or middle-man markups."
    },
    {
      title: "Community Driven",
      desc: "Over 50,000+ happy customers and a growing community of enthusiasts."
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE: IMAGE WITH DECORATION */}
        <div className="w-full lg:w-1/2 relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-50 rounded-full -z-10 animate-pulse"></div>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=800" 
              alt="Our Team" 
              className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-2xl shadow-xl hidden md:block">
            <p className="text-4xl font-bold">10+</p>
            <p className="text-sm font-medium opacity-90">Years of Excellence</p>
          </div>
        </div>

        {/* RIGHT SIDE: CONTENT */}
        <div className="w-full lg:w-1/2 space-y-8">
          <div className="space-y-4">
            <h2 className="text-blue-600 font-bold tracking-widest uppercase text-sm">Our Values</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Why thousands of shoppers <br /> choose StoreX every day
            </h3>
            <p className="text-gray-500 text-lg leading-relaxed">
              We started with a simple idea: provide premium products without the premium price tag. Today, we are a global leader in curated e-commerce.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {points.map((point, index) => (
              <div key={index} className="flex gap-3">
                <HiCheckCircle className="text-blue-600 text-2xl shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-800">{point.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{point.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <button className="mt-4 border-2 border-slate-900 text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-900 hover:text-white transition-all">
            Learn More About Us
          </button>
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;