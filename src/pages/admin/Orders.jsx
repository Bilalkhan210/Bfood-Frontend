import { useEffect, useMemo, useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';
import axios from '../../common/AdmainAxois';

const filters = [
  { value: 'all', label: 'All orders' },
  { value: 'pending', label: 'Pending' },
  { value: 'out_for_delivery', label: 'Out for delivery' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const statusLabels = {
  pending: 'Pending',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

const nextStatuses = {
  pending: ['out_for_delivery', 'cancelled'],
  out_for_delivery: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
};

const formatCurrency = (amount) => `$${Number(amount || 0).toFixed(2)}`;

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const fetchOrders = async () => {
    setErrorMessage('');
    try {
      const response = await axios.get('/admin/orders');
      setOrders(response.data?.orders || []);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Unable to load orders. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const visibleOrders = useMemo(
    () => filter === 'all' ? orders : orders.filter((order) => order.status === filter),
    [filter, orders]
  );

  const updateStatus = async (order, status) => {
    if (status === 'cancelled' && !window.confirm(`Cancel order #${order.id}?`)) {
      return;
    }

    setUpdatingId(order.id);
    setErrorMessage('');
    setSuccessMessage('');
    try {
      const response = await axios.patch(`/admin/orders/${order.id}/status`, { status });
      setOrders((current) => current.map((item) => (
        item.id === order.id ? response.data.order : item
      )));
      setSuccessMessage(`Order #${order.id} marked ${statusLabels[status].toLowerCase()}.`);
    } catch (error) {
      setErrorMessage(
        error.response?.data?.message || 'Unable to update this order. Please try again.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
            <p className="mt-1 text-sm text-slate-500">Review customer orders and update delivery progress.</p>
          </div>
          <button
            type="button"
            onClick={fetchOrders}
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Refresh
          </button>
        </div>

        {errorMessage && (
          <div role="alert" className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {errorMessage}
          </div>
        )}
        {successMessage && (
          <div role="status" className="mb-4 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-700">
            {successMessage}
          </div>
        )}

        <div className="mb-4 flex flex-wrap gap-2">
          {filters.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setFilter(item.value)}
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                filter === item.value
                  ? 'bg-slate-900 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {item.label}
              {item.value !== 'all' && (
                <span className="ml-2 opacity-70">
                  {orders.filter((order) => order.status === item.value).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
          {loading ? (
            <p className="p-8 text-center text-sm text-slate-500">Loading orders...</p>
          ) : visibleOrders.length === 0 ? (
            <p className="p-8 text-center text-sm text-slate-500">No orders found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Order</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Items</th>
                    <th className="px-4 py-3">Total</th>
                    <th className="px-4 py-3">Placed</th>
                    <th className="px-4 py-3">Status / action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleOrders.map((order) => (
                    <tr key={order.id} className="align-top hover:bg-slate-50/70">
                      <td className="whitespace-nowrap px-4 py-4 font-semibold text-slate-900">#{order.id}</td>
                      <td className="px-4 py-4">
                        <p className="font-medium text-slate-800">{order.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{order.email}</p>
                        <p className="text-xs text-slate-500">{order.mobile || order.phone}</p>
                        <p className="mt-1 max-w-52 text-xs text-slate-500">
                          {[order.address, order.city, order.state, order.zip, order.country].filter(Boolean).join(', ')}
                        </p>
                      </td>
                      <td className="max-w-64 px-4 py-4 text-slate-600">
                        {(order.items || []).map((item) => (
                          <p key={item.id}>{item.name} × {item.qty}</p>
                        ))}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4">
                        <p className="font-semibold text-slate-900">{formatCurrency(order.grand_total)}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {order.payment_method?.toUpperCase()} · {order.payment_status}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                        {new Date(order.created_at).toLocaleString()}
                      </td>
                      <td className="px-4 py-4">
                        <span className="mb-2 inline-flex rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                          {statusLabels[order.status] || order.status}
                        </span>
                        <select
                          aria-label={`Update status for order ${order.id}`}
                          value={order.status}
                          disabled={updatingId === order.id || nextStatuses[order.status]?.length === 0}
                          onChange={(event) => updateStatus(order, event.target.value)}
                          className="block w-44 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-xs text-slate-700 disabled:bg-slate-100"
                        >
                          <option value={order.status}>{statusLabels[order.status]}</option>
                          {(nextStatuses[order.status] || []).map((status) => (
                            <option key={status} value={status}>{statusLabels[status]}</option>
                          ))}
                        </select>
                        {updatingId === order.id && <p className="mt-1 text-xs text-slate-500">Saving...</p>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Orders;
