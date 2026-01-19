import React from 'react';
import { HiOutlineMail, HiOutlineCheckCircle } from "react-icons/hi";

const Newsletter = () => {
  return (
    <section className="py-12">
      {/* Container with Blue Background */}
      <div className="bg-blue-600 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden shadow-2xl shadow-blue-200">
        
        {/* Background Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-blue-500 rounded-full opacity-50"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-blue-700 rounded-full opacity-50"></div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
          
          {/* Left Side: Content */}
          <div className="text-white max-w-xl text-center lg:text-left">
            <h2 className="text-3xl md:text-5xl font-black mb-4">
              Get <span className="text-blue-200">20% Off</span> Your First Order!
            </h2>
            <p className="text-blue-100 text-lg md:text-xl">
              Join 10,000+ shoppers and get exclusive access to new arrivals, 
              flash sales, and style tips.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-6">
              <div className="flex items-center gap-2 text-sm text-blue-50 font-medium">
                <HiOutlineCheckCircle className="text-xl" /> No Spam
              </div>
              <div className="flex items-center gap-2 text-sm text-blue-50 font-medium">
                <HiOutlineCheckCircle className="text-xl" /> Unsubscribe anytime
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="w-full lg:w-auto">
            <form className="bg-white/10 backdrop-blur-md p-2 rounded-2xl flex flex-col md:flex-row items-center gap-2 w-full lg:min-w-[450px]">
              <div className="flex items-center gap-3 px-4 py-3 w-full">
                <HiOutlineMail className="text-white text-2xl" />
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="bg-transparent border-none outline-none text-white placeholder:text-blue-100 w-full font-medium"
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full md:w-auto bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-slate-900 hover:text-white transition-all active:scale-95 shadow-lg"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;