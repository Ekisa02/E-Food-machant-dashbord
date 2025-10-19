import React from 'react';
import { DollarSign, ShoppingBag, CheckCircle, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMockData } from '../hooks/useMockData';

const StatCard = ({ icon, title, value, color }) => (
  <div className="bg-surface p-6 rounded-xl shadow-md flex items-center space-x-4">
    <div className={`p-3 rounded-full ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-gray-500 text-sm">{title}</p>
      <p className="text-2xl font-bold text-on-surface">{value}</p>
    </div>
  </div>
);

const DashboardScreen = () => {
  const { analyticsData, orders } = useMockData();
  const todayRevenue = analyticsData.slice(-1)[0].revenue.toFixed(2);
  const todayOrders = orders.filter(o => new Date(o.createdAt).toDateString() === new Date().toDateString()).length;
  const completedOrders = orders.filter(o => o.status === 'delivered').length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-on-background">Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<DollarSign className="text-white" />} title="Today's Revenue" value={`$${todayRevenue}`} color="bg-green-500" />
        <StatCard icon={<ShoppingBag className="text-white" />} title="Today's Orders" value={todayOrders.toString()} color="bg-blue-500" />
        <StatCard icon={<CheckCircle className="text-white" />} title="Completed Orders" value={completedOrders.toString()} color="bg-primary" />
        <StatCard icon={<Clock className="text-white" />} title="Pending Orders" value={pendingOrders.toString()} color="bg-red-500" />
      </div>

      <div className="bg-surface p-6 rounded-xl shadow-md h-[400px]">
        <h3 className="text-xl font-semibold mb-4 text-on-surface">Revenue Trend (Last 7 Days)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={analyticsData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="#F5A623" strokeWidth={3} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="orders" stroke="#4A90E2" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default DashboardScreen;
