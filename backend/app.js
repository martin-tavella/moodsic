// Archivo de inicializacion de servidor
import express from "express";
import actividadesRouter from "./actividades/router.js";
import horasRouter from "./horas/router.js"
import playlistsRouter from "./playlist/router.js"
import cors from "cors"

const app = express();
const port = 6767;

app.use(express.json())
app.use(cors())

app.use("/actividades", actividadesRouter);
app.use("/horas", horasRouter);
app.use("/playlists", playlistsRouter)

app.listen(port, () =>{
    console.log(`Escuchando en el puerto ${port}`);
});

export default app;
