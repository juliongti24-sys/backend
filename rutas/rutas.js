import {Router} from 'express';
import { contactanosNuevo, editarContacto, eliminarContacto } from '../bd/contactanosBD.js'; 
import { mostrarContactos } from '../bd/contactanosBD.js'; 
import { buscarNombre, buscarId } from '../bd/contactanosBD.js'; 

const router = Router();

router.get("/", (req, res)=>{
    let nombre = "Micky_Mouse";
    let grupo = "DS01SM-24";
    let desayunos = ["Café", "Tostadas", "Huevos"];
    res.render("index", {nombre, grupo, desayunos} );
});

router.get('/abc/:nombre', (req, res) => {
    let nombre = req.params.nombre;
    res.render('contactanos', {nombre});
});

router.get('/contactos', (req, res) => {
    let nombre = "contacto";
    res.render('contactanos', {nombre});
});

router.post('/contactanos',async (req, res) => {   
    let nombre = req.body.nombre;
    let mensaje = req.body.mensaje;
    console.log(nombre, mensaje);
    contactanosNuevo(req.body);
    const contactosMongo = await mostrarContactos();
    res.render("mostrarContactos", {contactosMongo});
});

/*router.post('/contactanos', (req, res) => {   
    let nombre = req.body.nombre;
    let mensaje = req.body.mensaje;
    console.log(nombre, mensaje);
    contactanosNuevo(req.body);
    res.render('contactanos', {nombre, mensaje});
});*/
router.get('/mostrarContactos', async (req, res) => {
    const contactosMongo = await mostrarContactos();
    res.render("mostrarContactos", {contactosMongo});
});

router.post("/buscar", async(req, res)=>{
    const buscar = req.body.buscar;
    const contactosMongo = await buscarNombre(buscar);
    console.log(contactosMongo);
    res.render("MostrarContactos", {contactosMongo});
});

router.get("/editarContacto/:id", async (req, res)=>{
    const id = req.params.id;
    const contactoMongo = await buscarId(id);
    res.render("editarContacto", {contactoMongo});

});

router.post("/editarContacto", async (req, res)=>{
    const id = req.body.id; 
    const nombre = req.body.nombre; 
    const mensaje = req.body.mensaje;
    console.log(req.body);
    
    const respuesta = await editarContacto(req.body);
    //console.log(respuesta);
    res.redirect("/mostrarContactos");
});


router.get("/eliminarContacto/:id", async (req, res)=>{
    const id = req.params.id;
    const respuesta = await eliminarContacto(id);
    res.redirect("/mostrarContactos");
});
export default router;