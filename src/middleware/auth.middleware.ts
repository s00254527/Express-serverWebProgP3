import {Request,Response,NextFunction} from 'express';
import {UnauthorizedError} from '../utils/apperrors';
import {AuthService,TokenPayload} from '../services/auth';


//tell typescript that request can now carry the decoded token
declare global{
    namespace Express{
        interface Request{
            user?:TokenPayload;
        }
    }
}

const authService = new AuthService();

export const authenticateKey = async(req:Request,res:Response,next:NextFunction):Promise<void>=>{
    const apiKey = req.headers['x-api-key'];

    if(!apiKey){
        res.status(401).json({
            status:'fail',
            message:'Unauthorized:Missing or invalid api-key header'
        });
        return;
    }
    next();

};

////exoects the headerL Authorisation beaer token

export const  authenticateJWT = (req:Request,_res:Response,next:NextFunction): void =>{
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer')){
        next(new UnauthorizedError('Missing or invalid AUthorization header'));
        return;
    }
    const token  = authHeader.split(' ')[1];

    try{
        req.user = authService.verifyToken(token);
        next();
    } catch{
        next(new UnauthorizedError('Invalid or expired token'));
    }
}