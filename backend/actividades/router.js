/*
Módulo que define las rutas para el manejo de actividades en Moodsic.
*/

import { Router } from "express"
import pool from "../db/pool.js";
import { ACT_QUERIES } from "../db/queries/actividadesQueries.js";

const router = Router();

//GET /actividades
router.get("/", async (req, res) => {
  const results = await pool.query(ACT_QUERIES.GET_ACTS);
  res.json(results.rows);
})

export default router;
