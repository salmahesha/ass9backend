import jwt, { decode } from "jsonwebtoken";
import noteModel from "../../DB/models/notes.model.js";
import { notFoundException } from "../../Common/response/response.js";

export async function createNote(header , bodyData){
    const {title , content} =bodyData;
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.create({ userId:decodeToken.userId , title:title ,content:content});
    return note;
}
export async function updateNote(header , bodyData , params){
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.findOne({_id:params.noteId});
    if(!note){notFoundException("Note Not Found");}
    if(decodeToken.userId !== note.userId.toString()){notFoundException("You Are Not The Owner");}
    const updateNote = await noteModel.findByIdAndUpdate({_id:params.noteId}, {$set:bodyData});

    return updateNote;
}
export async function updateAllNote(header , bodyData){
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.updateMany({userId:decodeToken.userId} , {$set:bodyData});
    if(note.matchedCount === 0){notFoundException("Not Found Note")}
    const updateNotes = await noteModel.find({ userId: decodeToken.userId });

    return updateNotes;
}
export async function deleteNote(header , params){
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.findOne({_id:params.noteId});
    if(!note){notFoundException("Note Not Found");}
    if(decodeToken.userId !== note.userId.toString()){notFoundException("You Are Not The Owner");}
    const updateNote = await noteModel.findByIdAndDelete({_id:params.noteId});

    return updateNote;
}
export async function retrieveNotes(header , query){
    const {page , limit} = query
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.find({userId:decodeToken.userId}).sort({createdAt:1}).skip(page).limit(limit);
    if(note.matchedCount === 0){notFoundException("Not Found Note")}

    return note;
}
export async function getNoteById(header , params){
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.findOne({_id:params.id});
    if(!note){notFoundException("Note Not Found");}
    if(decodeToken.userId !== note.userId.toString()){notFoundException("You Are Not The Owner");}

    return note;
}
export async function getNoteByContent(header , query){
    const {content} = query
    const decodeToken = jwt.verify(header.token , process.env.JWT_SECRET);
    const note = await noteModel.find({userId:decodeToken.userId , content:content});
    if(note.length === 0){notFoundException("Not Found Note")}

    return note;
}
export async function deleteAllNotes(header) {
    const decodeToken = jwt.verify(header.token, process.env.JWT_SECRET);

    const result = await noteModel.deleteMany({
        userId: decodeToken.userId
    });

    if (result.deletedCount === 0) {
        notFoundException("No Notes Found To Delete");
    }

    return result;
}
export async function getNotesWithUser(header) {
    const decodeToken = jwt.verify(header.token, process.env.JWT_SECRET);

    const notes = await noteModel
        .find({ userId: decodeToken.userId })
        .select("title userId createdAt")
        .populate({
            path: "userId",
            select: "email"
        });

    if (notes.length === 0) {
        notFoundException("Not Found Note");
    }

    return notes;
}
