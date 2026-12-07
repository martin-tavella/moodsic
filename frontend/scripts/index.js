
import { fetchPlaylists } from "./fetch.js";

const contenedorPlaylists = document.getElementById("contenedorPlaylists");

async function cargarPlaylists() {
    try {
        const playlists = await fetchPlaylists();
        console.log("Playlists:", playlists);
        console.log("Contenedor:", contenedorPlaylists);

        if (playlists.length === 0) {

            const tarjeta = document.createElement("div");
            tarjeta.classList.add("tarjeta");

            const noPlaylistsMsg = document.createElement("p");
            noPlaylistsMsg.textContent = "No hay playlists disponibles.";

            tarjeta.appendChild(noPlaylistsMsg);
            contenedorPlaylists.appendChild(tarjeta);

            return;
        }

        playlists.slice(0, 3).forEach(playlist => {

            const tarjeta = document.createElement("div");
            tarjeta.classList.add("tarjeta");

            const titulo = document.createElement("h3");
            titulo.textContent = playlist.nombre;

            tarjeta.appendChild(titulo);

            const separador = document.createElement("hr");
            tarjeta.appendChild(separador);

            if (Array.isArray(playlist.canciones)) {

                playlist.canciones.forEach(cancion => {

                    const infoCancion = document.createElement("p");

                    infoCancion.textContent =
                        `${cancion.titulo} - ${cancion.artista} - duración ${cancion.duracion} - género: ${cancion.genero}`;

                    tarjeta.appendChild(infoCancion);
                });

            } else {

                const mensaje = document.createElement("p");
                mensaje.textContent = "No hay canciones disponibles.";

                tarjeta.appendChild(mensaje);
            }

            contenedorPlaylists.appendChild(tarjeta);
            console.log("Tarjeta agregada:", tarjeta);

        });

    } catch (error) {
        console.error("Error al cargar las playlists:", error);
    }
}

cargarPlaylists();

