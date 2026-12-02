import React from 'react'
import { Link } from "react-router-dom";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { IoLocationSharp } from "react-icons/io5";
const Footer = () => {
  return (
    <>
     <footer className="lg:px-8 px-5 bg-slate-900">
        <div className="">
          <div className="max-w-360 mx-auto grid lg:grid-cols-4 grid-cols-1 py-5">
            {/* {logo} */}
            <div className="text-white ">
              <Link to="/" className="text-3xl font-semibold">
                <span className="text-orange-500">B</span>
                FOOD
              </Link>
              <p className='space-y-2'>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Nesciunt voluptas atque accusantium.
              </p>
            </div>

            {/* category  */}
            <div>
              <h3 className="text-white text-2xl font-semibold mb-3">Category</h3>
              <ul className="space-y-2 text-white">
                <li>
                  <Link className="hover:text-orange-500">Home</Link>
                </li>
                <li>
                  <Link className="hover:text-orange-500">Menu</Link>
                </li>
                <li>
                  <Link className="hover:text-orange-500">About us</Link>
                </li>
                <li>
                  <Link className="hover:text-orange-500">Contact us</Link>
                </li>
              </ul>
            </div>

            {/* import Link  */}
            <div>
              <h3 className="text-white text-2xl font-semibold mb-3">Category</h3>
              <ul className="space-y-2 text-white">
                <li>
                  <Link className="hover:text-orange-500">Login</Link>
                </li>
                <li>
                  <Link className="hover:text-orange-500">Register</Link>
                </li>
                <li>
                  <Link className="hover:text-orange-500">Account</Link>
                </li>
                
              </ul>
            </div>

            {/* contact us  */}
            <div>
                <h3 className="text-white text-2xl font-semibold mb-3">Reach To Us</h3>
              <ul className="space-y-2 text-white">
                <li className="flex gap-2 items-center">
                  <FaPhoneSquareAlt className="text-orange-500"/>
                  <Link className="hover:text-orange-500">+92 3164881288</Link>
                </li>
                <li className="flex gap-2 items-center">
                  <MdEmail 
 className="text-orange-500"/>
                  <Link className="hover:text-orange-500">bilalkhan2107007@gmail.com</Link>
                </li>
                <li className="flex gap-2 items-center">
                  <IoLocationSharp className="text-orange-500"/>
                  <Link className="hover:text-orange-500">Pakistan Rawilpindi</Link>
                </li>
               
                
              </ul>
            </div>
          </div>
        </div>
      </footer>
      <div className="bg-slate-800 text-white py-2 text-center">
        CopyRight &copy; 2026
      </div>
      
    </>
  )
}

export default Footer
