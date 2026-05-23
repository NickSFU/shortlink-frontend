import { apiClient } from "./client";

export async function createShortLink(data) {
  const response = await apiClient.post("/shorten", data);
  return response.data;
}

export async function getMyLinks() {
  const response = await apiClient.get("/my-links");
  return response.data;
}

export async function updateShortLink(oldCode, data) {
  const response = await apiClient.patch(`/links/${oldCode}`, data);
  return response.data;
}

export async function deleteShortLink(code) {
  await apiClient.delete(`/links/${code}`);
}