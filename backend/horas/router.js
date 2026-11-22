/*
Módulo que define las rutas para el manejo de horas del dia en Moodsic.
*/

import { Router } from "express"

const router = Router();

//Harcodeo de horas del dia antes de conectar la DB.
const horasDelDia = [
  { id: 1, nombre: "Mañana", valence_mod: 0.10, bpm_mod: 5, hora_inicio: 6, hora_fin: 11 },
  { id: 2, nombre: "Tarde", valence_mod: 0.05, bpm_mod: 10, hora_inicio: 12, hora_fin: 18 },
  { id: 3, nombre: "Noche", valence_mod: -0.05, bpm_mod: -5, hora_inicio: 19, hora_fin: 23 },
  { id: 4, nombre: "Madrugada", valence_mod: -0.15, bpm_mod: -15, hora_inicio: 0, hora_fin: 5 }
];

//GET /horas
router.get("/", (req, res) => {
    res.json(horasDelDia);
})

export default router;