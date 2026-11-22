// Archivo de inicializacion de servidor
import express from "express";
import actividadesRouter from "./actividades/router.js";
import horasRouter from "./horas/router.js"
import playlistsRouter from "./playlist/router.js"

const app = express();
const port = 6767;

app.use("/actividades", actividadesRouter);
app.use("/horas", horasRouter);
app.use("/playlists", playlistsRouter)

app.listen(port, () =>{
    console.log(`Escuchando en el puerto ${port}`);
});

export default app;
