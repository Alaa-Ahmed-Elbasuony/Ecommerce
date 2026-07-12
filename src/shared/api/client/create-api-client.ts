import axios, { type AxiosInstance } from "axios";

import { API_TIMEOUT_MS } from "@/shared/constants/app";

export function createApiClient(baseURL: string): AxiosInstance {
  return axios.create({
    baseURL,
    timeout: API_TIMEOUT_MS,
    withCredentials: true,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  });
}
