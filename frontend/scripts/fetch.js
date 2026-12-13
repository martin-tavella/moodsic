const API_URL = "http://localhost:6767";

const apiGet = async (endpoint) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error al consultar ${endpoint}:`, error);
    throw error;
  }
};

export const createPlaylist = async (nombre, actividad, hora) => {
  try {
    const response = await fetch(`${API_URL}/playlists`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre, actividad, hora })
    });
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json()
  } catch (error) {
    console.error(`Error al consultar ${endpoint}:`, error);
    throw error;
  }
};
export const fetchActividades = () => apiGet("/actividades");
export const fetchHoras = () => apiGet("/horas");
export const fetchPlaylists = () => apiGet("/playlists");
