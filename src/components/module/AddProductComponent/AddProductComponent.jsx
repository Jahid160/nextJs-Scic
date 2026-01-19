"use client";

import React, { useState } from 'react';

export default function AddProductComponent() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    oldPrice: '',
    discount: '',
    rating: '',
    image: '',
    description: '', // New Field
    category: '',    // New Field
    stock: '',       // New Field
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const productData = {
      ...formData,
      price: Number(formData.price),
      oldPrice: Number(formData.oldPrice),
      discount: Number(formData.discount),
      rating: Number(formData.rating),
      stock: Number(formData.stock),
    };

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      if (response.ok) {
        alert("Product added successfully!");
        setFormData({ 
          title: '', price: '', oldPrice: '', discount: '', 
          rating: '', image: '', description: '', category: '', stock: '' 
        });
      } else {
        alert("Failed to add product.");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-indigo-600 p-6 text-white text-center">
          <h2 className="text-2xl font-bold">Add Product with Details</h2>
          <p className="text-indigo-100">These details will be shown on the View Details page</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Title */}
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-2">Product Title</label>
            <input type="text" name="title" required value={formData.title} onChange={handleChange} placeholder="e.g. Sony WH-1000XM4" className="w-full p-3 border border-gray-300 rounded-lg outline-none text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>

          {/* Description - FULL WIDTH */}
          <div className="md:col-span-2">
            <label className="block text-sm font-bold text-gray-700 mb-2">Product Description (Required for Details Page)</label>
            <textarea name="description" required rows="4" value={formData.description} onChange={handleChange} placeholder="Write a detailed description about features, warranty, etc." className="w-full p-3 border border-gray-300 rounded-lg outline-none text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>

          {/* Price & Old Price */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Current Price ($)</label>
            <input type="number" name="price" required value={formData.price} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Old Price ($)</label>
            <input type="number" name="oldPrice" required value={formData.oldPrice} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>

          {/* Category & Stock */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Category</label>
            <select name="category" required value={formData.category} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500">
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Gadgets">Gadgets</option>
              <option value="Audio">Audio</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Stock Quantity</label>
            <input type="number" name="stock" required value={formData.stock} onChange={handleChange} placeholder="e.g. 50" className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>

          {/* Rating & Image */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Rating (0-5)</label>
            <input type="number" step="0.1" name="rating" required value={formData.rating} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Image URL</label>
            <input type="text" name="image" required value={formData.image} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg text-gray-900 focus:ring-2 focus:ring-indigo-500" />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button type="submit" disabled={loading} className={`w-full py-4 rounded-lg font-bold text-white shadow-lg transition ${loading ? 'bg-gray-400' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
              {loading ? "Processing..." : "Add Product with Details"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}