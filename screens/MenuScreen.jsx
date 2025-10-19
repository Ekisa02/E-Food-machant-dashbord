import React, { useState } from 'react';
import { useMockData } from '../hooks/useMockData';
import { generateDescription, generateImage } from '../services/geminiService';
import { Sparkles, Loader2, Upload, X, Image as ImageIcon } from 'lucide-react';

const MenuItemCard = ({ item }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
        <img src={item.imageUrl} alt={item.name} className="w-full h-40 object-cover"/>
        <div className="p-4 flex-1 flex flex-col">
            <div className="flex justify-between items-start">
                <h3 className="text-lg font-semibold text-gray-800">{item.name}</h3>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${item.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {item.available ? 'Available' : 'Unavailable'}
                </span>
            </div>
            <p className="text-sm text-gray-500">{item.category}</p>
            <p className="mt-2 text-sm text-gray-600 flex-1">{item.description}</p>
            <p className="mt-4 text-lg font-bold text-primary text-right">${item.price.toFixed(2)}</p>
        </div>
    </div>
);

const MenuScreen = () => {
  const { menuItems: initialMenuItems } = useMockData();
  const [menuItems, setMenuItems] = useState(initialMenuItems);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGeneratingDesc, setIsGeneratingDesc] = useState(false);
  const [isGeneratingImg, setIsGeneratingImg] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', price: '', category: '', description: '' });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const handleGenerateDescription = async () => {
    if (!newItem.name) {
      alert("Please enter a name for the menu item first.");
      return;
    }
    setIsGeneratingDesc(true);
    try {
      const description = await generateDescription(newItem.name);
      setNewItem(prev => ({ ...prev, description }));
    } catch (error) {
      console.error("Failed to generate description:", error);
      alert("Could not generate description. Please try again.");
    } finally {
      setIsGeneratingDesc(false);
    }
  };

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
    }
  };

  const handleGenerateImage = async () => {
    if (!newItem.name) {
      alert("Please enter a name for the menu item first.");
      return;
    }
    setIsGeneratingImg(true);
    setImageFile(null);
    setImagePreview(null);
    try {
      const imageUrl = await generateImage(newItem.name);
      setImagePreview(imageUrl);
    } catch (error) {
      console.error("Failed to generate image:", error);
      alert("Could not generate image. Please try again.");
    } finally {
      setIsGeneratingImg(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setNewItem({ name: '', price: '', category: '', description: '' });
    setImageFile(null);
    setImagePreview(null);
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.price || !newItem.category) {
      alert("Please fill out all required fields.");
      return;
    }
    const newMenuItem = {
      id: `m-${Date.now()}`,
      name: newItem.name,
      description: newItem.description,
      price: parseFloat(newItem.price),
      category: newItem.category,
      imageUrl: imagePreview || `https://picsum.photos/seed/${encodeURIComponent(newItem.name)}/400/300`,
      available: true,
    };
    setMenuItems(prev => [newMenuItem, ...prev]);
    closeModal();
  };
  
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-on-background">Menu</h2>
        <button onClick={() => setIsModalOpen(true)} className="bg-primary text-on-primary px-6 py-2 rounded-lg font-semibold shadow hover:bg-opacity-90 transition-all">
          Add New Item
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {menuItems.map(item => (
          <MenuItemCard key={item.id} item={item} />
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-lg space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">Add New Menu Item</h3>
            
            <div>
              <label htmlFor="itemName" className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
              <input
                id="itemName"
                type="text"
                placeholder="e.g. Classic Margherita Pizza"
                value={newItem.name}
                onChange={e => setNewItem({ ...newItem, name: e.target.value })}
                className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent"
              />
            </div>
            
            <div className="flex gap-4">
              <div className="flex-1">
                <label htmlFor="itemPrice" className="block text-sm font-medium text-gray-700 mb-1">Price</label>
                <input
                  id="itemPrice"
                  type="number"
                  placeholder="e.g. 12.99"
                  value={newItem.price}
                  onChange={e => setNewItem({ ...newItem, price: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent"
                />
              </div>
              <div className="flex-1">
                <label htmlFor="itemCategory" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <input
                  id="itemCategory"
                  type="text"
                  placeholder="e.g. Pizza"
                  value={newItem.category}
                  onChange={e => setNewItem({ ...newItem, category: e.target.value })}
                  className="w-full p-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent"
                />
              </div>
            </div>
            
            <div>
              <label htmlFor="itemDescription" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <div className="relative">
                <textarea
                  id="itemDescription"
                  placeholder="A short, appetizing description"
                  value={newItem.description}
                  onChange={e => setNewItem({ ...newItem, description: e.target.value })}
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg resize-none pr-32 bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent"
                />
                <button onClick={handleGenerateDescription} disabled={isGeneratingDesc} className="absolute top-2 right-2 bg-indigo-500 text-white px-3 py-2 text-sm font-semibold rounded-lg flex items-center gap-1 hover:bg-indigo-600 disabled:bg-indigo-300">
                  {isGeneratingDesc ? <Loader2 className="animate-spin h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
                  {isGeneratingDesc ? 'Generating...' : 'AI Generate'}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Menu Item Image</label>
              <div className="mt-1 flex justify-center items-center w-full h-48 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 text-gray-400 relative">
                {isGeneratingImg ? (
                  <div className="flex flex-col items-center">
                    <Loader2 className="animate-spin h-8 w-8 text-primary"/>
                    <p className="mt-2 text-sm">Generating image...</p>
                  </div>
                ) : imagePreview ? (
                  <>
                    <img src={imagePreview} alt="Menu item preview" className="h-full w-full object-cover rounded-lg" />
                    <button 
                        onClick={() => { setImageFile(null); setImagePreview(null); }}
                        className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-75"
                        aria-label="Remove image"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <div className="text-center">
                    <ImageIcon className="mx-auto h-12 w-12"/>
                    <p className="mt-2 text-sm">Upload an image or generate one</p>
                  </div>
                )}
              </div>
              <div className="flex gap-4 mt-2">
                <label htmlFor="file-upload" className="flex-1 cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 flex items-center justify-center gap-2">
                  <Upload className="h-5 w-5"/>
                  Upload
                </label>
                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/*"/>
                <button
                  onClick={handleGenerateImage}
                  disabled={isGeneratingImg || !newItem.name}
                  className="flex-1 bg-indigo-500 text-white px-3 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-1 hover:bg-indigo-600 disabled:bg-indigo-300"
                >
                    {isGeneratingImg ? <Loader2 className="animate-spin h-5 w-5"/> : <Sparkles className="h-5 w-5" />}
                    <span>{isGeneratingImg ? 'Generating...' : 'Generate with AI'}</span>
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <button onClick={closeModal} className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold">Cancel</button>
              <button onClick={handleAddItem} className="bg-primary text-white px-6 py-2 rounded-lg font-semibold">Add Item</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuScreen;
