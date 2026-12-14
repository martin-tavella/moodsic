
import { fetchPlaylists } from "./fetch.js";
import { crearBotonPlay, crearTextoCancion } from "./reproductor.js";

const contenedorPlaylists = document.getElementById("contenedorPlaylists");

async function cargarPlaylists() {
    try {
        const playlists = await fetchPlaylists();

        console.log("Playlists:", playlists);

        contenedorPlaylists.innerHTML = "";

        if (!Array.isArray(playlists) || playlists.length === 0) {

            const tarjeta = document.createElement("div");
            tarjeta.classList.add("playlist-card");

            const mensaje = document.createElement("p");
            mensaje.textContent = "No hay playlists disponibles.";

            tarjeta.appendChild(mensaje);
            contenedorPlaylists.appendChild(tarjeta);

            return;
        }

        playlists.forEach(playlist => {

            const tarjeta = document.createElement("div");
            tarjeta.classList.add("playlist-card");

            const titulo = document.createElement("h3");
            titulo.textContent = playlist.playlist_nombre;

            tarjeta.appendChild(titulo);

            if (Array.isArray(playlist.canciones) && playlist.canciones.length > 0) {

                playlist.canciones.forEach(cancion => {

                    const infoCancion = document.createElement("p");
                    const portada = document.createElement("img");
                    portada.classList.add("cancion-portada");
                    portada.src = cancion.portada_url || "./assets/default_cover.png";
                    infoCancion.appendChild(portada)
                    infoCancion.classList.add("cancion-fila");
                    infoCancion.appendChild(crearTextoCancion(cancion));
                    const botonPlay = crearBotonPlay(cancion);
                    if (botonPlay) infoCancion.appendChild(botonPlay);

                    tarjeta.appendChild(infoCancion);
                });

            } else {

                const mensaje = document.createElement("p");
                mensaje.textContent = "No hay canciones disponibles.";

                tarjeta.appendChild(mensaje);
            }

            contenedorPlaylists.appendChild(tarjeta);

        });

    } catch (error) {
        console.error("Error al cargar las playlists:", error);
    }
}

cargarPlaylists();
