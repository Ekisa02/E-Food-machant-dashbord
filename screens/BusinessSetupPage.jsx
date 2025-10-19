import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusiness } from '../hooks/useBusiness';
import { Briefcase } from 'lucide-react';

const businessTypes = ["restaurant", "cafe", "bakery", "grocery", "other"];

const BusinessSetupPage = () => {
  const [formData, setFormData] = useState({
    legalBusinessName: '',
    tradingName: '',
    businessType: 'restaurant',
    businessRegistrationNumber: '',
    phoneNumber: '',
    businessAddress: '',
    latitude: '',
    longitude: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { createBusinessProfile } = useBusiness();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.legalBusinessName || !formData.tradingName || !formData.phoneNumber || !formData.businessRegistrationNumber) {
        setError("Please fill in all required fields.");
        return;
    }

    const latitude = parseFloat(formData.latitude);
    const longitude = parseFloat(formData.longitude);

    if (isNaN(latitude) || isNaN(longitude)) {
        setError("Please enter valid coordinates for latitude and longitude.");
        return;
    }

    setLoading(true);

    try {
      await createBusinessProfile({
          ...formData,
          latitude,
          longitude
      });
      navigate('/dashboard');
    } catch (err) {
      setError('Failed to set up business profile. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12">
      <div className="w-full max-w-2xl bg-surface p-8 rounded-xl shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-primary">Set Up Your Business</h1>
          <p className="text-gray-500">Provide some details to get your dashboard ready.</p>
        </div>
        
        {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="legalBusinessName" className="block text-sm font-medium text-gray-700">Legal Business Name</label>
              <input
                id="legalBusinessName"
                name="legalBusinessName"
                type="text"
                value={formData.legalBusinessName}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="tradingName" className="block text-sm font-medium text-gray-700">Trading Name</label>
              <input
                id="tradingName"
                name="tradingName"
                type="text"
                value={formData.tradingName}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div>
              <label htmlFor="businessType" className="block text-sm font-medium text-gray-700">Business Type</label>
              <select
                id="businessType"
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              >
                {businessTypes.map(type => (
                    <option key={type} value={type} className="capitalize">{type.charAt(0).toUpperCase() + type.slice(1)}</option>
                ))}
              </select>
            </div>
             <div>
              <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input
                id="phoneNumber"
                name="phoneNumber"
                type="tel"
                value={formData.phoneNumber}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
            <div className="md:col-span-2">
              <label htmlFor="businessRegistrationNumber" className="block text-sm font-medium text-gray-700">Business Registration Number</label>
              <input
                id="businessRegistrationNumber"
                name="businessRegistrationNumber"
                type="text"
                value={formData.businessRegistrationNumber}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="businessAddress" className="block text-sm font-medium text-gray-700">Business Address (Optional)</label>
            <textarea
              id="businessAddress"
              name="businessAddress"
              rows={3}
              value={formData.businessAddress}
              onChange={handleChange}
              className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label htmlFor="latitude" className="block text-sm font-medium text-gray-700">Latitude</label>
                <input
                    id="latitude"
                    name="latitude"
                    type="number"
                    step="any"
                    value={formData.latitude}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                />
            </div>
            <div>
                <label htmlFor="longitude" className="block text-sm font-medium text-gray-700">Longitude</label>
                <input
                    id="longitude"
                    name="longitude"
                    type="number"
                    step="any"
                    value={formData.longitude}
                    onChange={handleChange}
                    required
                    className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                />
            </div>
          </div>
          
          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center gap-2 bg-primary text-white py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium hover:bg-opacity-90 disabled:bg-primary/50"
            >
              {loading ? 'Saving...' : 'Complete Setup'}
              {!loading && <Briefcase size={16} />}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BusinessSetupPage;
