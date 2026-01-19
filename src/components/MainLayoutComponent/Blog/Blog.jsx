import React from 'react';
import { HiOutlineArrowRight } from "react-icons/hi";

const smallBlogs = [
  {
    id: 1,
    title: "The Future of Wireless Audio",
    date: "Jan 17, 2026",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=300",
  },
  {
    id: 2,
    title: "Best Minimalist Desk Setups",
    date: "Jan 15, 2026",
    image: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=300",
  },
  {
    id: 3,
    title: "How to Choose the Right Camera",
    date: "Jan 10, 2026",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=300",
  }
];

const Blog = () => {
  return (
    <section className="py-12 border-t border-gray-100">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold text-white">From the Journal</h3>
        <button className="text-sm font-semibold text-blue-600 hover:underline">
          See all
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {smallBlogs.map((post) => (
          <div key={post.id} className="flex items-center gap-4 group cursor-pointer">
            {/* Small Square Image */}
            <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl bg-gray-100">
              <img 
                src={post.image} 
                alt={post.title} 
                className="h-full w-full object-cover transition-transform group-hover:scale-110"
              />
            </div>

            {/* Content */}
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">
                {post.date}
              </span>
              <h4 className="text-sm font-bold  line-clamp-2 group-hover:text-blue-600 transition-colors">
                {post.title}
              </h4>
              {/* <div className="mt-1 flex items-center gap-1 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[11px] font-bold">Read</span>
                <HiOutlineArrowRight className="text-xs" />
              </div> */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Blog;