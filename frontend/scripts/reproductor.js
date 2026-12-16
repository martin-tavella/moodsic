const ICONO_PLAY = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
const ICONO_PAUSA = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="5" height="16"/><rect x="14" y="4" width="5" height="16"/></svg>`;

let audioSonando = null;

export function crearTextoCancion(cancion) {
    const texto = `${cancion.titulo} - ${cancion.artista}`;
    const span = document.createElement("span");
    span.classList.add("cancion-texto");
    span.textContent = texto;
    span.title = texto +  `- ${cancion.duracion_seg}s - género: ${cancion.genero}`;
    return span;
}

export function crearBotonPlay(cancion) {
    if (!cancion.preview_url) return null;

    const audio = document.createElement("audio");
    audio.src = cancion.preview_url;
    audio.preload = "none";
    audio.volume = 0.05;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.classList.add("btn-play");
    btn.innerHTML = ICONO_PLAY;

    btn.addEventListener("click", () => {
        if (audio.paused) {
            if (audioSonando) audioSonando.pause();
            audioSonando = audio;
            audio.play();
        } else {
            audio.pause();
        }
    });

    audio.addEventListener("play", () => btn.innerHTML = ICONO_PAUSA);
    audio.addEventListener("pause", () => btn.innerHTML = ICONO_PLAY);
    audio.addEventListener("ended", () => {
        audio.currentTime = 0;
        btn.innerHTML = ICONO_PLAY;
    });

    return btn;
}

export function renderPlaylists(contenedor, playlists, tituloClass = "") {
    contenedor.innerHTML = "";

    if (!Array.isArray(playlists) || playlists.length === 0) {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("playlist-card");

        const mensaje = document.createElement("p");
        mensaje.textContent = "No hay playlists disponibles.";

        tarjeta.appendChild(mensaje);
        contenedor.appendChild(tarjeta);
        return;
    }

    playlists.forEach(playlist => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("playlist-card");

        const titulo = document.createElement("h3");
        if (tituloClass) titulo.classList.add(tituloClass);
        titulo.textContent = playlist.playlist_nombre;
        tarjeta.appendChild(titulo);

        if (Array.isArray(playlist.canciones) && playlist.canciones.length > 0) {
            playlist.canciones.forEach(cancion => {
                const infoCancion = document.createElement("p");
                infoCancion.classList.add("cancion-fila");

                const portada = document.createElement("img");
                portada.classList.add("cancion-portada");
                portada.src = cancion.portada_url || "./assets/default_cover.png";
                portada.alt = "";

                infoCancion.append(portada, crearTextoCancion(cancion));

                const botonPlay = crearBotonPlay(cancion);
                if (botonPlay) infoCancion.appendChild(botonPlay);

                tarjeta.appendChild(infoCancion);
            });
        } else {
            const mensaje = document.createElement("p");
            mensaje.textContent = "No hay canciones disponibles.";
            tarjeta.appendChild(mensaje);
        }

        contenedor.appendChild(tarjeta);
    });
}
