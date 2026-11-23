const apiUrl = "http://localhost:6767";

const fetchActividades = async () => {
  const data = await fetch(`${apiUrl}/actividades`);
  const actividades = await data.json();
  return actividades;
};

const fetchHoras = async () => {
  const data = await fetch(`${apiUrl}/horas`);
  const horas = await data.json();
  return horas;
};

const fetchPlaylists = async () => {
  const data = await fetch(`${apiUrl}/playlists`);
  const playlists = await data.json();
  return playlists;
};
