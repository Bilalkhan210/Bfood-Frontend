import React, { useState } from 'react';
import AdminLayout from '../../../layouts/AdminLayout';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import axios from 'axios';

const CreateCategory = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const { 
    register, 
    handleSubmit, 
    formState: { errors } 
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMessage('');

    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('status', data.status);
      if (data.image && data.image[0]) {
        formData.append('image', data.image[0]);
      }

      const API_URL = import.meta.env.VITE_API_URL;
      
      await axios.post(`${API_URL}/admin/categories`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      navigate('/admin/category'); // Aapka listing route
    } catch (error) {
      console.error('Error creating category:', error);
      setErrorMessage(
        error.response?.data?.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 bg-slate-50 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Create Category</h1>
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="bg-[#0f172a] hover:bg-slate-800 text-white font-medium px-5 py-2 rounded-md transition duration-200 text-sm"
          >
            Back
          </button>
        </div>

        {errorMessage && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
            {errorMessage}
          </div>
        )}

        <div className="bg-white rounded-md shadow-sm border border-gray-100 p-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                placeholder="Enter Name"
                {...register("name", { required: "Category name is required" })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500 text-gray-800 text-sm"
              />
              {errors.name && <span className="text-red-500 text-xs mt-1 block">{errors.name.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image</label>
              <input
                type="file"
                {...register("image", { required: "Category image is required" })}
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gray-100 file:text-gray-700 border border-gray-300 rounded-md cursor-pointer bg-white"
              />
              {errors.image && <span className="text-red-500 text-xs mt-1 block">{errors.image.message}</span>}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                {...register("status")}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-slate-500 text-gray-800 bg-white text-sm"
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="bg-[#0f172a] hover:bg-slate-800 text-white font-medium px-6 py-2.5 rounded-md transition duration-200 text-sm disabled:opacity-50"
              >
                {loading ? 'Creating...' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  );
};

export default CreateCategory;