import express from 'express';
import rutas from './rutas/rutas.js';
import ejs from 'ejs';

import {conectar} from './bd/bd.js';;

async function conexionBD(){
    await conectar();
}

const app = express();
conexionBD();
app.use(express.urlencoded({extended: true}));

app.set("view engine", "ejs");
app.use("/", rutas);

app.set("views");

const PORT = process.env.PORT || 3000;

app.use((req, res, next)=>{
    res.status(404).render("404");
});

app.listen(PORT, ()=>{
    console.log("Server on port ");
});