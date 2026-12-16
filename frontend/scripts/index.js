import { fetchPlaylists } from "./fetch.js";
import { renderPlaylists } from "./reproductor.js";

const contenedorPlaylists = document.getElementById("contenedorPlaylists");

async function cargarPlaylists() {
    try {
        const playlists = await fetchPlaylists();
        renderPlaylists(contenedorPlaylists, playlists.slice(0, 3), "playlist-titulo");
    } catch (error) {
        console.error("Error al cargar las playlists:", error);
    }
}

cargarPlaylists();
