import { fetchActividades, fetchHoras } from "./fetch.js";

document.addEventListener("DOMContentLoaded", () => {
    const actividadContainer = document.getElementById("actividad");
    const horaContainer = document.getElementById("hora");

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
                }

                btn.addEventListener("click", () => {
                    horaContainer.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
                    btn.classList.add("active");
                    horaContainer.dataset.selectedId = hora.id;
                });

                horaContainer.appendChild(btn);
            });
        } catch (error) {
            console.error("Error al cargar horas:", error);
        }
    }
});