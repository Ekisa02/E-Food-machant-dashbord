import React, { useState } from 'react';
import { useMockData } from '../hooks/useMockData';
import { OrderStatus } from '../types';

const getStatusColor = (status) => {
  switch (status) {
    case OrderStatus.Pending: return 'bg-yellow-100 text-yellow-800';
    case OrderStatus.Confirmed: return 'bg-blue-100 text-blue-800';
    case OrderStatus.Preparing: return 'bg-indigo-100 text-indigo-800';
    case OrderStatus.Ready: return 'bg-purple-100 text-purple-800';
    case OrderStatus.Delivered: return 'bg-green-100 text-green-800';
    case OrderStatus.Cancelled: return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const OrderRow = ({ order }) => (
  <tr className="border-b border-gray-200 hover:bg-gray-50">
    <td className="py-3 px-6 text-left">{order.id}</td>
    <td className="py-3 px-6 text-left">{order.customerName}</td>
    <td className="py-3 px-6 text-center">{order.items.reduce((sum, item) => sum + item.quantity, 0)}</td>
    <td className="py-3 px-6 text-center">${order.total.toFixed(2)}</td>
    <td className="py-3 px-6 text-center">
      <span className={`py-1 px-3 rounded-full text-xs font-semibold capitalize ${getStatusColor(order.status)}`}>
        {order.status}
      </span>
    </td>
    <td className="py-3 px-6 text-right">{order.createdAt.toLocaleTimeString()}</td>
  </tr>
);

const OrdersScreen = () => {
  const { orders } = useMockData();
  const [activeTab, setActiveTab] = useState('all');

  const filteredOrders = orders.filter(order => activeTab === 'all' || order.status === activeTab);

  const tabs = ['all', ...Object.values(OrderStatus)];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-on-background">Order Management</h2>
      <div className="bg-surface rounded-xl shadow-md">
        <div className="p-4 border-b border-gray-200">
          <div className="flex space-x-2">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200 capitalize ${
                  activeTab === tab 
                    ? 'bg-primary text-on-primary' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white">
            <thead className="bg-gray-50">
              <tr>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                <th className="py-3 px-6 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="py-3 px-6 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                <th className="py-3 px-6 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                <th className="py-3 px-6 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="py-3 px-6 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Time</th>
              </tr>
            </thead>
            <tbody className="text-gray-600 text-sm font-light">
              {filteredOrders.map(order => (
                <OrderRow key={order.id} order={order} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OrdersScreen;
