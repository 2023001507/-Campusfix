import axios from "axios";
import { useState, useEffect } from "react";
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:4000/api",
  timeout: 12000,
});
api.interceptors.response.use(
  (r) => r.data.data,
  (e) =>
    Promise.reject(
      new Error(
        e.response?.data?.error ||
          "Cannot reach CampusFix. Check the API and try again.",
      ),
    ),
);
export function useData(path) {
  const [state, set] = useState({});
  useEffect(() => {
    let live = true;
    set({});
    api
      .get(path)
      .then((data) => {
        if (live) set({ data });
      })
      .catch((e) => {
        if (live) set({ error: e.message });
      });
    return () => {
      live = false;
    };
  }, [path]);
  return state;
}
