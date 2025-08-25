import { isAuthenticated } from './auth';

const API_URL = "http://localhost:5000/api/plants";

// Fetch all plants
export const fetchPlants = async () => {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error("Failed to fetch plants");
  return res.json();
};

// Add a new plant - requires authentication
export const addPlant = async (plant) => {
  if (!isAuthenticated()) throw new Error("Authentication required");

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plant),
  });

  if (!res.ok) throw new Error("Failed to add plant");
  return res.json();
};

// Update a plant - requires authentication
export const updatePlant = async (id, plant) => {
  console.log('API - updatePlant called with id:', id, 'and plant:', plant);
  if (!isAuthenticated()) throw new Error("Authentication required");

  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plant),
  });

  if (!res.ok) throw new Error("Failed to update plant");
  return res.json();
};

// Delete a plant - requires authentication
export const deletePlant = async (id) => {
  if (!isAuthenticated()) throw new Error("Authentication required");

  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete plant");
};
