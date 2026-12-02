import { useEffect, useState } from 'react';
import Layout from '../../layouts/Layout';
import axios from '../../common/UserAxois';

const Myorder = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('/orders');
        setOrders(response.data?.orders || []);
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || 'Unable to load your orders. Please try again.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const statusClass = {
    pending: 'bg-amber-100 text-amber-700',
    out_for_delivery: 'bg-blue-100 text-blue-700',
    delivered: 'bg-emerald-100 text-emerald-700',
    cancelled: 'bg-red-100 text-red-700',
  };

  const statusLabel = (status) => ({
    pending: 'Pending',
    out_for_delivery: 'Out for delivery',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  }[status] || status);

  return (
    <Layout>
      <div className="bg-gray-50/50 p-6 font-sans text-gray-800 md:p-12">
        <div className="mx-auto max-w-6xl">
          <h1 className="mb-6 text-2xl font-bold text-gray-900">My Orders</h1>
          {errorMessage && (
            <div role="alert" className="mb-4 rounded-md bg-red-100 p-4 text-sm text-red-700">
              {errorMessage}
            </div>
          )}
          {loading ? (
            <p className="rounded-lg bg-white p-8 text-center text-sm text-gray-500">Loading your orders...</p>
          ) : orders.length === 0 ? (
            <p className="rounded-lg bg-white p-8 text-center text-sm text-gray-500">You haven&apos;t placed any orders yet.</p>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="flex flex-col items-start justify-between gap-6 rounded-lg border border-gray-100 bg-white p-6 shadow-sm md:flex-row md:items-center"
                >
                  <div className="min-w-[120px]">
                    <h2 className="text-sm font-bold text-gray-900">Order #{order.id}</h2>
                    <p className="mt-1 text-xs text-gray-400">
                      {new Date(order.created_at).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex-1 space-y-2">
                    {(order.items || []).map((item) => (
                      <div key={item.id}>
                        <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-xs text-gray-500">
                          Qty: {item.qty} · {`$${(Number(item.total) / Math.max(Number(item.qty), 1)).toFixed(2)}`} each
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="min-w-[180px] space-y-1.5 text-xs text-gray-500">
                    <div className="flex justify-between gap-5">
                      <span>Subtotal</span>
                      <span className="font-semibold text-gray-800">${Number(order.sub_total).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between gap-5">
                      <span>Delivery</span>
                      <span className="font-semibold text-gray-800">${Number(order.delivery_charges).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between gap-5 pt-1 text-sm font-bold">
                      <span className="text-gray-900">Total</span>
                      <span className="text-orange-600">${Number(order.grand_total).toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="w-full md:w-40">
                    <span className={`block rounded px-3 py-2 text-center text-xs font-semibold ${statusClass[order.status] || 'bg-gray-100 text-gray-600'}`}>
                      {statusLabel(order.status)}
                    </span>
                    <p className="mt-2 text-center text-xs text-gray-500">
                      {order.payment_method?.toUpperCase()} · {order.payment_status}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default Myorder;