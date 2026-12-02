import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import AdminLayout from '../../../layouts/AdminLayout';

function UpdateDishes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, setValue } = useForm();
  
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [categories, setCategories] = useState([]);
  const [message, setMessage] = useState('');
  const [currentImage, setCurrentImage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, dishRes] = await Promise.all([
          fetch(`${import.meta.env.VITE_API_URL}/admin/categories`),
          fetch(`${import.meta.env.VITE_API_URL}/admin/products/${id}`)
        ]);

        const catData = await catRes.json();
        const dishData = await dishRes.json();

        if (catRes.ok) {
          if (Array.isArray(catData)) {
            setCategories(catData);
          } else if (catData.data && Array.isArray(catData.data)) {
            setCategories(catData.data);
          } else if (catData.data && catData.data.categories && Array.isArray(catData.data.categories)) {
            setCategories(catData.data.categories);
          } else if (catData.categories && Array.isArray(catData.categories)) {
            setCategories(catData.categories);
          }
        }

        const product = dishData.data?.product || dishData.data || dishData;

        if (product) {
          setValue('name', product.name || '');
          setValue('category_id', product.category_id ? String(product.category_id) : '');
          setValue('summary', product.summary || '');
          setValue('price', product.price || '');
          setValue('qty', product.qty || '');
          setValue('status', product.status || 'active');
          setValue('is_featured', product.is_featured || 'no');
          
          if (product.image) {
            setCurrentImage(product.image);
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
        setMessage('Failed to load dish details.');
      } finally {
        setFetching(false);
      }
    };

    fetchData();
  }, [id, setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    setMessage('');

    const formData = new FormData();
    formData.append('_method', 'PUT');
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
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/products/${id}`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();

      if (response.ok) {
        setMessage('Dish updated successfully!');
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

  if (fetching) {
    return (
      <AdminLayout>
        <div className="text-center py-10 text-gray-500">Loading dish data...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-6xl mx-auto p-6 bg-white shadow-md rounded-lg mt-6">
        
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-xl font-bold text-gray-800">Update Dish</h2>
          <button 
            type="button" 
            onClick={() => navigate('/admin/dishes')}
            className="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800 transition"
          >
            Back
          </button>
        </div>

        {message && (
          <div className="mb-4 p-3 bg-blue-100 text-blue-700 rounded text-sm">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input 
              type="text" 
              placeholder="Enter Name" 
              {...register('name', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select 
              {...register('category_id', { required: true })}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="">Select a Category</option>
              {Array.isArray(categories) && categories.map((category) => (
                <option key={category.id} value={String(category.id)}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Summary</label>
            <textarea 
              rows="3" 
              placeholder="Summary" 
              {...register('summary')}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            ></textarea>
          </div>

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

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
            {currentImage && (
              <div className="mb-2 flex items-center space-x-3">
                <img 
                  src={`http://localhost:8000/uploads/products/${currentImage}`} 
                  alt="Current" 
                  className="w-12 h-12 object-cover rounded border"
                />
                <span className="text-xs text-gray-500">Current Image</span>
              </div>
            )}
            <input 
              type="file" 
              {...register('image')}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-500 file:mr-4 file:py-1 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200"
            />
          </div>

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

          <div className="pt-2">
            <button 
              type="submit" 
              disabled={loading}
              className="bg-gray-900 text-white px-6 py-2 rounded text-sm hover:bg-gray-800 transition disabled:bg-gray-400"
            >
              {loading ? 'Updating...' : 'Update'}
            </button>
          </div>

        </form>
      </div>
    </AdminLayout>
  );
}

export default UpdateDishes;