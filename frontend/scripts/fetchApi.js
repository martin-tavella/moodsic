const apiUrl = "http://localhost:6767";

const fetchActividades = async () => {
  const data = await fetch(`${apiUrl}/actividades`);
  const actividades = await data.json();
  return actividades;
};


console.log(fetchActividades())
