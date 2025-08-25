// components/InventoryTab.js
import React from 'react';
import { SearchIcon, ChevronDownIcon, PlusIcon, PackageIcon } from 'lucide-react';
import InventoryTable from './InventoryTable';

const InventoryTab = ({
  plants,
  loadingInventory,
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  availableOnly,
  setAvailableOnly,
  setActiveTab,
  editingPlant,
  setEditingPlant,
  editFormData,
  setEditFormData,
  handleEditChange,
  handleSaveEdit,
  handleDelete,
  loading
}) => {
  const plantTypes = [...new Set(plants.map(plant => plant.type))];
  const filteredPlants = plants.filter(plant => {
    const matchesSearch =
      plant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      plant.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType ? plant.type === filterType : true;
    const matchesAvailability = availableOnly ? plant.available : true;
    return matchesSearch && matchesType && matchesAvailability;
  });

  return (
    <div className="p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="flex flex-wrap gap-2">
          <TypeFilter 
            filterType={filterType} 
            setFilterType={setFilterType} 
            plantTypes={plantTypes} 
          />
          <AvailabilityFilter 
            availableOnly={availableOnly} 
            setAvailableOnly={setAvailableOnly} 
          />
          <AddPlantButton setActiveTab={setActiveTab} />
        </div>
      </div>

      {loadingInventory ? (
        <LoadingSpinner />
      ) : filteredPlants.length === 0 ? (
        <EmptyState plants={plants} setActiveTab={setActiveTab} />
      ) : (
        <InventoryTable
          plants={filteredPlants}
          editingPlant={editingPlant}
          editFormData={editFormData}
          handleEditChange={handleEditChange}
          handleSaveEdit={handleSaveEdit}
          handleDelete={handleDelete}
          setEditingPlant={setEditingPlant}
          loading={loading}
        />
      )}
    </div>
  );
};

const SearchBar = ({ searchTerm, setSearchTerm }) => (
  <div className="relative flex-1">
    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <SearchIcon className="h-5 w-5 text-gray-400" />
    </div>
    <input
      type="text"
      placeholder="Search plants..."
      className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </div>
);

const TypeFilter = ({ filterType, setFilterType, plantTypes }) => (
  <div className="relative">
    <select
      className="appearance-none bg-white border border-gray-300 rounded-md pl-3 pr-8 py-2 text-sm focus:ring-green-500 focus:border-green-500"
      value={filterType || ''}
      onChange={(e) => setFilterType(e.target.value || null)}
    >
      <option value="">All Types</option>
      {plantTypes.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
      <ChevronDownIcon className="h-4 w-4 text-gray-500" />
    </div>
  </div>
);

const AvailabilityFilter = ({ availableOnly, setAvailableOnly }) => (
  <div className="flex items-center">
    <input
      type="checkbox"
      id="availableOnly"
      checked={availableOnly}
      onChange={() => setAvailableOnly(!availableOnly)}
      className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
    />
    <label htmlFor="availableOnly" className="ml-2 text-sm text-gray-700">
      In Stock Only
    </label>
  </div>
);

const AddPlantButton = ({ setActiveTab }) => (
  <button
    onClick={() => setActiveTab('add')}
    className="bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-md font-medium flex items-center text-sm ml-auto"
  >
    <PlusIcon className="h-4 w-4 mr-1" />
    Add Plant
  </button>
);

const LoadingSpinner = () => (
  <div className="flex justify-center py-8">
    <LoaderIcon className="animate-spin h-8 w-8 text-green-600" />
  </div>
);

const EmptyState = ({ plants, setActiveTab }) => (
  <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
    <PackageIcon className="h-12 w-12 mx-auto mb-3 text-gray-400" />
    <p className="text-lg font-medium">No plants found</p>
    <p className="text-sm text-gray-500 mb-4">
      {plants.length === 0
        ? 'Your inventory is empty.'
        : 'No plants match your search criteria.'}
    </p>
    <button
      onClick={() => {
        setSearchTerm('');
        setFilterType(null);
        setAvailableOnly(false);
        if (plants.length === 0) {
          setActiveTab('add');
        }
      }}
      className="mt-2 text-green-600 hover:text-green-700 font-medium"
    >
      {plants.length === 0 ? 'Add your first plant' : 'Clear filters'}
    </button>
  </div>
);

export default InventoryTab;