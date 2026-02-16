import { successResponse } from "../../Common/response/response.js";
import * as authService from"./auth.service.js";
import express from "express";

export const authRouter = express.Router();

authRouter.post("/signup" ,async (req ,res , next)=>{
    const result = await authService.signup(req.body);
    return successResponse({res:res , statusCode:201 , data:result , msg:"User Added Successfully"});
});
authRouter.post("/login" ,async (req ,res , next)=>{
    const result = await authService.login(req.body);
    return successResponse({res:res , statusCode:200 , data:result, msg:"Login successful"});
});
authRouter.patch("/update" ,async (req ,res , next)=>{
    const result = await authService.updateInformation(req.headers , req.body);
    return successResponse({res:res , statusCode:200 , data:result, msg:"done"});
});

authRouter.delete("/" ,async (req ,res , next)=>{
    const result = await authService.deleteUser(req.headers);
    return successResponse({res:res , statusCode:200 , data:result, msg:"user deleted"});
});
authRouter.get("/" ,async (req ,res , next)=>{
    const result = await authService.getUserById(req.headers);
    return successResponse({res:res , statusCode:200 , data:result});
});


