const API_URL = "http://localhost:6767";

document.addEventListener("DOMContentLoaded", () => {

    const actividadSelect = document.getElementById("actividad");
    const horaSelect = document.getElementById("hora");

    cargarActividades();
    cargarHoras();

    async function cargarActividades() {

        try {
            const respuesta = await fetch(`${API_URL}/actividades`);
            const actividades = await respuesta.json();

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
            const respuesta = await fetch(`${API_URL}/horas`);
            const horas = await respuesta.json();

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