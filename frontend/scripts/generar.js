import { createPlaylist, fetchActividades, fetchHoras, rerollPlaylist } from "./fetch.js";

document.addEventListener("DOMContentLoaded", () => {
  const actividadContainer = document.getElementById("actividad");
  const horaContainer = document.getElementById("hora");
  const btnConfirmar = document.getElementById("btnConfirmar");
  const btnReroll = document.getElementById("btnReroll");
  const btnEliminar = document.getElementById("btnEliminar");
  const listaCanciones = document.getElementById("listaCanciones");
  const playlistTitulo = document.querySelector(".playlist-gen h2");
  let playlistGenerada = null;

  const seleccion = {
    actividad: null,
    hora: null
  }


  cargarActividades();
  cargarHoras();

  async function cargarActividades() {
    try {
      const actividades = await fetchActividades();

      actividades.forEach(actividad => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.classList.add("pill-btn");
        btn.textContent = actividad.nombre;

        btn.addEventListener("click", () => {
          actividadContainer.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");

          actividadContainer.dataset.selectedId = actividad.id;
          seleccion.actividad = actividad.nombre;
        });

        actividadContainer.appendChild(btn);
      });
    } catch (error) {
      console.error("Error al cargar actividades:", error);
    }
  }

  async function cargarHoras() {
    try {
      const horas = await fetchHoras();
      const horaActual = new Date().getHours();

      horas.forEach(hora => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.classList.add("pill-btn");
        btn.textContent = hora.nombre;

        if (horaActual >= hora.hora_inicio && horaActual <= hora.hora_fin) {
          btn.classList.add("active");
          horaContainer.dataset.selectedId = hora.id;
          seleccion.hora = hora.nombre;
        }

        btn.addEventListener("click", () => {
          horaContainer.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          horaContainer.dataset.selectedId = hora.id;
          seleccion.hora = hora.nombre;
        });

        horaContainer.appendChild(btn);
      });
    } catch (error) {
      console.error("Error al cargar horas:", error);
    }
  }

  function renderPlaylist(playlist) {
    listaCanciones.innerHTML = "";

    if (!playlist) {
      playlistTitulo.textContent = "Playlist";
      btnReroll.hidden = true;
      btnEliminar.hidden = true;
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "Seleccioná una actividad y un horario para descubrir música.";
      listaCanciones.appendChild(li);
      return;
    }

    playlistTitulo.textContent = playlist.nombre || "Playlist";
    btnReroll.hidden = false;
    btnEliminar.hidden = false;

    if (!Array.isArray(playlist.canciones) || playlist.canciones.length === 0) {
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "No se encontraron canciones para esta selección.";
      listaCanciones.appendChild(li);
      return;
    }

    playlist.canciones.forEach(cancion => {
      const li = document.createElement("li");
      li.textContent = `${cancion.titulo} - ${cancion.artista} - duración ${cancion.duracion} - género: ${cancion.genero}`;
      listaCanciones.appendChild(li);
    });
  }

  btnConfirmar.addEventListener("click", async () => {
    const nombre = document.getElementById("nombrePlaylist").value.trim();
    if (!seleccion.hora || !seleccion.actividad || !nombre) {
      alert("Elige un nombre, actividad y hora para tu playlist");
      return;
    }
    try {
      const { playlist } = await createPlaylist(nombre, seleccion.actividad, seleccion.hora);
      console.log("Respuesta createPlaylist:", playlist);
      playlistGenerada = playlist;
      console.log(playlistGenerada.id)
      renderPlaylist(playlistGenerada);
    } catch (error) {
      console.error("Error al crear la playlist:", error);
      listaCanciones.innerHTML = "";
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "Error al generar la playlist. Revisá la consola para más detalles.";
      listaCanciones.appendChild(li);
    }
  })

  btnReroll.addEventListener("click", async () => {
    const nombre = document.getElementById("nombrePlaylist").value.trim();
    try {
      const { playlist } = await rerollPlaylist(nombre, seleccion.actividad, seleccion.hora, playlistGenerada.id);
      playlistGenerada = playlist
      renderPlaylist(playlistGenerada);
    } catch (error) {
      console.error("Error al crear la playlist:", error);
      listaCanciones.innerHTML = "";
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "Error al generar la playlist. Revisá la consola para más detalles.";
      listaCanciones.appendChild(li);
    }
  })
})
