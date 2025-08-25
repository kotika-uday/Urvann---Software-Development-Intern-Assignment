import React from "react";
import { TagIcon, CheckIcon, XIcon, InfoIcon } from "lucide-react";

const PlantCard = ({ plant }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={
            plant.imageUrl ||
            "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=300&h=300"
          }
          alt={plant.name}
          className="w-full h-full object-cover"
        />
        {!plant.available && (
          <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 text-xs font-bold">
            OUT OF STOCK
          </div>
        )}
        <div className="absolute top-0 left-0 bg-green-600 text-white px-2 py-1 text-xs font-bold">
          {plant.type}
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          {plant.name}
        </h3>
        <div className="flex items-center mb-2">
          <span className="text-green-600 font-bold">
            ₹{plant.price.toFixed(2)}
          </span>
          <div className="ml-auto flex items-center">
            {plant.available ? (
              <span className="text-green-600 text-sm flex items-center">
                <CheckIcon className="h-4 w-4 mr-1" />
                In Stock
              </span>
            ) : (
              <span className="text-red-600 text-sm flex items-center">
                <XIcon className="h-4 w-4 mr-1" />
                Out of Stock
              </span>
            )}
          </div>
        </div>
        {plant.description && (
          <p className="text-gray-600 text-sm mb-3 flex items-start">
            <InfoIcon className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
            <span>{plant.description}</span>
          </p>
        )}
        <div className="flex flex-wrap gap-1 mt-2">
          {plant.categories.map((category) => (
            <span
              key={category}
              className="inline-flex items-center bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full"
            >
              <TagIcon className="h-3 w-3 mr-1" />
              {category}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlantCard;
