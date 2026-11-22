/*
Módulo que define las rutas para el manejo de playlist en Moodsic.
*/

import { Router } from "express"

const router = Router();

//GET /playlists
router.get("/", (req, res) => {
    res.json({ message: "No hay playlist disponibles"})
})

export default router;
