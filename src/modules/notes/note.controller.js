import express from "express";
import * as noteService from "./note.service.js";
import { successResponse } from "../../Common/response/response.js";

export const noteRouter = express.Router();
noteRouter.post("/" , async (req , res )=>{
    const result =await noteService.createNote(req.headers , req.body);
    return successResponse({res:res , statusCode:201 , data:result , msg:"Note Created"});
});
noteRouter.patch("/all" , async (req , res )=>{
    const result =await noteService.updateAllNote(req.headers , req.body);
    return successResponse({res:res , statusCode:200 , data:result , msg:"All Notes Updated"});
});
noteRouter.patch("/:noteId" , async (req , res )=>{
    const result =await noteService.updateNote(req.headers , req.body , req.params);
    return successResponse({res:res , statusCode:200 , data:result , msg:"Updated"});
});
noteRouter.delete("/:noteId" , async (req , res )=>{
    const result =await noteService.deleteNote(req.headers ,req.params);
    return successResponse({res:res , statusCode:200 , data:result , msg:"note deleted successfully"});
});
noteRouter.get("/paginate-sort" , async (req , res )=>{
    const result =await noteService.retrieveNotes(req.headers ,req.query);
    return successResponse({res:res , statusCode:200 , data:result});
});
noteRouter.get("/note-with-user", async (req, res) => {
    const result = await noteService.getNotesWithUser(req.headers);

    return successResponse({
        res,
        statusCode: 200,
        data: result
    });
});

noteRouter.get("/note-by-content" , async (req , res )=>{
    const result =await noteService.getNoteByContent(req.headers ,req.query);
    return successResponse({res:res , statusCode:200 , data:result});
});
noteRouter.delete("/", async (req, res) => {
    const result = await noteService.deleteAllNotes(req.headers);

    return successResponse({
        res,
        statusCode: 200,
        data: result
    });
});

noteRouter.get("/:id" , async (req , res )=>{
    const result =await noteService.getNoteById(req.headers ,req.params);
    return successResponse({res:res , statusCode:200 , data:result});
});
