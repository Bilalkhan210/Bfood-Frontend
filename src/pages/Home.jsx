import React, { useState } from "react";
import Layout from "../layouts/Layout";
import Hero from "../components/Hero";
import PopularCategory from "../common/PopularCategory";
import PopularDishes from "../common/PopularDishes";

const Home = () => {
  // Selected category ID track karne ke liye state (null matlab sabhi dishes dikhengi)
  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <>
      <Layout>
        <Hero />
        {/* Category click par selectedCategory update hogi */}
        <PopularCategory 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory} 
        />
        {/* Selected category ki ID PopularDishes ko bhejenge */}
        <PopularDishes 
          selectedCategory={selectedCategory} 
        />
      </Layout>
    </>
  );
};

export default Home;