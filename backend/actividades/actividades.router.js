/*
Módulo que define las rutas para el manejo de actividades en Moodsic.

*/

import app from "app"

//Harcodeo de actividades antes de conectar la DB
const actividades = []

app.get("/actividades", (req, res) => {
    res.json(actividades)
})