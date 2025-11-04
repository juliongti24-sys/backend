import Contactanos from "../models/contactanos.js";
export async  function contactanosNuevo({nombre, mensaje}){
    try{
        const contactanosObj = new Contactanos({nombre,mensaje});
        console.log(contactanosObj);
        const respuesta = await contactanosObj.save();
        console.log('Contacto guardado:', respuesta);
    }catch(error){
        console.error('Error al guardar el contacto:', error);
    }
}
export async function mostrarContactos(){
    try{
        const contactosMongo = await Contactanos.find();
        console.log(contactosMongo);
        return contactosMongo;
    }catch(error){
        console.error('Error al obtener los contactos:', error);
        return [];
    }
}

export async function buscarNombre(nombre){
    // try{
        const contactosMongo = await Contactanos.find({nombre});
        return contactosMongo;
    // }catch{
    //     console.error('Error al obtener los contactos:', error);
    //     return [];
    // }
}

export async function buscarId(id){
    const contactoMongo = await Contactanos.findById(id);
    return contactoMongo;

}

export async function editarContacto({id, nombre, mensaje}){
    const respuesta = await Contactanos.findByIdAndUpdate(id, {nombre, mensaje});
    return respuesta;
}

export async function eliminarContacto(id){
    const respuesta = await Contactanos.findByIdAndDelete(id);
    return respuesta;
}