import { AUTH_API } from "../../config/api";

const BASE_URL = `${AUTH_API}/category`;

async function request(url, options = {}) {
  const isFormData = options.body instanceof FormData;

  const response = await fetch(url, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body && !isFormData
        ? { "Content-Type": "application/json" }
        : {}),
      ...options.headers,
    },
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(result.message || "Category API failed");
  }

  return result;
}

export const categoryApi = {
  getAll: () =>
    request(`${BASE_URL}/get-all`),

  getById: (id) =>
    request(`${BASE_URL}/getById/${id}`),

  create: (formData) =>
    request(`${BASE_URL}/create-category`, {
      method: "POST",
      body: formData,
    }),

  update: (id, formData) =>
    request(`${BASE_URL}/update/${id}`, {
      method: "PATCH",
      body: formData,
    }),

  remove: (id) =>
    request(`${BASE_URL}/delete/${id}`, {
      method: "DELETE",
    }),
};