// Archivo de inicializacion de servidor
import express from "express"

const app = express();
const port = 6767;

app.listen(port, ()=>{
    console.log(`Escuchando en el puerto ${port}`);
});

export default app;