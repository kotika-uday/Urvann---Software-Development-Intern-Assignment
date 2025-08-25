import React, { useEffect, useState } from 'react';
import { PlusIcon, LoaderIcon, CheckCircleIcon, TrashIcon, EditIcon, SaveIcon, LayoutGridIcon, PackageIcon, XIcon, SearchIcon, ChevronDownIcon, FilterIcon } from 'lucide-react';
import { addPlant, fetchPlants, updatePlant, deletePlant } from '../services/api';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('inventory');
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    categories: '',
    available: true,
    imageUrl: '',
    type: '',
    description: '',
    stockQuantity: '0'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [plants, setPlants] = useState([]);
  const [loadingInventory, setLoadingInventory] = useState(true);
  const [editingPlant, setEditingPlant] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState(null);
  const [availableOnly, setAvailableOnly] = useState(false);

  useEffect(() => {
    const loadPlants = async () => {
      try {
        setLoadingInventory(true);
        const data = await fetchPlants();
        setPlants(data);
        console.log('Fetched plants:', data);
      } catch (err) {
        setError('Failed to load inventory. Please try again later.');
      } finally {
        setLoadingInventory(false);
      }
    };
    loadPlants();
  }, []);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: e.target.checked
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleEditChange = (e) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setEditFormData(prev => ({
        ...prev,
        [name]: e.target.checked
      }));
    } else if (name === 'price' || name === 'stockQuantity') {
      setEditFormData(prev => ({
        ...prev,
        [name]: parseFloat(value)
      }));
    } else if (name === 'categories') {
      setEditFormData(prev => ({
        ...prev,
        [name]: value.split(',').map(cat => cat.trim()).filter(cat => cat.length > 0)
      }));
    } else {
      setEditFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Plant name is required');
      return false;
    }
    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      setError('Please enter a valid price');
      return false;
    }
    if (!formData.categories.trim()) {
      setError('At least one category is required');
      return false;
    }
    if (!formData.type.trim()) {
      setError('Plant type is required');
      return false;
    }
    const stockQuantity = parseInt(formData.stockQuantity);
    if (isNaN(stockQuantity) || stockQuantity < 0) {
      setError('Please enter a valid stock quantity');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (!validateForm()) return;
    try {
      setLoading(true);
      const categoriesArray = formData.categories.split(',').map(cat => cat.trim()).filter(cat => cat.length > 0);
      const newPlant = {
        name: formData.name,
        price: parseFloat(formData.price),
        categories: categoriesArray,
        available: formData.available,
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&h=300',
        type: formData.type,
        description: formData.description || undefined,
        stockQuantity: parseInt(formData.stockQuantity)
      };
      const addedPlant = await addPlant(newPlant);
      setPlants(prev => [...prev, addedPlant]);
      setSuccess(true);
      setFormData({
        name: '',
        price: '',
        categories: '',
        available: true,
        imageUrl: '',
        type: '',
        description: '',
        stockQuantity: '0'
      });
      setTimeout(() => {
        setSuccess(false);
      }, 3000);
      setActiveTab('inventory');
    } catch (err) {
      setError('Failed to add plant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (plant) => {
    setEditingPlant(plant._id);
    setEditFormData({
      ...plant,
      categories: plant.categories
    });
  };

  const handleSaveEdit = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const plantToUpdate = plants.find(p => p._id === id);
      if (!plantToUpdate) return;
      const updatedPlant = {
        ...plantToUpdate,
        ...editFormData,
        categories: Array.isArray(editFormData.categories) ? editFormData.categories : editFormData.categories.split(',').map(c => c.trim()).filter(c => c.length > 0),
        available: Boolean(editFormData.available),
        stockQuantity: Number(editFormData.stockQuantity),
        price: Number(editFormData.price)
      };
      console.log('Updating plant:', updatedPlant);
      await updatePlant(id,updatedPlant);
      setPlants(prev => prev.map(p => p._id === id ? updatedPlant : p));
      setEditingPlant(null);
      setEditFormData({});
    } catch (err) {
      setError('Failed to update plant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this plant?')) return;
    try {
      setLoading(true);
      setError(null);
      await deletePlant(id);
      setPlants(prev => prev.filter(p => p._id !== id));
    } catch (err) {
      setError('Failed to delete plant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const plantTypes = [...new Set(plants.map(plant => plant.type))];
  const filteredPlants = plants.filter(plant => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase()) || plant.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType ? plant.type === filterType : true;
    const matchesAvailability = availableOnly ? plant.available : true;
    return matchesSearch && matchesType && matchesAvailability;
  });

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2">
          Admin Panel
        </h1>
        <p className="text-gray-600">Manage your plant inventory</p>
      </div>

      {/* Status Messages */}
      {success && (
        <div className="mb-6 bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded flex items-center">
          <CheckCircleIcon className="h-5 w-5 mr-2" />
          <span>Plant added successfully!</span>
        </div>
      )}
      {error && (
        <div className="mb-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded flex items-start">
          <XIcon className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-bold">Error</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div className="flex border-b border-gray-200">
          <button onClick={() => setActiveTab('inventory')} className={`flex-1 py-4 px-6 font-medium text-sm inline-flex items-center justify-center ${activeTab === 'inventory' ? 'bg-white text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700 bg-gray-50'}`}>
            <LayoutGridIcon className="h-5 w-5 mr-2" />
            Inventory
          </button>
          <button onClick={() => setActiveTab('add')} className={`flex-1 py-4 px-6 font-medium text-sm inline-flex items-center justify-center ${activeTab === 'add' ? 'bg-white text-green-600 border-b-2 border-green-600' : 'text-gray-500 hover:text-gray-700 bg-gray-50'}`}>
            <PlusIcon className="h-5 w-5 mr-2" />
            Add New Plant
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'inventory' ? (
          <div className="p-4 sm:p-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-gray-400" />
                </div>
                <input type="text" placeholder="Search plants..." className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative">
                  <select className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm focus:ring-green-500 focus:border-green-500" value={filterType || ''} onChange={e => setFilterType(e.target.value || null)}>
                    <option value="">All Types</option>
                    {plantTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                    <ChevronDownIcon className="h-4 w-4 text-gray-500" />
                  </div>
                </div>
                <div className="flex items-center">
                  <input type="checkbox" id="availableOnly" checked={availableOnly} onChange={() => setAvailableOnly(!availableOnly)} className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded" />
                  <label htmlFor="availableOnly" className="ml-2 text-sm text-gray-700">
                    In Stock Only
                  </label>
                </div>
                <button onClick={() => setActiveTab('add')} className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-medium flex items-center text-sm ml-auto">
                  <PlusIcon className="h-4 w-4 mr-1" />
                  Add Plant
                </button>
              </div>
            </div>

            {/* Inventory Table */}
            {loadingInventory ? (
              <div className="flex justify-center py-8">
                <LoaderIcon className="animate-spin h-8 w-8 text-green-600" />
              </div>
            ) : filteredPlants.length === 0 ? (
              <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
                <PackageIcon className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p className="text-lg font-medium">No plants found</p>
                <p className="text-sm text-gray-500 mb-4">
                  {plants.length === 0 ? 'Your inventory is empty.' : 'No plants match your search criteria.'}
                </p>
                <button onClick={() => {
                  setSearchTerm('');
                  setFilterType(null);
                  setAvailableOnly(false);
                  if (plants.length === 0) setActiveTab('add');
                }} className="mt-2 text-green-600 hover:text-green-700 font-medium">
                  {plants.length === 0 ? 'Add your first plant' : 'Clear filters'}
                </button>
              </div>
            ) : (
              <div className="overflow-auto rounded-lg border border-gray-200">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Plant</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Type</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                      <th scope="col" className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredPlants.map(plant => (
                      <tr key={plant._id} className="hover:bg-gray-50">
                        {editingPlant === plant._id ? (
                          // Edit Mode
                          <>
                            <td className="px-4 py-2">
                              <input type="text" name="name" value={editFormData.name || ''} onChange={handleEditChange} className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm" />
                            </td>
                            <td className="px-4 py-2 hidden sm:table-cell">
                              <input type="text" name="type" value={editFormData.type || ''} onChange={handleEditChange} className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm" />
                            </td>
                            <td className="px-4 py-2">
                              <input type="number" name="price" value={editFormData.price || ''} onChange={handleEditChange} className="w-full border border-gray-300 rounded-md px-2 py-1 text-sm" min="0" />
                            </td>
                            <td className="px-4 py-2">
                              <div className="flex items-center space-x-2">
                                <input type="number" name="stockQuantity" value={editFormData.stockQuantity || ''} onChange={handleEditChange} className="w-16 border border-gray-300 rounded-md px-2 py-1 text-sm" min="0" />
                                <input type="checkbox" name="available" checked={editFormData.available || false} onChange={handleEditChange} className="h-4 w-4 text-green-600 rounded border-gray-300" />
                              </div>
                            </td>
                            <td className="px-4 py-2 text-right">
                              <button onClick={() => handleSaveEdit(plant._id)} className="text-green-600 hover:text-green-900 mr-3" disabled={loading}>
                                <SaveIcon className="h-5 w-5" />
                              </button>
                              <button onClick={() => setEditingPlant(null)} className="text-gray-600 hover:text-gray-900">
                                <XIcon className="h-5 w-5" />
                              </button>
                            </td>
                          </>
                        ) : (
                          // View Mode
                          <>
                            <td className="px-4 py-4">
                              <div className="flex items-center">
                                <div className="h-10 w-10 flex-shrink-0">
                                  <img className="h-10 w-10 rounded-lg object-cover" src={plant.imageUrl} alt={plant.name} />
                                </div>
                                <div className="ml-4">
                                  <div className="text-sm font-medium text-gray-900">{plant.name}</div>
                                  <div className="text-xs text-gray-500 sm:hidden">{plant.type}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4 hidden sm:table-cell">
                              <div className="text-sm text-gray-900">{plant.type}</div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-sm text-gray-900 font-medium">₹{plant.price.toFixed(2)}</div>
                            </td>
                            <td className="px-4 py-4">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${plant.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {plant.stockQuantity} {plant.available ? 'In Stock' : 'Out of Stock'}
                              </span>
                            </td>
                            <td className="px-4 py-4 text-right whitespace-nowrap">
                              <button onClick={() => handleEdit(plant)} className="text-indigo-600 hover:text-indigo-900 p-1 rounded-full hover:bg-indigo-50 mr-1" title="Edit">
                                <EditIcon className="h-5 w-5" />
                              </button>
                              <button onClick={() => handleDelete(plant._id)} className="text-red-600 hover:text-red-900 p-1 rounded-full hover:bg-red-50" title="Delete">
                                <TrashIcon className="h-5 w-5" />
                              </button>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          // Add Plant Form
          <div className="p-4 sm:p-6">
            <div className="bg-gray-50 p-4 rounded-lg mb-6">
              <h2 className="text-xl font-semibold mb-1">Add New Plant</h2>
              <p className="text-gray-600 text-sm">
                Fill in the details below to add a new plant to your inventory
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <h3 className="text-lg font-medium mb-4">Basic Information</h3>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  <div className="sm:col-span-6">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Plant Name *
                    </label>
                    <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="e.g. Money Plant" required />
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                      Price (₹) *
                    </label>
                    <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="e.g. 299" min="0" step="0.01" required />
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
                      Plant Type *
                    </label>
                    <input type="text" id="type" name="type" value={formData.type} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="e.g. Succulent, Flowering, Tropical" required />
                  </div>
                  <div className="sm:col-span-6">
                    <label htmlFor="categories" className="block text-sm font-medium text-gray-700 mb-1">
                      Categories * (comma separated)
                    </label>
                    <input type="text" id="categories" name="categories" value={formData.categories} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="e.g. Indoor, Air Purifying, Home Decor" required />
                    <p className="mt-1 text-xs text-gray-500">
                      Separate multiple categories with commas
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <h3 className="text-lg font-medium mb-4">Additional Details</h3>
                <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-6">
                  <div className="sm:col-span-6">
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                      Description
                    </label>
                    <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="Describe the plant..." />
                  </div>
                  <div className="sm:col-span-6">
                    <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 mb-1">
                      Image URL (optional)
                    </label>
                    <input type="url" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="https://example.com/plant-image.jpg" />
                    <p className="mt-1 text-xs text-gray-500">
                      Leave blank to use a default image
                    </p>
                  </div>
                  <div className="sm:col-span-3">
                    <label htmlFor="stockQuantity" className="block text-sm font-medium text-gray-700 mb-1">
                      Stock Quantity *
                    </label>
                    <input type="number" id="stockQuantity" name="stockQuantity" value={formData.stockQuantity} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-3 py-2 shadow-sm focus:ring-green-500 focus:border-green-500 sm:text-sm" placeholder="e.g. 10" min="0" required />
                  </div>
                  <div className="sm:col-span-3">
                    <div className="flex items-center h-full">
                      <input type="checkbox" id="available" name="available" checked={formData.available} onChange={handleChange} className="h-5 w-5 text-green-600 focus:ring-green-500 border-gray-300 rounded" />
                      <label htmlFor="available" className="ml-2 block text-sm font-medium text-gray-700">
                        Available for purchase
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button type="button" onClick={() => setActiveTab('inventory')} className="mr-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 py-2 px-4 rounded-md font-medium">
                  Cancel
                </button>
                <button type="submit" disabled={loading} className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-medium flex items-center shadow-sm">
                  {loading ? (
                    <>
                      <LoaderIcon className="animate-spin -ml-1 mr-2 h-5 w-5" />
                      Adding Plant...
                    </>
                  ) : (
                    <>
                      <PlusIcon className="-ml-1 mr-2 h-5 w-5" />
                      Add Plant
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;