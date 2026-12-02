import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../common/UserAxois';
import image from '../assets/images/1771591089.jpg';

const CategoryDishes = () => {
  const { id } = useParams(); // URL se category id mil jayegi
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategoryDishes = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/products-by-category/${id}`);
        const payload = res?.data ?? res;
        const list = payload?.products ?? payload?.data?.products ?? [];
        setDishes(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Error fetching category dishes:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCategoryDishes();
    }
  }, [id]);

  return (
    <div className="max-w-360 lg:px-8 px-5 py-10">
      <h1 className="text-gray-900 text-2xl font-semibold mb-6">Category Dishes</h1>
      
      {loading ? (
        <div className="py-10 text-center text-gray-500 font-medium">Loading dishes...</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.length > 0 ? (
            dishes.map((dish) => (
              <div key={dish.id} className="bg-white rounded-xl shadow-md border border-gray-100 p-3 flex flex-col justify-between">
                <div>
                  <img 
                    src={dish.image ? `http://localhost:8000/storage/${dish.image}` : image} 
                    alt={dish.name} 
                    className="w-full h-48 object-cover rounded-lg mb-3"
                  />
                  <h2 className="font-bold text-lg">{dish.name}</h2>
                  <p className="text-orange-500 font-bold text-lg mt-2">${dish.price}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-10 text-center text-gray-500 font-medium">
              No dishes found in this category.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CategoryDishes;