import React, { useState, useEffect } from 'react';
import image from '../assets/images/1771591089.jpg';
import axios from '../common/UserAxois';
import { useCart } from '../context/Cart';
import { useAuth } from '../context/Auth';
import { useNavigate } from 'react-router-dom';
import { productImageUrl } from './productImageUrl';

const PopularDishes = ({ title = 'Popular Dishes', selectedCategory }) => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [addingDishId, setAddingDishId] = useState(null);
  const { addToCart, error: cartError } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDishes = async () => {
      try {
        setLoading(true);
        setError('');

        // Agar category select hai toh category ke products laayein, warna featured products laayein
        const endpoint = selectedCategory 
          ? `/products-by-category/${selectedCategory}` 
          : '/Fproduct';

        const res = await axios.get(endpoint);
        const payload = res?.data ?? res;

        const list =
          payload?.products ??
          payload?.category ??
          payload?.data?.products ??
          payload?.data?.category ??
          payload?.data ??
          (Array.isArray(payload) ? payload : []);

        setDishes(Array.isArray(list) ? list : []);
      } catch (err) {
        const status = err?.response?.status;
        setError(
          status
            ? `Request failed (status ${status}): ${err?.response?.data?.message || err.message}`
            : `Network/CORS error: ${err.message}`
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDishes();
  }, [selectedCategory]); // Jab bhi category change hogi, yeh dobara fetch karega

  const getImageUrl = (imgPath) => {
    return productImageUrl(imgPath, image);
  };

  const handleAddToCart = async (dishId) => {
    if (!user) {
      navigate('/login');
      return;
    }

    setAddingDishId(dishId);
    await addToCart(dishId);
    setAddingDishId(null);
  };

  return (
    <div className="max-w-360 lg:px-8 px-5 py-10">
      <h1 className="text-gray-900 text-2xl font-semibold mb-2">
        {selectedCategory ? 'Category Dishes' : title}
      </h1>
      <p className="text-gray-600 mb-6">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam error possimus beatae illum praesentium saepe!
      </p>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">
          {error}
        </div>
      )}
      {cartError && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">
          {cartError}
        </div>
      )}

      {loading ? (
        <div className="py-10 text-center text-gray-500 font-medium">
          Loading dishes...
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.length > 0 ? (
            dishes.map((dish, index) => (
              <div
                key={dish.id || index}
                className="w-full bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden flex flex-col justify-between p-3"
              >
                <div>
                  <div className="w-full h-48 overflow-hidden rounded-lg mb-3 bg-gray-100">
                    <img
                      src={getImageUrl(dish.image)}
                      alt={dish.name || 'Dish'}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = image;
                      }}
                    />
                  </div>

                  <h2 className="text-gray-900 font-bold text-lg leading-snug truncate">
                    {dish.name || 'Unnamed Dish'}
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5 line-clamp-1">
                    {dish.summary || 'Excellent in taste'}
                  </p>

                  <div className="flex items-center justify-between mt-3 mb-4">
                    <span className="text-orange-500 font-bold text-lg">
                      ${dish.price || '0'}
                    </span>
                    <span className="text-gray-500 text-xs bg-gray-100 px-2 py-1 rounded font-semibold">
                      Qty: {dish.qty || 0}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddToCart(dish.id)}
                  disabled={addingDishId === dish.id || Number(dish.qty) < 1}
                  className="w-full border border-orange-200 text-orange-500 hover:bg-orange-500 hover:text-white font-medium py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addingDishId === dish.id ? 'Adding...' : Number(dish.qty) < 1 ? 'Out of stock' : 'Add To Cart'}
                </button>
              </div>
            ))
          ) : (
            !error && (
              <div className="col-span-full py-10 text-center text-gray-500 font-medium">
                No dishes found in this category.
              </div>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default PopularDishes;