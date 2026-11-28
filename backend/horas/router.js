/*
Módulo que define las rutas para el manejo de horas del dia en Moodsic.
*/

import { Router } from "express"
import pool from "../db/pool.js";
import { HORAS_QUERIES } from "../db/queries/horasQueries.js";

const router = Router();

//GET /horas
router.get("/", async (req, res) => {
  const results = await pool.query(HORAS_QUERIES.GET_HORAS);
  res.json(results.rows);
});

export default router;
