import {Request,Response,NextFunction} from 'express';
import {z} from 'zod';

//exporting a new zobject 
export const validate = (schema:z.ZodObject<any>) =>(
    req:Request,res:Response,next:NextFunction
):void =>{
    //get and delete have no body
    if(req.method === 'GET'|| req.method === 'DELETE'){
        next();
        return;
    }

//creating the validaiton schema with the 3 components
    const validaiton = schema.safeParse({
        body:req.body,
        params:req.params,
        query:req.query,
    });
//if the valdiaiton failes then throws back errors 
    if(!validaiton.success){
        res.status(400).json({
            message:'Validation failed',
            errors:validaiton.error.issues,
        });
        return;
    }
    //the validation is the body or it goes to the next function
    req.body = validaiton.data.body;
    next();
}