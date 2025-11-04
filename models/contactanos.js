import mongoose from "mongoose";

const contactoSchema = new mongoose.Schema({
    nombre:{
        type: String,
        required: true,
        trim: true, 
        unique: false, // por defecto esta en false
    },
    mensaje: {
        type: String,
        required: true,
        trim: true
    },
    
});
export default mongoose.model('Contactanos', contactoSchema);