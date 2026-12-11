import {CookieOptions,Request,Response} from 'express';
import {AuthService} from '../services/auth';
import {UnauthorizedError,UserAlreadyExsistsError} from '../utils/apperrors';

//tjos os the refresh cookie name
const REFRESH_COOKIE_NAME = 'refreshToken';

const authService = new AuthService();

//this is a refresh token
const refreshCookieOptions : CookieOptions ={
    httpOnly:true,
    secure:false,//set true in production
    sameSite:'strict',
    path: 'api/v1/auth',
    maxAge:7*24*60*60*1000,//7 days
};
//now this is the main class

export class AuthController{

    //we need a few things

    //register

    //login

    //me - the user

    // refresh

    //and logout 
}