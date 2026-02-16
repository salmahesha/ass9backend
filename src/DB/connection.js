import mongoose from 'mongoose';
import {DB_URL_LOCAL } from '../../config/config.service.js';
export async function TestDBConnection() {
try {
      await mongoose.connect(DB_URL_LOCAL);
        console.log("Database connected successfully");
        
} catch (error) {
    console.log("DataBase failed" , error);
    
}
}