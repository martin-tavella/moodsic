/*
Módulo que define las rutas para el manejo de playlist en Moodsic.
*/

import { Router } from "express";
import pool from "../db/pool.js";
import { PLAYLISTS_QUERIES } from "../db/queries/playlistsQueries.js";
import { getRandomPlaylists } from "./service.playlist.js"
const router = Router();

//GET /playlists
router.get("/", async (req, res) => {
  const results = await getRandomPlaylists();
  if (!results) {
    res.sendStatus(404).json({ message: "¡No hay playlists generadas actualmente!" })
  };
  res.json(results)
});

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

export default router
