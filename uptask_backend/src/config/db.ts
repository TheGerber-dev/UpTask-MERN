import mongoose from 'mongoose';
import colors from "colors";
import {exit} from 'node:process'


export const connectDB = async () => {
    try{
        const connection = await mongoose.connect(process.env.DATABASE_URL)
        const url = `${connection.connection.host}:${connection.connection.port}`
        console.log(colors.cyan.bold(`Connected to ${url}`));
    } catch (error){
        console.log(colors.red.bold('Error connecting to MongoDB'));
        exit(1)
    }
}

// Call this only when your application terminates
export const disconnectFromMongoDB = async () => {
    await mongoose.connection.close();
}