import React, { useEffect, useState } from 'react';
import { SearchIcon, FilterIcon, LoaderIcon } from 'lucide-react';
import PlantGrid from '../components/PlantGrid';
import { fetchPlants } from '../services/api'; // API-based service
import { searchPlants, filterPlantsByCategory } from '../services/searchHelpers'; // client-side filtering

const Catalog = () => {
  const [plants, setPlants] = useState([]);
  const [filteredPlants, setFilteredPlants] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadPlants = async () => {
      try {
        setLoading(true);
        const data = await fetchPlants(); // pulls from MongoDB
        setPlants(data);
        setFilteredPlants(data);

        // Extract unique categories
        const allCategories = data.flatMap(plant => plant.categories || []);
        const uniqueCategories = [...new Set(allCategories)];
        setCategories(uniqueCategories);

        setLoading(false);
      } catch (err) {
        setError('Failed to load plants. Please try again later.');
        setLoading(false);
      }
    };
    loadPlants();
  }, []);

  useEffect(() => {
    let result = plants;
    if (searchTerm) {
      result = searchPlants(plants, searchTerm);
    }
    if (selectedCategory) {
      result = filterPlantsByCategory(result, selectedCategory);
    }
    setFilteredPlants(result);
  }, [searchTerm, selectedCategory, plants]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <LoaderIcon className="animate-spin h-12 w-12 text-green-600 mb-4" />
        <p className="text-lg text-gray-600">Loading plants...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded shadow-md">
        <p className="font-bold">Error</p>
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-2 bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Plant Catalog</h1>
        <p className="text-gray-600">
          Browse our collection of beautiful plants for your home and garden
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <SearchIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search plants by name or category..."
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="w-full md:w-64 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FilterIcon className="h-5 w-5 text-gray-400" />
          </div>
          <select
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 appearance-none"
            value={selectedCategory}
            onChange={handleCategoryChange}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Plant Grid */}
      {filteredPlants.length === 0 ? (
        <div className="text-center py-12 bg-gray-100 rounded-lg">
          <p className="text-gray-600 text-lg">
            No plants found matching your search criteria.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('');
            }}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <p className="mb-4 text-gray-600">{filteredPlants.length} plants found</p>
          <PlantGrid plants={filteredPlants} />
        </>
      )}
    </div>
  );
};

export default Catalog;
