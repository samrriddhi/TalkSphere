const API_BASE =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://127.0.0.1:5000/api");

async function request(path, options = {}) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || `Request failed: ${response.status}`);
  }

  return data;
}

export const api = {
  baseURL: API_BASE,

  request,

  // Authentication
  register: (userData) =>
    request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    }),

  login: (credentials) =>
    request("/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    }),

  getCurrentUser: () => request("/users/me"),

  updateCurrentUser: (patch) =>
    request("/users/me", { method: "PATCH", body: JSON.stringify(patch) }),

  // Lessons
  getLessons: () => request("/lessons"),

  getLessonById: (id) => request(`/lessons/${id}`),

  getProgress: () => request("/progress/me"),
  completeLesson: (id) =>
    request(`/progress/lessons/${id}/complete`, { method: "POST" }),

  // Quizzes
  getQuizzes: () => request("/quizzes"),

  getQuizById: (id) => request(`/quizzes/${id}`),

  submitQuiz: (id, answers) =>
    request(`/quizzes/${id}/submit`, {
      method: "POST",
      body: JSON.stringify({ answers }),
    }),
};
