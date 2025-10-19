import React, { createContext, useContext, useState, useEffect } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from './useAuth';

const BusinessContext = createContext(undefined);

export const BusinessProvider = ({ children }) => {
  const { user } = useAuth();
  const [business, setBusiness] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusinessData = async () => {
      if (user) {
        setLoading(true);
        const docRef = doc(db, 'businesses', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setBusiness(docSnap.data());
        } else {
          setBusiness(null);
        }
        setLoading(false);
      } else {
        setBusiness(null);
        setLoading(false);
      }
    };

    fetchBusinessData();
  }, [user]);

  const createBusinessProfile = async (details) => {
    if (!user) throw new Error("User not authenticated");
    const newBusiness = { ...details, uid: user.uid };
    await setDoc(doc(db, 'businesses', user.uid), newBusiness);
    setBusiness(newBusiness);
  };

  return (
    <BusinessContext.Provider value={{ business, loading, createBusinessProfile }}>
      {children}
    </BusinessContext.Provider>
  );
};

export const useBusiness = () => {
  const context = useContext(BusinessContext);
  if (context === undefined) {
    throw new Error('useBusiness must be used within a BusinessProvider');
  }
  return context;
};