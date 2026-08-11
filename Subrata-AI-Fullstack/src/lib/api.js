const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

export const api = {
  signup: (payload) =>
    request("/auth/signup", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  signin: (payload) =>
    request("/auth/signin", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  me: () =>
    request("/me", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("subrata_token") || ""}`
      }
    }),

  contact: (payload) =>
    request("/contact", {
      method: "POST",
      body: JSON.stringify(payload)
    })
};
