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
