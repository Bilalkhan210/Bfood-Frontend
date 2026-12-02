import React from 'react'
import Layout from '../layouts/Layout'
import PopularCategory from '../common/PopularCategory'
import PopularDishes from '../common/PopularDishes'

const Menu = () => {
  return (
   <Layout>
    <PopularCategory title="Category"/>
    <PopularDishes title="Dishes"/>
   </Layout>
  )
}

export default Menu
