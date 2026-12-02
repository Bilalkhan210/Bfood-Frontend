import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../layouts/AdminLayout';

function CreataDishes() {
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]); // Default empty array
  const [message, setMessage] = useState('');

  // 1. Component load hote hi Categories API se fetch karein
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/categories`);
        const data = await response.json();
        
        console.log("API Categories Response:", data);

        if (response.ok) {
          // 👉 Yahan check karein ke categories kahan mojood hain (data.data.categories)
          if (Array.isArray(data)) {
            setCategories(data);
          } else if (data.data && Array.isArray(data.data)) {
            setCategories(data.data);
          } else if (data.data && data.data.categories && Array.isArray(data.data.categories)) {
            setCategories(data.data.categories); // Exact match for your response structure
          } else if (data.categories && Array.isArray(data.categories)) {
            setCategories(data.categories);
          } else {
            setCategories([]);
          }
        }
      } catch (error) {
        console.error('Error fetching categories:', error);
      }
    };

    fetchCategories();
  }, []);

  // 2. Form Submit Function
  const onSubmit = async (data) => {
    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('category_id', data.category_id);
    formData.append('summary', data.summary || '');
    formData.append('price', data.price);
    formData.append('qty', data.qty);
    formData.append('status', data.status);
    formData.append('is_featured', data.is_featured);
    
    if (data.image && data.image[0]) {
      formData.append('image', data.image[0]);
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/products`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setMessage('Dish created successfully!');
        reset();
        setTimeout(() => {
          navigate('/admin/dishes');
        }, 1000);
      } else {
        setMessage(result.message || 'Something went wrong!');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Failed to connect to the server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto p-6 bg-white shadow-md rounded-lg mt-6">
        
        {/* Top Header */}
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-xl font-bold text-gray-800">Create Dish</h2>
          <button 
            type="button" 
            onClick={() => navigate('/admin/dishes')}
            className="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800 transition"
          >
            Back
          </button>
        </div>

        {/* Success / Error Message */}
        {message && (
          <div className="mb-4 p-3 bg-blue-100 text-blue-700 rounded text-sm">
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input 
              type="text" 
              placeholder="Enter Name" 
              {...register('name', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Category (Dynamic API Data) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              {...register('category_id', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select a Category</option>
              {Array.isArray(categories) && categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Summary */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
            <textarea 
              rows="3" 
              placeholder="Summary" 
              {...register('summary')}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            ></textarea>
          </div>

          {/* Price & Qty */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price</label>
              <input 
                type="number" 
                step="0.01"
                placeholder="Price" 
                {...register('price', { required: true })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Qty</label>
              <input 
                type="number" 
                placeholder="qty" 
                {...register('qty', { required: true })}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            <input 
              type="file" 
              {...register('image')}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
            />
          </div>

          {/* Status & Featured */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select 
                {...register('status')}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="active">Active</option>
                <option value="block">Block</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Featured</label>
              <select 
                {...register('is_featured')}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="no">No</option>
                <option value="yes">Yes</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-gray-900 text-white px-6 py-2 rounded text-sm hover:bg-gray-800 transition disabled:bg-gray-400"
            >
              {loading ? 'Creating...' : 'Create'}
            </button>
          </div>

        </form>
      </div>
    </AdminLayout>
  );
}

export default CreataDishes;