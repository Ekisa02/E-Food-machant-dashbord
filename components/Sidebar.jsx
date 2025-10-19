import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, UtensilsCrossed, BarChart2, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error("Failed to log out", error);
    }
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center px-4 py-3 text-lg font-medium rounded-lg transition-colors duration-200 ${
      isActive
        ? 'bg-primary text-on-primary'
        : 'text-gray-600 hover:bg-gray-200 hover:text-gray-800'
    }`;

  return (
    <aside className="w-64 bg-surface shadow-lg flex flex-col">
      <div className="px-6 py-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-primary">E-Food</h1>
        <p className="text-sm text-gray-500">Merchant Portal</p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink to="/dashboard" className={navLinkClass}>
          <LayoutDashboard className="mr-3 h-6 w-6" />
          Dashboard
        </NavLink>
        <NavLink to="/orders" className={navLinkClass}>
          <ShoppingCart className="mr-3 h-6 w-6" />
          Orders
        </NavLink>
        <NavLink to="/menu" className={navLinkClass}>
          <UtensilsCrossed className="mr-3 h-6 w-6" />
          Menu
        </NavLink>
        <NavLink to="/analytics" className={navLinkClass}>
          <BarChart2 className="mr-3 h-6 w-6" />
          Analytics
        </NavLink>
        <NavLink to="/settings" className={navLinkClass}>
          <Settings className="mr-3 h-6 w-6" />
          Settings
        </NavLink>
      </nav>
      <div className="p-4 border-t border-gray-200">
          <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-lg font-medium text-gray-600 rounded-lg hover:bg-gray-200 hover:text-gray-800">
            <LogOut className="mr-3 h-6 w-6" />
            Logout
          </button>
      </div>
    </aside>
  );
};

export default Sidebar;