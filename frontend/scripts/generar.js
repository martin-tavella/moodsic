import { createPlaylist, deletePlaylist, fetchActividades, fetchHoras, rerollPlaylist } from "./fetch.js";
import { crearBotonPlay, crearTextoCancion } from "./reproductor.js";

document.addEventListener("DOMContentLoaded", () => {
  const actividadContainer = document.getElementById("actividad");
  const horaContainer = document.getElementById("hora");
  const btnConfirmar = document.getElementById("btnConfirmar");
  const btnReroll = document.getElementById("btnReroll");
  const btnEliminar = document.getElementById("btnEliminar");
  const nombreInput = document.getElementById("nombrePlaylist");
  const listaCanciones = document.getElementById("listaCanciones");
  const playlistTitulo = document.querySelector(".playlist-gen h2");
  const VALENCE_MODOS = [
    { valor: 0.05, nombre: "Preciso" },
    { valor: 0.09, nombre: "Variado" },
    { valor: 0.15, nombre: "Experimental" }
  ];
  const precisionSlider = document.getElementById("precisionSlider");
  const precisionLabel = document.getElementById("precisionLabel");
  const actualizarPrecision = () => {
    precisionLabel.textContent = VALENCE_MODOS[Number(precisionSlider.value)].nombre;
  };
  precisionSlider.addEventListener("input", actualizarPrecision);
  precisionSlider.addEventListener("change", actualizarPrecision);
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

  function setInputsBloqueados(bloqueado) {
    nombreInput.disabled = bloqueado;
    btnConfirmar.disabled = bloqueado;
    precisionSlider.disabled = bloqueado;
    actividadContainer.querySelectorAll(".pill-btn").forEach(b => {
      b.disabled = bloqueado;
    });
    horaContainer.querySelectorAll(".pill-btn").forEach(b => {
      b.disabled = bloqueado;
    });
  }

  function renderPlaylist(playlist) {
    listaCanciones.innerHTML = "";

    if (!playlist) {
      playlistTitulo.textContent = "Playlist";
      btnReroll.hidden = true;
      btnEliminar.hidden = true;
      setInputsBloqueados(false);
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "Seleccioná una actividad y un horario para descubrir música.";
      listaCanciones.appendChild(li);
      return;
    }

    playlistTitulo.textContent = playlist.nombre || "Playlist";
    btnReroll.hidden = false;
    btnEliminar.hidden = false;
    setInputsBloqueados(true);

    if (!Array.isArray(playlist.canciones) || playlist.canciones.length === 0) {
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "No se encontraron canciones para esta selección.";
      listaCanciones.appendChild(li);
      return;
    }

    playlist.canciones.forEach(cancion => {
      const li = document.createElement("li");
      const portada = document.createElement("img");
      portada.classList.add("cancion-portada");
      portada.style.backgroundColor = "black"
      portada.src = cancion.portada_url || "./assets/default_cover.png";
      li.appendChild(portada)
      li.classList.add("cancion-fila");
      li.appendChild(crearTextoCancion(cancion));
      const botonPlay = crearBotonPlay(cancion);
      if (botonPlay) li.appendChild(botonPlay);
      listaCanciones.appendChild(li);
    });
  }

  btnConfirmar.addEventListener("click", async () => {
    if (nombreInput.value.length >= 50) {
      alert("El nombre de la playlist tiene que ser menos a 50 caracteres.");
      return;
    }
    const nombre = nombreInput.value.trim();
    if (!seleccion.hora || !seleccion.actividad) {
      alert("Elige una actividad y hora para tu playlist");
      return;
    }
    try {
      const valenceRange = VALENCE_MODOS[Number(precisionSlider.value)]?.valor ?? 0.05;
      const { playlist } = await createPlaylist(nombre, seleccion.actividad, seleccion.hora, valenceRange);
      playlistGenerada = playlist;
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
    const nombre = nombreInput.value.trim();
    try {
      const valenceRange = VALENCE_MODOS[Number(precisionSlider.value)]?.valor ?? 0.05;
      const { playlist } = await rerollPlaylist(nombre, seleccion.actividad, seleccion.hora, playlistGenerada.id, valenceRange);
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
  });

  btnEliminar.addEventListener("click", async () => {
    if (!playlistGenerada?.id) return;

    try {
      await deletePlaylist(playlistGenerada.id);
      playlistGenerada = null;
      renderPlaylist(null);

      nombreInput.value = "";
      precisionSlider.value = "0";
      precisionLabel.textContent = VALENCE_MODOS[0].nombre;
      actividadContainer.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
      horaContainer.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
      delete actividadContainer.dataset.selectedId;
      delete horaContainer.dataset.selectedId;
      seleccion.actividad = null;
      seleccion.hora = null;
    } catch (error) {
      console.error("Error al eliminar la playlist:", error);
      listaCanciones.innerHTML = "";
      const li = document.createElement("li");
      li.classList.add("element-1");
      li.textContent = "Error al eliminar la playlist. Revisá la consola para más detalles.";
      listaCanciones.appendChild(li);
    }
  });
})
