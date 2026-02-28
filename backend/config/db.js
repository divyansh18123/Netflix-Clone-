import mongoose from 'mongoose';
import dotenv from "dotenv"
dotenv.config()

export async function connectToDB(){
    try{
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log("DB connected: ", conn.connection.host)
    }
    catch(e){
        console.log("DB not connected", e.message);
        process.exit(1)
    }
}