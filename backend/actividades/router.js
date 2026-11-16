/*
Módulo que define las rutas para el manejo de actividades en Moodsic.

*/

import { Router } from "express"

const router = Router();

//Harcodeo de actividades antes de conectar la DB
const actividades = [
  { id: 1, nombre: "Viaje", valence: 0.65, bpm: 110 },
  { id: 2, nombre: "Estudiar", valence: 0.45, bpm: 85 },
  { id: 3, nombre: "Jugar", valence: 0.60, bpm: 135 },
  { id: 4, nombre: "Cocinar", valence: 0.75, bpm: 105 },
  { id: 5, nombre: "Pesas", valence: 0.40, bpm: 125 },
  { id: 6, nombre: "Cardio", valence: 0.75, bpm: 155 },
  { id: 7, nombre: "Fiesta", valence: 0.90, bpm: 128 },
  { id: 8, nombre: "Coding", valence: 0.40, bpm: 115 },
  { id: 9, nombre: "Leer", valence: 0.50, bpm: 70 },
  { id: 10, nombre: "Relax", valence: 0.70, bpm: 75 },
  { id: 11, nombre: "Limpieza", valence: 0.85, bpm: 120 },
  { id: 12, nombre: "Melancolia", valence: 0.20, bpm: 75 }
];

//GET /actividades
router.get("/", (req, res) => {
    res.json(actividades);
})

export default router;