import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../layouts/Layout';
import { useAuth } from '../context/Auth';
import { useCart } from '../context/Cart';
import { productImageUrl } from '../common/productImageUrl';
import fallbackImage from '../assets/images/1771591089.jpg';

const Cart = () => {
  const { user } = useAuth();
  const { items, loading, error, updateCartItem, removeCartItem } = useCart();
  const [pendingItemId, setPendingItemId] = useState(null);
  const navigate = useNavigate();

  const deliveryFee = 5;
  const subtotal = items.reduce(
    (total, item) => total + Number(item.price) * Number(item.qty),
    0
  );
  const grandTotal = items.length > 0 ? subtotal + deliveryFee : 0;

  const handleQtyChange = async (itemId, qty) => {
    setPendingItemId(itemId);
    await updateCartItem(itemId, Number(qty));
    setPendingItemId(null);
  };

  const handleRemove = async (itemId) => {
    setPendingItemId(itemId);
    await removeCartItem(itemId);
    setPendingItemId(null);
  };

  return (
    <Layout>
      <div className="bg-gray-50/50 p-6 md:p-12 font-sans text-gray-800">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Cart</h1>

          {!user ? (
            <div className="bg-white rounded-lg border border-gray-100 p-8 text-center">
              <p className="text-gray-600 mb-4">Please log in to view your cart.</p>
              <Link
                to="/login"
                className="inline-block bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-5 rounded-md"
              >
                Login
              </Link>
            </div>
          ) : loading ? (
            <div className="py-10 text-center text-gray-500">Loading your cart...</div>
          ) : (
            <>
              {error && (
                <div className="mb-5 p-3 bg-red-100 text-red-700 rounded text-sm">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                <div className="lg:col-span-2 overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-gray-100 text-sm font-semibold text-gray-700">
                        <th className="pb-4">Item</th>
                        <th className="pb-4 text-center">Price</th>
                        <th className="pb-4 text-center">Qty</th>
                        <th className="pb-4 text-center">Total</th>
                        <th className="pb-4 text-right">Remove</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {items.map((item) => {
                        const product = item.product;
                        const maxQuantity = Math.max(
                          1,
                          Math.min(Number(product?.qty ?? 10), 10),
                          Number(item.qty)
                        );

                        return (
                          <tr key={item.id} className="text-sm">
                            <td className="py-4">
                              <div className="flex items-center gap-4">
                                <img
                                  src={productImageUrl(product?.image, fallbackImage)}
                                  alt={product?.name || 'Product'}
                                  className="w-16 h-14 object-cover rounded-md"
                                />
                                <span className="font-semibold text-gray-800">
                                  {product?.name || 'Unavailable product'}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 text-center font-medium text-gray-700">
                              ${Number(item.price).toFixed(2)}
                            </td>
                            <td className="py-4 text-center">
                              <select
                                aria-label={`Quantity for ${product?.name || 'item'}`}
                                value={item.qty}
                                disabled={pendingItemId === item.id}
                                onChange={(event) => handleQtyChange(item.id, event.target.value)}
                                className="bg-white border border-gray-200 rounded px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 disabled:opacity-50"
                              >
                                {Array.from({ length: maxQuantity }, (_, index) => index + 1).map((quantity) => (
                                  <option key={quantity} value={quantity}>{quantity}</option>
                                ))}
                              </select>
                            </td>
                            <td className="py-4 text-center font-medium text-gray-800">
                              ${(Number(item.price) * Number(item.qty)).toFixed(2)}
                            </td>
                            <td className="py-4 text-right">
                              <button
                                type="button"
                                disabled={pendingItemId === item.id}
                                onClick={() => handleRemove(item.id)}
                                className="text-red-400 hover:text-red-600 text-xs transition-colors disabled:opacity-50"
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        );
                      })}

                      {items.length === 0 && (
                        <tr>
                          <td colSpan="5" className="py-8 text-center text-gray-400">
                            Your cart is empty.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="bg-gray-50/80 p-6 rounded-lg border border-gray-100">
                  <h2 className="text-lg font-bold text-gray-900 mb-6">Summary</h2>
                  <div className="space-y-4 text-sm">
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Subtotal</span>
                      <span className="font-bold text-gray-900">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-600">
                      <span>Delivery</span>
                      <span className="font-bold text-gray-900">
                        ${(items.length > 0 ? deliveryFee : 0).toFixed(2)}
                      </span>
                    </div>
                    <hr className="border-gray-200 my-2" />
                    <div className="flex justify-between items-center font-bold text-gray-900 text-base">
                      <span>Grand Total</span>
                      <span>${grandTotal.toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={items.length === 0 || Boolean(error)}
                    onClick={() => navigate('/checkout')}
                    className="w-full mt-6 bg-[#0f172a] hover:bg-orange-500 text-white text-xs font-semibold py-3 px-4 rounded transition duration-150 disabled:opacity-50"
                  >
                    Proceed To Checkout
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Cart;
