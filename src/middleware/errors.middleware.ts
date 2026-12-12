import {NextFunction,Request,Response} from 'express';
import {AppError,ValidationError} from '../utils/apperrors';

export const errorHandler = (err:Error,_req:Request,_res:Response,_next:NextFunction) =>{
    //if its a validation error sned back this resposonse
    if(err instanceof ValidationError){
        _res.status(400).json({
            success:false,
            message:err.message,
            errors:err.details
        });
        return;
    }

    //if its an app error 
    if(err instanceof AppError){
        _res.status(err.statusCode).json({
            error:err.name,
            message:err.message
        });
    }
    
    //server error 
    _res.status(500).json({
        error:'error',
        message:'Server Error'
    });

}