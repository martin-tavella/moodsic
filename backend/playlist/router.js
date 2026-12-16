/*
Módulo que define las rutas para el manejo de playlist en Moodsic.
*/

import { Router } from "express";
import { getGeneratedPlaylists, createPlaylist, getPlaylistById, rerollPlaylist, deletePlaylist } from "./service.playlist.js"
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
  const { actividad, hora, nombre, valenceRange } = req.body;
  if (nombre.length >= 50 || !nombre.trim()) {
    res.status(400).json({ error: "El nombre debe ser menor a 50 caracteres." })
    return
  }
  const playlistId = await createPlaylist(actividad, hora, nombre, valenceRange);
  if (!playlistId) {
    res.status(400).json({ error: "No se ha podido crear la playlist." })
    return
  }
  const playlist = await getPlaylistById(playlistId);
  res.status(201).json({
    playlist,
    message: `La playlist fue creada exitosamente!`
  })
})

router.put("/:id", async (req, res) => {
  const { actividad, hora, valenceRange } = req.body;
  const id = req.params.id;
  if (nombre.length >= 50 || !nombre.trim()) {
    res.status(400).json({ error: "El nombre debe ser menor a 50 caracteres." })
    return
  }
  const playlistId = await rerollPlaylist(actividad, hora, id, valenceRange);
  if (!playlistId) {
      res.status(400).json({ message: "No se ha podido rerollear la playlist." })
      return
  }
  const playlist = await getPlaylistById(playlistId);
  res.status(200).json({
    playlist,
    message: `La playlist fue rerolleada exitosamente!`
  })
})

router.delete("/:id", async (req, res) => {
  const id = req.params.id;
  const result = await deletePlaylist(id);
  if (!result) {
    res.status(400).json({ error: "No se pudo borrar la playlist" });
    return;
  };
  res.status(200).json({
    message: `La playlist ${req.params.id} fue eliminada exitosamente!`
  })
})

export default router;
