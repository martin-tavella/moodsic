import { fetchActividades } from "./fetchApi";

const consolear = async () => {
  const actividades = await fetchActividades();
  console.log(actividades)
}
