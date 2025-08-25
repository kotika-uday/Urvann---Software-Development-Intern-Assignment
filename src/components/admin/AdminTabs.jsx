// components/AdminTabs.js
import React from 'react';
import { LayoutGridIcon, PlusIcon } from 'lucide-react';

const AdminTabs = ({ activeTab, setActiveTab }) => {
  return (
    <div className="flex border-b border-gray-200">
      <TabButton
        icon={<LayoutGridIcon className="h-5 w-5 mr-2" />}
        label="Inventory"
        isActive={activeTab === 'inventory'}
        onClick={() => setActiveTab('inventory')}
      />
      <TabButton
        icon={<PlusIcon className="h-5 w-5 mr-2" />}
        label="Add New Plant"
        isActive={activeTab === 'add'}
        onClick={() => setActiveTab('add')}
      />
    </div>
  );
};

const TabButton = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-1 py-4 px-6 font-medium text-sm inline-flex items-center justify-center ${
      isActive
        ? 'bg-white text-green-600 border-b-2 border-green-600'
        : 'text-gray-500 hover:text-gray-700 bg-gray-50'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default AdminTabs;