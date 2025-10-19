import React from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useMockData } from '../hooks/useMockData';

const AnalyticsScreen = () => {
  const { analyticsData, menuItems } = useMockData();
  
  const popularItemsData = menuItems.map(item => ({
    name: item.name,
    sales: Math.floor(Math.random() * 200) + 50, // Mock sales data
  })).sort((a, b) => b.sales - a.sales).slice(0, 5);

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-on-background">Analytics</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface p-6 rounded-xl shadow-md h-[400px]">
          <h3 className="text-xl font-semibold mb-4 text-on-surface">Weekly Revenue</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={analyticsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => `$${value.toFixed(2)}`} />
              <Legend />
              <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#10B981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="bg-surface p-6 rounded-xl shadow-md h-[400px]">
          <h3 className="text-xl font-semibold mb-4 text-on-surface">Most Popular Items</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={popularItemsData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={120} />
              <Tooltip formatter={(value) => `${value} units sold`} />
              <Legend />
              <Bar dataKey="sales" name="Units Sold" fill="#F5A623" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsScreen;
