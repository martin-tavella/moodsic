// Archivo de inicializacion de servidor
import express from "express";
import actividadesRouter from "./actividades/router.js";

const app = express();
const port = 6767;

app.use("/actividades", actividadesRouter)

app.listen(port, () =>{
    console.log(`Escuchando en el puerto ${port}`);
});

export default app;