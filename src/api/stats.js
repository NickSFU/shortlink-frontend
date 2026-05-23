import { apiClient } from "./client";

export async function getLinkStats(code) {
  const response = await apiClient.get(`/stats/${code}`);
  return response.data;
}