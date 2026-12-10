//again this is from your worksheets.
import {Schema, model} from 'mongoose';
import {z} from 'zod';

//this is the register schema
export const registerZSchema = z.object({
    body:z.object({
        name:z.string().min(1),
        email:z.email().toLowerCase(),
        password:z.string().min(6).max(64)
    }),
});
//this is for the login
export const loginZSchema = z.object({
    body:z.object({
        email:z.email().toLowerCase(),
        password:z.string().min(1).max(64),
    }),
});
//the user model for the schema
export interface IUser{
    name:string;
    email:string;
    passwordHash:string;
}

//creating the moels for the users
const userSchema = new Schema<IUser>(
{
    name:{type:String,required:true},
    email:{type:String,required:true,unique:true,lowercase:true,trim:true},
    passwordHash:{type:String,required:true,select:false}
},
{timestamps:true}
);


//exporting the usermodel from the base on the user schema 
export const UserModel = model<IUser>('User', userSchema);
