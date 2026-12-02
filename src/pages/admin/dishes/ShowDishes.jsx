import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../../layouts/AdminLayout';
import { FiEdit } from 'react-icons/fi';
import { RiDeleteBinLine } from 'react-icons/ri';

const IMAGE_BASE =
  import.meta.env.VITE_IMAGE_URL || 'http://localhost:8000/uploads/products';

const FALLBACK_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40">
      <rect width="100%" height="100%" fill="#e5e7eb"/>
      <text x="50%" y="55%" font-size="9" text-anchor="middle" fill="#6b7280">No Img</text>
    </svg>`
  );

function ShowDishes() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchDishes = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/admin/products`);
      const data = await response.json();

      if (response.ok) {
        const list = Array.isArray(data)
          ? data
          : data.data?.products ?? data.data ?? data.products ?? [];
        setDishes(Array.isArray(list) ? list : []);
      } else {
        setMessage('Failed to load dishes.');
      }
    } catch (error) {
      console.error('Error fetching dishes:', error);
      setMessage('Something went wrong while fetching data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDishes();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this dish?')) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/admin/products/${id}`,
        { method: 'DELETE' }
      );

      if (response.ok) {
        setDishes((prev) => prev.filter((dish) => dish.id !== id));
      } else {
        alert('Failed to delete the dish.');
      }
    } catch (error) {
      console.error('Error deleting dish:', error);
      alert('Something went wrong while deleting.');
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-7xl mx-auto p-6 bg-white shadow-md rounded-lg mt-6">
        <div className="flex justify-between items-center mb-6 pb-4 border-b">
          <h2 className="text-xl font-bold text-gray-800">Dishes</h2>
          <Link
            to="/admin/dishes/create"
            className="bg-gray-900 text-white px-4 py-2 rounded text-sm hover:bg-gray-800 transition"
          >
            Create
          </Link>
        </div>

        {message && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">
            {message}
          </div>
        )}

        {loading ? (
          <div className="text-center py-6 text-gray-500 text-sm">Loading dishes...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b text-sm text-gray-600 bg-gray-50">
                  <th className="py-3 px-4 font-semibold">Name</th>
                  <th className="py-3 px-4 font-semibold">Category</th>
                  <th className="py-3 px-4 font-semibold">Qty</th>
                  <th className="py-3 px-4 font-semibold">Price</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 text-sm">
                {dishes.length > 0 ? (
                  dishes.map((dish) => (
                    <tr key={dish.id} className="hover:bg-gray-50 transition">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          {dish.image ? (
                            <img
                              src={`${IMAGE_BASE}/${dish.image}`}
                              alt={dish.name}
                              className="w-10 h-10 object-cover rounded border"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = FALLBACK_IMG;
                              }}
                            />
                          ) : (
                            <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500">
                              No Img
                            </div>
                          )}
                          <span className="font-medium text-gray-800">{dish.name}</span>
                        </div>
                      </td>

                      <td className="py-3 px-4 text-gray-600">
                        {dish.category?.name || dish.category_id}
                      </td>

                      <td className="py-3 px-4 text-gray-600">{dish.qty}</td>
                      <td className="py-3 px-4 text-gray-600">${dish.price}</td>

                      <td className="py-3 px-4">
                        <span
                          className={`text-xs font-semibold ${
                            dish.status === 'active' ? 'text-green-600' : 'text-red-500'
                          }`}
                        >
                          {dish.status
                            ? dish.status.charAt(0).toUpperCase() + dish.status.slice(1)
                            : ''}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center justify-end gap-3">
                          <Link
                            to={`/admin/dishes/${dish.id}/edit`}
                            className="text-gray-700 hover:text-black transition"
                            title="Edit"
                          >
                            <FiEdit className="w-4 h-4" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDelete(dish.id)}
                            className="text-red-400 hover:text-red-600 transition"
                            title="Delete"
                          >
                            <RiDeleteBinLine className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-6 text-gray-500">
                      No dishes found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}

export default ShowDishes;