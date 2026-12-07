/*
Módulo que define las rutas para el manejo de playlist en Moodsic.
*/

import { Router } from "express";
import { getGeneratedPlaylists, createPlaylist, getPlaylistById } from "./service.playlist.js"
const router = Router();

//GET /playlists
router.get("/", async (req, res) => {
  const results = await getGeneratedPlaylists();
  if (!results) {
    res.status(404).json({ message: "¡No hay playlists generadas actualmente!" })
    return
  };
  res.json(results);
});

router.post("/", async (req, res) => {
  const { actividad, hora } = req.body;
  const playlistId = await createPlaylist(actividad, hora);
  if (!playlistId) {
    res.status(400).json({ message: "No se ha podido crear la playlist." })
    return
  }
  const playlist = await getPlaylistById(playlistId);
  res.status(201).json({
    playlist,
    message: `La playlist fue creada exitosamente!`
  })
})

router.put("/:id", (req, res) => {
  res.json({
    message: `La playlist ${req.params.id} ha sido rerolleada`
  })
})

router.delete("/:id", (req, res) => {
  res.json({
    message: `La playlist ${req.params.id} fue eliminada exitosamente!`
  })
})

export default router;
