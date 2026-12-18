const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error("Cannot connect to the server. Check that the backend is running.");
  }

  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Something went wrong");
  return result;
}

export const getTasks = (params = "") => request(`/tasks${params}`);
export const createTask = (task) => request("/tasks", {
  method: "POST", body: JSON.stringify(task)
});
export const updateTask = (id, updates) => request(`/tasks/${id}`, {
  method: "PATCH", body: JSON.stringify(updates)
});
export const deleteTask = (id) => request(`/tasks/${id}`, { method: "DELETE" });
