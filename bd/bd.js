import mongoose from 'mongoose';
import "dotenv/config";
export async function conectar(){
    try{        
        const conexion = await  mongoose.connect(process.env.URL_MONGO);
        console.log('Conexión a la base de datos exitosa');
    }   
    catch(error){
        console.error('Error al conectar a la base de datos:', error);
    }
}


    //CUANDO NOS CONECTAMOS EN LOCAL
    // const conection = await mongoose.connec("mongodb://localhost:27017/mi_basededatos", {
    //     useNewUrlParser: true,
    //     useUnifiedTopology: true,
    // });

//mongodb+srv://juliongti24_db_user:<db_password>@cluster0.m6ycnke.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
