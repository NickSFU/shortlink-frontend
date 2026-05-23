import { apiClient } from "./client";

export async function register(data) {
  await apiClient.post("/auth/register", data);
}

export async function login(data) {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
}