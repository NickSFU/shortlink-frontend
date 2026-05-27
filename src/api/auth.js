import { apiClient } from "./client";

export async function register(data) {
  await apiClient.post("/auth/register", data);
}

export async function login(data) {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
}

export function getUserFromToken() {
  const token = localStorage.getItem("token");

  if (!token) {
    return null;
  }

  try {
    const payloadBase64 = token.split(".")[1];

    if (!payloadBase64) {
      return null;
    }

    const normalizedPayload = payloadBase64
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const payload = JSON.parse(atob(normalizedPayload));

    return {
      email: payload.email || "",
      name: payload.email || "Пользователь",
    };
  } catch {
    return null;
  }
}