import {Schema,model} from 'mongoose';

//creating the schema for the refresh tokens based on your work
const refreshTokenSchema = new Schema({
    tokenHash:{type:String,required:true,unique:true},
    userId:{type:Schema.Types.ObjectId,ref:'User',required:true,index:true},
    expiresAt:{type:Date,required:true,expires:0},
},
{timestamps:true});

//exporting the model
export const refreshTokenModel = model('RefreshToken',refreshTokenSchema);