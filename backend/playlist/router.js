/*
Módulo que define las rutas para el manejo de playlist en Moodsic.
*/

import { Router } from "express";
import pool from "../db/pool.js";
import { PLAYLISTS_QUERIES } from "../db/queries/playlistsQueries.js";

const router = Router();

//GET /playlists
router.get("/", async (req, res) => {
  const results = await pool.query(PLAYLISTS_QUERIES.GET_PLAYLISTS);
  res.json(results.rows);
})

router.post("/", (req, res) => {
  res.json({
    message: `${req.body} fue creado exitosamente!`
  })
})

export default router;
