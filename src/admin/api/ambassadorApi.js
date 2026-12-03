
import { AUTH_API } from "../../config/api";

const BASE_URL = `${AUTH_API}/ambassador`;


async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body
        ? { "Content-Type": "application/json" }
        : {}),
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    console.error("Backend error response:", result);

    const error = new Error(
      result.message || "Ambassador API failed"
    );

    error.details = result.errors || [];

    throw error;
  }

  return result;
}


export const ambassadorApi = {
  getAll: () => request(`${BASE_URL}/get-all`),

  getById: (id) => request(`${BASE_URL}/get-by/${id}`),

  create: (data) =>
    request(`${BASE_URL}/create`, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`${BASE_URL}/update/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),

  remove: (id) =>
    request(`${BASE_URL}/delete/${id}`, {
      method: "DELETE",
    }),
};
