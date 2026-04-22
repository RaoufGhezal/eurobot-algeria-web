import axios, { type AxiosInstance } from "axios";

const baseURL = import.meta.env.VITE_API_URL;

export const api: AxiosInstance = axios.create({
  baseURL,
  withCredentials: true,
});
