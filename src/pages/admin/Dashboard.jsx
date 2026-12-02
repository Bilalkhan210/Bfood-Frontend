import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../layouts/AdminLayout';
import axios from '../../common/AdmainAxois';

const statusLabels = {
  pending: 'Pending',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const Dashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get('/admin/orders');
        setOrders(response.data?.orders || []);
      } catch (error) {
        setErrorMessage(
          error.response?.data?.message || 'Unable to load dashboard orders.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const count = (status) => orders.filter((order) => order.status === status).length;
  const cards = [
    { label: 'Total orders', value: orders.length, color: 'text-slate-900' },
    { label: 'Pending', value: count('pending'), color: 'text-amber-600' },
    { label: 'Out for delivery', value: count('out_for_delivery'), color: 'text-blue-600' },
    { label: 'Delivered', value: count('delivered'), color: 'text-emerald-600' },
  ];

  return (
    <AdminLayout>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-500">Order activity and delivery progress.</p>
          </div>
          <Link
            to="/admin/orders"
            className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Manage orders
          </Link>
        </div>

        {errorMessage && (
          <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <section key={card.label} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-slate-500">{card.label}</p>
              <p className={`mt-2 text-3xl font-bold ${card.color}`}>
                {loading ? '—' : card.value}
              </p>
            </section>
          ))}
        </div>

        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="font-semibold text-slate-900">Recent orders</h2>
            <Link to="/admin/orders" className="text-sm font-medium text-orange-600 hover:text-orange-700">
              View all
            </Link>
          </div>
          {loading ? (
            <p className="p-6 text-center text-sm text-slate-500">Loading orders...</p>
          ) : orders.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">No orders have been placed yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3">Order</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Date</th>
                    <th className="px-5 py-3">Total</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders.slice(0, 8).map((order) => (
                    <tr key={order.id}>
                      <td className="px-5 py-3 font-semibold text-slate-800">#{order.id}</td>
                      <td className="px-5 py-3 text-slate-600">{order.name}</td>
                      <td className="px-5 py-3 text-slate-600">
                        {new Date(order.created_at).toLocaleDateString()}
                      </td>
                      <td className="px-5 py-3 font-medium text-slate-800">
                        ${Number(order.grand_total).toFixed(2)}
                      </td>
                      <td className="px-5 py-3 text-slate-600">{statusLabels[order.status] || order.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;