import React, { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import axios from '../../common/AdmainAxois'
import toast, { Toaster } from 'react-hot-toast'
import { AdminAuthContext } from '../../context/AdminAuth' // <-- 1. Context import karein (path apne folder ke mutabiq check kar lein)

const AdminLogin = () => {
  const navigate = useNavigate()
  const { login } = useContext(AdminAuthContext) // <-- 2. Context se login function nikal lein

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (formdata) => {
    try {
      const resData = await axios.post('/admin/login', formdata)

      if (resData?.success) {
        const admin = {
          token: resData?.data?.token,
          name: resData?.data?.user?.name,
        }
        
        // LocalStorage mein save karein
        localStorage.setItem('xfoodie-admin', JSON.stringify(admin))
        
        // <-- 3. React Context state ko update karne ke liye yeh lazmi call karein
        login(admin) 

        toast.success('Login successful!')
        navigate('/admin/dashboard')
      } else {
        toast.error(resData?.message || 'Login failed')
      }
    } catch (error) {
      const status = error.response?.status
      const errorMessage = error.response?.data?.message || error.message || 'Something went wrong'

      if (status === 400 || status === 401) {
        toast.error(errorMessage)
      } else {
        toast.error(errorMessage)
        console.log(error)
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-sm">
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
          Admin Login
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Email Field */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              placeholder="Email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              className={`w-full px-3 py-2 bg-blue-50 border rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition ${
                errors.email ? 'border-red-500' : 'border-blue-100'
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label 
              htmlFor="password" 
              className="block text-sm font-semibold text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Password must be at least 6 characters',
                },
              })}
              className={`w-full px-3 py-2 bg-white border rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition ${
                errors.password ? 'border-red-500' : 'border-gray-200'
              }`}
            />
            {errors.password && (
              <p className="mt-1 text-xs text-red-500">{errors.password.message}</p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 px-4 rounded-md text-sm transition duration-150 disabled:opacity-50"
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin