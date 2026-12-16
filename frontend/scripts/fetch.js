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

export const fetchPlaylist = async (nombre, actividad, hora, method, id, valenceRange) => {
  let endpoint;
  if (method == "POST") {
    endpoint = `${API_URL}/playlists`
  } else {
    endpoint = `${API_URL}/playlists/${id}`
  }

  try {
    const response = await fetch(endpoint, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ nombre, actividad, hora, valenceRange })
    });
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json()
  } catch (error) {
    console.error("Error al consultar /playlists:", error);
    throw error;
  }
};

export const deletePlaylist = async (id) => {
  try {
    const response = await fetch(`${API_URL}/playlists/${id}`, {
      method: "DELETE"
    })
    if (!response.ok) {
      throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
    }
  } catch (error) {
    console.error("Error al consultar /playlists:", error);
    throw error;
  }
}


export const fetchActividades = () => apiGet("/actividades");
export const fetchHoras = () => apiGet("/horas");
export const fetchPlaylists = () => apiGet("/playlists");
export const createPlaylist = (nombre, actividad, hora, valenceRange) => fetchPlaylist(nombre, actividad, hora, "POST", null, valenceRange);
export const rerollPlaylist = (nombre, actividad, hora, id, valenceRange) => fetchPlaylist(nombre, actividad, hora, "PUT", id, valenceRange);
