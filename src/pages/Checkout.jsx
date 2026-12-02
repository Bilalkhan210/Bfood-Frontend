import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../layouts/Layout';
import axios from '../common/UserAxois';
import { useCart } from '../context/Cart';
import { productImageUrl } from '../common/productImageUrl';
import fallbackImage from '../assets/images/1771591089.jpg';

const Checkout = () => {
  const navigate = useNavigate();
  const { items, loading, refreshCart } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [billingDetails, setBillingDetails] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    mobile: '',
  });

  const [paymentMethod, setPaymentMethod] = useState('COD');

  const subtotal = items.reduce(
    (total, item) => total + Number(item.price) * Number(item.qty),
    0
  );
  const delivery = items.length > 0 ? 5 : 0;
  const grandTotal = subtotal + delivery;

  const handleChange = (e) => {
    setBillingDetails({ ...billingDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!items.length) {
      setSubmitError('Your cart is empty.');
      return;
    }

    setSubmitting(true);
    try {
      await axios.post('/orders', {
        ...billingDetails,
        payment_method: paymentMethod,
      });
      await refreshCart();
      navigate('/account/myorder');
    } catch (error) {
      const validationErrors = Object.values(error?.response?.data?.errors || {}).flat();
      setSubmitError(
        validationErrors[0] ||
        error?.response?.data?.message ||
        error.message ||
        'Unable to place order.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (

    <Layout>

    <div className=" bg-gray-50/50 p-6 md:p-12 font-sans text-gray-800">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Left - Billing Details Form */}
          <div className="lg:col-span-2 bg-gray-50/50 p-6 rounded-lg border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Billing Details</h2>

            <div className="space-y-4">
              {/* Name & Email Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Name"
                    value={billingDetails.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Email"
                    value={billingDetails.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-1">
                  Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder="Address"
                  value={billingDetails.address}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>

              {/* City & State Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    id="city"
                    name="city"
                    placeholder="City"
                    value={billingDetails.city}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="state" className="block text-sm font-semibold text-gray-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    id="state"
                    name="state"
                    placeholder="State"
                    value={billingDetails.state}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Zip & Country Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="zip" className="block text-sm font-semibold text-gray-700 mb-1">
                    Zip
                  </label>
                  <input
                    type="text"
                    id="zip"
                    name="zip"
                    placeholder="Zip"
                    value={billingDetails.zip}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
                <div>
                  <label htmlFor="country" className="block text-sm font-semibold text-gray-700 mb-1">
                    Country
                  </label>
                  <input
                    type="text"
                    id="country"
                    name="country"
                    placeholder="Country"
                    value={billingDetails.country}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                  />
                </div>
              </div>

              {/* Mobile Field */}
              <div className="w-full sm:w-1/2 pr-0 sm:pr-2">
                <label htmlFor="mobile" className="block text-sm font-semibold text-gray-700 mb-1">
                  Mobile
                </label>
                <input
                  type="text"
                  id="mobile"
                  name="mobile"
                  placeholder="Mobile"
                  value={billingDetails.mobile}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-md text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-400"
                />
              </div>
            </div>
          </div>

          {/* Right - Order Summary & Payment Method */}
          <div className="bg-gray-50/80 p-6 rounded-lg border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

            {/* Items List */}
            <div className="space-y-4 pb-4 border-b border-gray-100">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={productImageUrl(item.product?.image, fallbackImage)}
                      alt={item.product?.name || 'Product'}
                      className="w-12 h-12 object-cover rounded-md"
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-gray-800">
                        {item.product?.name || 'Unavailable product'}
                      </h3>
                      <p className="text-xs text-gray-500">Qty: {item.qty}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    ${(Number(item.price) * Number(item.qty)).toFixed(2)}
                  </span>
                </div>
              ))}
              {!loading && items.length === 0 && (
                <p className="text-sm text-gray-500">Your cart is empty.</p>
              )}
            </div>

            {/* Pricing Calculation */}
            <div className="space-y-3 py-4 text-sm border-b border-gray-100">
              <div className="flex justify-between items-center text-gray-600">
                <span>Subtotal</span>
                <span className="font-bold text-gray-900">${subtotal}</span>
              </div>
              <div className="flex justify-between items-center text-gray-600">
                <span>Delivery</span>
                <span className="font-bold text-gray-900">${delivery}</span>
              </div>
              <div className="flex justify-between items-center font-bold text-gray-900 text-base pt-1">
                <span>Grand Total</span>
                <span>${grandTotal}</span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-6">
              <h3 className="text-sm font-bold text-gray-900 mb-3">Payment Method</h3>
              <div className="flex items-center gap-4 text-sm font-semibold text-gray-800">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="COD"
                    checked={paymentMethod === 'COD'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-blue-600 cursor-pointer"
                  />
                  COD
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    value="Stripe"
                    checked={paymentMethod === 'Stripe'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="accent-blue-600 cursor-pointer"
                  />
                  Stripe
                </label>
              </div>
            </div>

            {/* Submit Button */}
            {submitError && (
              <div className="mt-4 p-3 bg-red-100 text-red-700 rounded text-sm">
                {submitError}
              </div>
            )}
            <button
              type="submit"
              disabled={submitting || loading || items.length === 0}
              className="w-full mt-6 bg-[#0f172a] hover:bg-[#1e293b] text-white text-xs font-semibold py-3 px-4 rounded transition duration-150 disabled:opacity-50"
            >
              {submitting ? 'Placing Order...' : 'Place Your Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
    </Layout>
  );
};

export default Checkout;