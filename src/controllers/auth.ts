import {CookieOptions,Request,Response} from 'express';
import {AuthService} from '../services/auth';
import {UnauthorizedError,UserAlreadyExsistsError} from '../utils/apperrors';
import {UserModel} from '../model/users';

//tjos os the refresh cookie name
const REFRESH_COOKIE_NAME = 'refreshToken';

const authService = new AuthService();

//this is a refresh token
const refreshCookieOptions : CookieOptions ={
    httpOnly:true,
    secure:false,//set true in production
    sameSite:'strict',
    path: '/API/V1/auth',
    maxAge:7*24*60*60*1000,//7 days
};
//now this is the main class

export class AuthController{

    //we need a few things
    //register
    register = async (req:Request,res:Response):Promise<void> =>{
        const {name,email,password} = req.body;
        const user = await authService.register(name,email,password);
        res.status(201).json(user);//ok status
    }

    //login
    login = async (req: Request,res:Response):Promise<void>=>{
        const {email,password} = req.body;
         const { accessToken, refreshToken } = await authService.login(email, password);
        const user = await UserModel.findOne({ email }); // passwordHash is excluded by select: false

  res.cookie(REFRESH_COOKIE_NAME, refreshToken, refreshCookieOptions);
  res.status(200).json({ token: accessToken, user });
    }


    //me - the user
    me = async (req:Request,res:Response):Promise<void> =>{
        const user = await authService.getUserById(req.user!.sub);
        res.status(200).json(user);
    }


    // refresh
    refresh = async (req:Request,res:Response):Promise<void> =>{
        const oldToken = req.cookies?.[REFRESH_COOKIE_NAME];
        if(!oldToken){
            throw new UnauthorizedError('No refresh token provided');
        }

        try{
            const {accessToken,refreshToken} = await authService.refresh(oldToken);
            res.cookie(REFRESH_COOKIE_NAME,refreshToken,refreshCookieOptions);
            res.status(200).json({accessToken});

        }catch(error){
            res.clearCookie(REFRESH_COOKIE_NAME,refreshCookieOptions);
            throw error;
        }

    }
    //and logout 
    logout = async (req:Request,res:Response):Promise<void> =>{
        const token = req.cookies?.[REFRESH_COOKIE_NAME];
        if(token) await authService.logout(token);

        res.clearCookie(REFRESH_COOKIE_NAME, refreshCookieOptions);
        res.status(204);
    }
}