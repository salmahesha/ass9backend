import { NODE_ENV } from "../../../config/config.service.js";

export  function successResponse({res , statusCode = 200 , data , msg = "success"}){
    return res.status(statusCode).json({message:msg , data})
}

export const globalErrHandling = (error,req,res,next)=>{
        return NODE_ENV == "dev"
        ? res.status(error.cause?.statusCode??500).json({errMsg:error.message,error , stack:error.stack})
        :res.status(error.cause?.statusCode??500).json({errMsg:error.message || "Something went wrong"});
    }
export function conflictException(msg){
    throw new Error(msg ,{cause:{statusCode:409}});
}
export function notFoundException(msg){
    throw new Error(msg ,{cause:{statusCode:404}});
     
}