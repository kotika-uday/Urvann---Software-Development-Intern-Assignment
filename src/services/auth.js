const API_URL = "http://localhost:5000/api/users"; 

// Login user (real API call)
export const loginUser = async (username, password) => {
  try {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) return null;

    const data = await res.json();
    // Store JWT or session token
    localStorage.setItem("auth_token", data.token);
    localStorage.setItem("user_data", JSON.stringify(data.user));
    return data.user;
  } catch (error) {
    console.error("Login failed", error);
    return null;
  }
};

export const logoutUser = () => {
  localStorage.removeItem("auth_token");
  localStorage.removeItem("user_data");
};

export const isAuthenticated = () => {
  return localStorage.getItem("auth_token") !== null;
};

export const getCurrentUser = () => {
  const userData = localStorage.getItem("user_data");
  return userData ? JSON.parse(userData) : null;
};
