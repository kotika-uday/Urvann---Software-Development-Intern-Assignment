// Search plants by name, category, type, or description
export const searchPlants = (plants, searchTerm) => {
  const term = searchTerm.toLowerCase();
  return plants.filter(
    (plant) =>
      plant.name.toLowerCase().includes(term) ||
      plant.type.toLowerCase().includes(term) ||
      (plant.description && plant.description.toLowerCase().includes(term)) ||
      plant.categories.some((category) =>
        category.toLowerCase().includes(term)
      )
  );
};

// Filter by category
export const filterPlantsByCategory = (plants, category) => {
  return plants.filter((plant) => plant.categories.includes(category));
};

// Filter by type
export const filterPlantsByType = (plants, type) => {
  return plants.filter((plant) => plant.type === type);
};

// Optional: Sort plants (price, name, stock)
export const sortPlants = (plants, sortBy = "name", order = "asc") => {
  const sorted = [...plants].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "stock") return (a.stockQuantity || 0) - (b.stockQuantity || 0);
    return 0;
  });
  return order === "asc" ? sorted : sorted.reverse();
};
