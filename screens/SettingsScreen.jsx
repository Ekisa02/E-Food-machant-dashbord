import React from 'react';

const SettingsScreen = () => {
  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-on-background">Store Settings</h2>

      <div className="bg-surface p-8 rounded-xl shadow-md space-y-6">
        <h3 className="text-xl font-semibold text-on-surface border-b pb-3">Restaurant Profile</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700">Restaurant Name</label>
            <input type="text" defaultValue="Pizza Palace" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Cuisine Type</label>
            <input type="text" defaultValue="Italian" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Contact Email</label>
            <input type="email" defaultValue="contact@pizzapalace.com" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="tel" defaultValue="+1234567890" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <textarea rows={3} defaultValue="123 Pizza Lane, Foodie City, 98765" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary resize-none"></textarea>
          </div>
        </div>
      </div>
      
      <div className="bg-surface p-8 rounded-xl shadow-md space-y-6">
        <h3 className="text-xl font-semibold text-on-surface border-b pb-3">Operational Settings</h3>
        
        <div className="flex items-center justify-between">
            <span className="text-gray-700">Enable Notifications</span>
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
        </div>
        <div className="flex items-center justify-between">
            <span className="text-gray-700">Auto-confirm New Orders</span>
            <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-primary/50 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">Default Preparation Time (minutes)</label>
            <input type="number" defaultValue="30" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary" />
        </div>
      </div>

      <div className="flex justify-end">
        <button className="bg-primary text-on-primary px-8 py-3 rounded-lg font-semibold shadow hover:bg-opacity-90 transition-all">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default SettingsScreen;
