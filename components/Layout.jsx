import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useBusiness } from '../hooks/useBusiness';

const Layout = () => {
  const { business, loading } = useBusiness();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !business) {
      navigate('/setup');
    }
  }, [business, loading, navigate]);

  if (loading || !business) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="h-16 w-16 animate-spin rounded-full border-4 border-dashed border-primary"></div>
        <p className="ml-4 text-lg">Loading your business details...</p>
      </div>
    );
  }
  
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;