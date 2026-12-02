import React, { useState, useEffect } from 'react';
import image from "../assets/images/1771591089.jpg";
import axios from '../common/UserAxois';

const PopularCategory = ({ title = "Explore Popular Categories", selectedCategory, setSelectedCategory }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get('/Fcategory');
        const categoryList = response?.data?.category || response?.category || [];
        setCategories(Array.isArray(categoryList) ? categoryList : []);
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="max-w-360 lg:px-8 px-5 py-10">
      <h1 className="text-gray-900 text-2xl font-semibold mb-2">{title}</h1>
      <p className="text-gray-600">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam error possimus beatae illum praesentium saepe!
      </p>

      <div className="overflow-x-auto">
        {loading ? (
          <div className="py-5 text-gray-500">Loading categories...</div>
        ) : (
          <div className="flex gap-6 mt-5 py-5 items-center">
            
            {/* All Categories Option */}
            <div 
              onClick={() => setSelectedCategory(null)}
              className="flex flex-col justify-center items-center space-y-3 cursor-pointer flex-shrink-0 p-2 group"
            >
              <div className={`w-24 aspect-square rounded-full overflow-hidden shadow-sm bg-gray-200 flex items-center justify-center font-bold text-gray-700 transition-all ${
                selectedCategory === null ? 'border-2 border-orange-500' : 'border-2 border-transparent hover:border-orange-300'
              }`}>
                All
              </div>
              <span className={`font-medium text-sm transition-colors ${selectedCategory === null ? 'text-orange-500 font-semibold' : 'group-hover:text-orange-500'}`}>
                All Dishes
              </span>
            </div>

            {/* Dynamic Categories */}
            {categories.map((cat, index) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <div 
                  key={cat.id || index} 
                  onClick={() => setSelectedCategory(cat.id)}
                  className="flex flex-col justify-center items-center space-y-3 cursor-pointer flex-shrink-0 p-2 group"
                >
                  {/* Sirf round image div par orange border apply kiya hai */}
                  <div className={`w-24 aspect-square rounded-full overflow-hidden shadow-sm transition-all ${
                    isSelected ? 'border-2 border-orange-500' : 'border-2 border-transparent hover:border-orange-300'
                  }`}>
                    <img 
                      src={cat.image ? `${import.meta.env.VITE_API_URL?.replace('/api', '')}/storage/${cat.image}` : image} 
                      className="w-full h-full object-cover hover:scale-110 transition-all duration-300" 
                      alt={cat.name || "Category"} 
                      onError={(e) => { e.target.src = image; }}
                    />
                  </div>
                  <span className={`font-medium text-sm transition-colors ${isSelected ? 'text-orange-500 font-semibold' : 'group-hover:text-orange-500'}`}>
                    {cat.name || "Unnamed"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default PopularCategory;