import argon2 from 'argon2';
import {UserModel} from '../model/users';
import {UserAlreadyExsistsError,UnauthorizedError} from '../utils/apperrors';
import jwt from 'jsonwebtoken';

//importing crypto from node js 
import crypto from 'crypto';
import {Types,mongo} from 'mongoose';
import {refreshTokenModel} from '../model/refreshToken';
import {env} from '../config/env';


export interface AuthTokens{
    accessToken:string;//this is the short lived token
    refreshToken:string;//this is the long lived token for re-logging in
}

//this is the token payload 
export interface TokenPayload{
    sub:string;
    email:string;
    name:string;
}

export interface PublicUser{
    _id:string;
    name:string;
    email:string;
}

const hasOptions ={
    type:argon2.argon2id,
    memoryCost:19456,
    timeCost:2,
    parallelism:1
} as const;



export class AuthService{
    async register(name:string,email:string,password:string):Promise<PublicUser>{
        const passwordHash = await argon2.hash(password,hasOptions);
        try{
            const user = await UserModel.create({name,email,passwordHash});
            //building the response 
            return {_id:user._id.toString(),name:user.name,email:user.email};
        }catch(error){
            if(error instanceof mongo.MongoServerError && error.code === 11000){
                throw new UserAlreadyExsistsError();
            }throw error;
        }
        
    }

    createToken(payload:TokenPayload):string{
        return jwt.sign(payload,env.jwtSecret,{
            algorithm:'HS256',
            expiresIn:env.jwtExpiresIN as jwt.SignOptions['expiresIn'],
        });
    }

    verifyToken(token:string):TokenPayload{
        ///this is to pin the algorthim so the token cant choose its one (e.g.none )
        return jwt.verify(token,env.jwtSecret,{algorithms:['HS256']}) as TokenPayload;
    }
    //this is the hashing for users logging in
    async login(email:string,password:string):Promise<AuthTokens>{
        const user = await  UserModel.findOne({email}).select('+passwordHash');
        //this checks if the user is how they say they are with the correct password nad EMAIL
        if(!user || !(await argon2.verify(user.passwordHash, password))){
            throw new UnauthorizedError("Invalid email or password");

        }
        //need to rehash if the time for the long token is over with
        if(argon2.needsRehash(user.passwordHash,hasOptions)){
            user.passwordHash = await argon2.hash(password,hasOptions);
            await user.save();
        }
        return this.issueTokens(user);
    }
    async getUserById(id:string):Promise<PublicUser>{
        const user = await UserModel.findById(id).lean();
        if(!user) throw new UnauthorizedError('User not found');
        return {_id:user._id.toString(),name:user.name,email:user.email};
    }

    //using SAH 256 instead of argon2 as long as the token is long and random
    private hashRefreshToken(token:string):string{
        return crypto.createHash('sha256').update(token).digest('hex');
    }

    private async issueTokens(user:{_id:Types.ObjectId,email:string,name:string}):Promise<AuthTokens>{
        const refreshToken = crypto.randomBytes(32).toString('base64');

        await refreshTokenModel.create({
            tokenHash:this.hashRefreshToken(refreshToken),
            userId:user._id,
            expiresAt:new Date(Date.now()+7*24*60*60*1000),//this is 7 days for the long token
        });
        const accessToken = this.createToken({
            sub:user._id.toString(),
            email:user.email,
            name:user.name,
        });
        return {accessToken,refreshToken};
    }

    async refresh(refreshToken:string):Promise<AuthTokens>{
        const stored = await refreshTokenModel.findOneAndDelete({
            tokenHash:this.hashRefreshToken(refreshToken),
        });
        if(!stored || stored.expiresAt < new Date()){
            throw new UnauthorizedError('Invlaid refresh token');
        }
        const user = await UserModel.findById(stored.userId);
        if(!user) throw new UnauthorizedError('User Not found');
        return this.issueTokens(user);
    }
    //deleting the st ored refresh tokens means it can never be used again 
    //even if the cookies are copied
    async logout(refreshToken:string):Promise<void>{
        await refreshTokenModel.deleteOne({
            tokenHash:this.hashRefreshToken(refreshToken),
        });
    }
}

