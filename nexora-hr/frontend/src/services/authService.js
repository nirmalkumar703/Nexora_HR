import api from "./api";

export async function login(email, password) {
  const response = await api.post("/auth/login", {
    email,
    password,
  });

  if (response.success && response.data?.token) {
    localStorage.setItem("nexora_token", response.data.token);
    localStorage.setItem(
      "nexora_user",
      JSON.stringify(response.data.user)
    );
  }

  return response;
}

export async function signup(userData) {
  return api.post("/auth/signup", userData);
}

export async function getCurrentUser() {
  return api.get("/auth/me");
}

export function logout() {
  localStorage.removeItem("nexora_token");
  localStorage.removeItem("nexora_user");
}

export function getStoredUser() {
  const user = localStorage.getItem("nexora_user");

  if (!user) {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem("nexora_token"));
}
