import React from 'react';
import Layout from '../layouts/Layout';

const About = () => {
  const stats = [
    { label: 'Happy Customers', value: '10K+' },
    { label: 'Delicious Dishes', value: '120+' },
    { label: 'Expert Chefs', value: '15+' },
    { label: '5-Star Ratings', value: '4.9/5' },
  ];

  const features = [
    {
      title: 'Fresh Ingredients',
      description: 'We source only the finest, freshest organic ingredients daily to ensure maximum quality and flavor.',
      icon: '🥗',
    },
    {
      title: 'Master Chefs',
      description: 'Our dishes are prepared by passionate chefs with over a decade of culinary expertise.',
      icon: '👨‍🍳',
    },
    {
      title: 'Fast Delivery',
      description: 'Hot, fresh food delivered straight to your doorstep in 30 minutes or less, guaranteed.',
      icon: '🚀',
    },
  ];

  return (
    <Layout>


    <div className="w-full bg-gray-50/50 px-4 py-8 md:px-8 md:py-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">About Us</h1>
          <p className="text-sm text-gray-500 leading-relaxed">
            Crafting memorable food experiences with passion, top-notch ingredients, and love. Bringing deliciousness straight to your plate.
          </p>
        </div>

        {/* Hero Banner Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-white p-6 md:p-8 rounded-lg border border-gray-100 shadow-sm">
          <div className="space-y-4">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">Our Story</span>
            <h2 className="text-2xl font-bold text-gray-900 leading-snug">
              Serving Happiness One Dish At A Time
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Founded with a simple mission: to make authentic, high-quality gourmet food accessible to everyone. From handcrafted pizzas to heavenly chocolate desserts, we bake and cook every item with utmost care and hygienic standards.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Whether you are dining in or getting delivery at home, our promise is to deliver hot, fresh, and irresistibly tasty food every single time.
            </p>
          </div>

          <div className="relative h-64 md:h-80 rounded-lg overflow-hidden border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"
              alt="Restaurant Atmosphere"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Features / Why Choose Us Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-start gap-3"
            >
              <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded-md text-2xl">
                {item.icon}
              </div>
              <h3 className="text-base font-bold text-gray-900">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="bg-[#0f172a] text-white p-8 rounded-lg shadow-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-1">
              <p className="text-2xl md:text-3xl font-extrabold text-orange-500">{stat.value}</p>
              <p className="text-xs text-gray-300 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
    </Layout>

  );
};

export default About;