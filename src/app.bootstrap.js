import express from "express";
import { SERVER_PORT,NODE_ENV } from "../config/config.service.js";
import  {TestDBConnection}  from "./DB/connection.js";
import {globalErrHandling } from "./Common/response/response.js";
import { authRouter } from "./modules/auth/auth.controller.js";
import { noteRouter } from "./modules/notes/note.controller.js";



export default async function Bootstrap(){
    const app = express();
    const port = SERVER_PORT;
    app.use(express.json());
    await TestDBConnection();
    app.use("/users" , authRouter);
    app.use("/notes" , noteRouter);
    app.use(globalErrHandling);
    app.listen(port , ()=>{
        console.log(`server run on port :${port}`);
        
    })
}
