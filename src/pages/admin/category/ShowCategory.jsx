import React, { useState, useEffect } from 'react';
import AdminLayout from '../../../layouts/AdminLayout';
import { FiEdit } from 'react-icons/fi';
import { RiDeleteBinLine } from 'react-icons/ri';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ShowCategory = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  const fetchCategories = async () => {
    try {
      const API_URL = import.meta.env.VITE_API_URL;
      const response = await axios.get(`${API_URL}/admin/categories`);
      if (response.data && response.data.data) {
        setCategories(response.data.data.categories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
      setErrorMessage('Failed to load categories. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Aap waqai is category ko delete karna chahte hain?')) {
      try {
        const API_URL = import.meta.env.VITE_API_URL;
        await axios.delete(`${API_URL}/admin/categories/${id}`);
        setCategories(categories.filter((category) => category.id !== id));
        setSuccessMessage('Category deleted successfully!');
        setTimeout(() => setSuccessMessage(''), 3000);
      } catch (error) {
        console.error('Error deleting category:', error);
        setErrorMessage('Failed to delete category.');
      }
    }
  };

  return (
    <AdminLayout>
      <div className="p-6 bg-slate-50 min-h-screen">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
          <Link to={'/admin/category/create'}>
            <button className="bg-[#0f172a] hover:bg-slate-800 text-white font-medium px-5 py-2 rounded-md transition duration-200 text-sm">
              Create
            </button>
          </Link>
        </div>

        {errorMessage && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">{errorMessage}</div>
        )}
        {successMessage && (
          <div className="mb-4 p-4 bg-emerald-50 border border-emerald-400 text-emerald-700 rounded-md text-sm">{successMessage}</div>
        )}

        <div className="bg-white rounded-md shadow-sm border border-gray-100 overflow-hidden">
          {loading ? (
            <div className="text-center py-8 text-gray-500 text-sm">Loading categories...</div>
          ) : categories.length === 0 ? (
            <div className="text-center py-8 text-gray-500 text-sm">No categories found.</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-100 text-gray-700 text-sm font-semibold border-b border-gray-200">
                  <th className="py-3.5 px-4 w-2/3">Name</th>
                  <th className="py-3.5 px-4 text-center">Status</th>
                  <th className="py-3.5 px-4 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categories.map((category) => {
                  const STORAGE_URL = import.meta.env.VITE_STORAGE_URL || 'http://127.0.0.1:8000/storage';
                  const imageUrl = category.image ? `${STORAGE_URL}/${category.image}` : 'https://via.placeholder.com/40';

                  return (
                    <tr key={category.id} className="hover:bg-gray-50 transition duration-150">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={imageUrl}
                            alt={category.name}
                            className="w-10 h-10 rounded-lg object-cover border border-gray-200"
                            onError={(e) => { e.target.src = 'https://via.placeholder.com/40'; }}
                          />
                          <span className="font-medium text-gray-800 text-sm">{category.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span className={`font-medium text-xs px-2.5 py-1 rounded-full ${
                          category.status.toLowerCase() === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {category.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex justify-center items-center gap-3">
                          <button 
                            onClick={() => navigate(`/admin/category/${category.id}/edit`)}
                            className="text-gray-700 hover:text-black transition"
                            title="Edit"
                          >
                            <FiEdit className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDelete(category.id)}
                            className="text-red-400 hover:text-red-600 transition"
                            title="Delete"
                          >
                            <RiDeleteBinLine className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default ShowCategory;