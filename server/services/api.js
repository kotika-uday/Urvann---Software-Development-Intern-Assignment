const API_URL = "http://localhost:5000/api";

export async function getPlants() {
  const res = await fetch(`${API_URL}/plants`);
  return res.json();
}

export async function addPlant(plant) {
  const res = await fetch(`${API_URL}/plants`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plant),
  });
  return res.json();
}

export async function updatePlant(id, plant) {
  const res = await fetch(`${API_URL}/plants/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(plant),
  });
  return res.json();
}

export async function deletePlant(id) {
  const res = await fetch(`${API_URL}/plants/${id}`, { method: "DELETE" });
  return res.json();
}

export async function getUsers() {
  const res = await fetch(`${API_URL}/users`);
  return res.json();
}
