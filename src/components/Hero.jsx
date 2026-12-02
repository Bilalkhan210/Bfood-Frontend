import React from 'react'
import { IoCartSharp } from "react-icons/io5";
import { Link } from "react-router-dom";
import { FaStarHalfAlt } from "react-icons/fa";
import banner from "../assets/images/1771424960.jpg";
const Hero = () => {
  return (
    <>
    <div className="bg-linear-to-r from-orange-50 to-red-50 py-12">
          <div className="max-w-360 mx-auto px-5">
            <div className="grid grid-col-1 lg:grid-cols-2 gap-4 items-center">
              <div className="">
                <div>
                  <h3 className="text-orange-700">WELCOME TO BFOOD</h3>
                </div>
                <div className="text-5xl mt-4 font-bold ">
                  <h1 className="leading-[1.2]">
                    Discover Delicious{" "}
                    <span className="text-orange-500">Food</span>{" "}
                    <span className="text-orange-600">Experience </span>
                  </h1>
                </div>
                <p className="mt-4 text-gray-600">
                  Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                  Delectus doloribus officiis architecto at, pariatur minus
                  facere alias dolorum, earum recusandae officia. Amet error
                  recusandae incidunt ratione, hic quos illum molestiae!
                </p>

                <div className="mt-5 flex gap-4 items-center">
                  <button className="bg-orange-500 hover:bg-gray-950 font-bold text-white py-2 px-4 rounded-md transition-all duration-200 flex items-center gap-2">
                    Order Now <IoCartSharp size={20} />
                  </button>
                  <button className="border border-orange-500 hover:bg-gray-950 font-bold  hover:text-white text-orange-500 py-2 px-4 rounded-md transition-all duration-200 flex items-center gap-2">
                    <Link>
                     view menu
                    </Link>
                  </button>
                </div>
                <div className="flex gap-8 mt-4">
                  <div>
                    <p className="text-orange-500 font-bold text-3xl">500+</p>
                    <p className="text-gray-600 text-sm">Dishes</p>
                  </div>
                  <div>
                    <p className="text-orange-500 font-bold text-3xl flex items-center gap-1">4.9 <FaStarHalfAlt size={20} /></p>
                    <p className="text-gray-600 text-sm">Customer Rating</p>
                  </div>
                  <div>
                    <p className="text-orange-500 font-bold text-3xl">24/7</p>
                    <p className="text-gray-600 text-sm">Fast Delivery</p>
                  </div>

                </div>
              </div>
              <div className='relative'>
					<div className='absolute -inset-2 bg-gradient-to-r from-orange-400 to-red-400 rounded-2xl blur-xl opacity-30'></div>
					<img 
						src={banner}
						alt="Delicious Food"
						className='relative max-h-130 rounded-2xl shadow-2xl w-full h-auto object-cover'
					/>
				</div>
			</div>
      </div>
            </div>
      
    </>
  )
}

export default Hero
