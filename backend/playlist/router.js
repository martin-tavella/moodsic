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

router.put("/:id", (req, res) => {
  res.json({
    message: `La playlist ${req.params.id} ha sido rerolleada`
  })
})

router.delete("/:id", (req, res) => {
  res.json({
    message: `La playlist ${req.params.id} fue eliminada exitosamente!``
  })
})

export default router;
