
import { fetchActividades, fetchHoras } from "./fetch.js";
document.addEventListener("DOMContentLoaded", () => {

    const actividadSelect = document.getElementById("actividad");
    const horaSelect = document.getElementById("hora");

    cargarActividades();
    cargarHoras();

    async function cargarActividades() {

        try {
            const actividades = await fetchActividades();

            actividades.forEach(actividad => {

                const opcion = document.createElement("option");

                opcion.value = actividad.id;
                opcion.textContent = actividad.nombre;

                actividadSelect.appendChild(opcion);
            });

        } catch (error) {
            console.error("Error al cargar actividades:", error);
        }
    }

    async function cargarHoras() {

        try {
            const horas = await fetchHoras();

            horas.forEach(hora => {

                const opcion = document.createElement("option");

                opcion.value = hora.id;
                opcion.textContent = hora.nombre;

                horaSelect.appendChild(opcion);
            });

        } catch (error) {
            console.error("Error al cargar horas:", error);
        }
    }

});
