
const API_BASE_URL = "https://machinecare-backend.onrender.com";

async function request(endpoint, options = {}) {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers
      },
      ...options
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        data?.detail || `Request failed: ${response.status}`
      );
    }

    return data;
  } catch (error) {
    console.error(`API error at ${endpoint}:`, error);
    throw error;
  }
}

export const api = {
  health: () => request("/health"),

  getErrors: () => request("/errors/"),
  getError: (id) => request(`/errors/${encodeURIComponent(id)}`),

  getComponents: () => request("/components/"),
  getComponent: (id) =>
    request(`/components/${encodeURIComponent(id)}`),

  getGuides: () => request("/troubleshooting/"),
  getGuide: (id) =>
    request(`/troubleshooting/${encodeURIComponent(id)}`),
  getGuideByError: (id) =>
    request(`/troubleshooting/error/${encodeURIComponent(id)}`),

  getStartupWorkflow: () => request("/workflows/startup"),
  getShutdownWorkflow: () => request("/workflows/shutdown"),

  getIncidents: () => request("/incidents/"),
  getIncident: (id) =>
    request(`/incidents/${encodeURIComponent(id)}`),

  createIncident: (payload) =>
    request("/incidents/", {
      method: "POST",
      body: JSON.stringify(payload)
    }),

  updateIncident: (id, payload) =>
    request(`/incidents/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(payload)
    }),

  getIncidentsByStatus: (status) =>
    request(`/incidents/status/${encodeURIComponent(status)}`),

  getIncidentSummary: () =>
    request("/incidents/dashboard/summary")
};
