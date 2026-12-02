import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../layouts/Layout';
import axios from '../common/UserAxois';
import { useAuth } from '../context/Auth';

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      setServerError('');

      // Login API endpoint (/user/login)
      const response = await axios.post('/user/login', data);
      const payload = response?.data ?? response;
      const user = payload?.user ?? payload?.data?.user;
      const token = payload?.token ?? payload?.data?.token;

      if (!user || !token) {
        throw new Error('Login response did not include user and token.');
      }

      login(user, token);
      navigate('/account/myorder');

    } catch (err) {
      const errorMsg = err?.response?.data?.message || err.message;
      setServerError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="bg-white p-8 rounded-lg shadow-sm w-full max-w-sm">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
            Login
          </h2>

          {/* Server Error Message */}
          {serverError && (
            <div className="mb-4 p-3 bg-red-100 text-red-700 rounded text-sm">
              {serverError}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                    message: 'Invalid email address'
                  }
                })}
                className={`w-full px-3 py-2 border rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                  errors.email ? 'border-red-500 focus:ring-red-500 bg-white' : 'border-blue-100 bg-blue-50 focus:bg-white focus:ring-blue-500'
                }`}
              />
              {errors.email && (
                <span className="text-red-500 text-xs mt-1 block">
                  {errors.email.message}
                </span>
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
                    message: 'Password must be at least 6 characters'
                  }
                })}
                className={`w-full px-3 py-2 border rounded-md text-sm text-gray-900 focus:outline-none focus:ring-2 transition ${
                  errors.password ? 'border-red-500 focus:ring-red-500 bg-white' : 'border-gray-200 bg-white focus:ring-blue-500'
                }`}
              />
              {errors.password && (
                <span className="text-red-500 text-xs mt-1 block">
                  {errors.password.message}
                </span>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 px-4 rounded-md text-sm transition duration-150 disabled:opacity-50"
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-600 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="font-bold text-gray-900 underline hover:text-blue-600">
              Register
            </Link>
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Login;