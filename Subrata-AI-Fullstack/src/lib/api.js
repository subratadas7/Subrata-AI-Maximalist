const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";

async function supabaseRequest(path, options = {}) {
  const response = await fetch(`${SUPABASE_URL}${path}`, {
    ...options,
    headers: {
      apikey: SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.msg ||
        data.error_description ||
        data.message ||
        "Something went wrong."
    );
  }

  return data;
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong.");
  }

  return data;
}

export const api = {
  signup: async ({ name, email, password }) => {
    const data = await supabaseRequest("/auth/v1/signup", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
        data: {
          name,
        },
      }),
    });

    const user = data.user;

    return {
      message: data.session
        ? "Account created."
        : "Account created. Please check your email if confirmation is required.",
      token: data.session?.access_token || null,
      user: user
        ? {
            id: user.id,
            name: user.user_metadata?.name || name,
            email: user.email,
          }
        : null,
    };
  },

  signin: async ({ email, password }) => {
    const data = await supabaseRequest(
      "/auth/v1/token?grant_type=password",
      {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      }
    );

    const user = data.user;

    return {
      message: "Signed in.",
      token: data.access_token,
      user: {
        id: user.id,
        name: user.user_metadata?.name || "",
        email: user.email,
      },
    };
  },

  me: async () => {
    const token = localStorage.getItem("subrata_token");

    if (!token) {
      throw new Error("Authentication required.");
    }

    const data = await supabaseRequest("/auth/v1/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      user: {
        id: data.id,
        name: data.user_metadata?.name || "",
        email: data.email,
      },
    };
  },

  contact: (payload) =>
    apiRequest("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
