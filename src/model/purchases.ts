import {Schema,Types } from "mongoose";
import { z } from "zod";


//was advised to create an enum
enum PurchaseType{
    Food = 'Food',
    Clothes = 'Clothes',
    Rent = 'Rent',
    Drink = 'Drink',
    electricity= 'Eelectricy',
    Washing ='Washing',
    Lesuire = 'Lesuire',
    Fuel = 'Fuel',
    other ='Other'
}
 enum TransactionType{ //this is optional to implement 
Cash = 'Cash',
Card = 'Card',
BANK_TRANSFER = 'Bank Transfer',
Cheque = 'Cheque'
}
//this is the basic interface
export interface IPurchase{
    //removed id as there was no point in addding that 
    //since mongo has the id.
    userId:Types.ObjectId,
    //id: string;//id for the id of the purchase
    title?:string; //this is for titles 
    type: PurchaseType;//type of purchase, e.g. "food"
    amount: number;//amount of the purchase
    transaction?:TransactionType;//type of monitary useage for the transaction
    date?: Date;//date of the purchase - this is for the monthly expenditure 
}

//this is the required model. Making it ensure that we have all of the information before we push
//this is the moongoose schema from what Im aware of. Im going to add users to this, 
//as I need to show their purchases
export const PurchaseModel = new Schema<IPurchase>({
    userId:{type:Schema.Types.ObjectId,ref:'User',required:true},
    title:{type:String,trim:true,maxlenght:60},
    //had to change the object values for the enum
    type: { type: String, enum: Object.values(PurchaseType), required: true },
    amount: { type: Number, required: true },
    transaction:{type:String, enum: Object.values(TransactionType),required:false},
    date: { type: Date, required: false },
}); //removed timestamp as theres no need for it 

//this is just for testing on the routes and ensuring the data is ok. 
export const purchaseZSchema = z.object({
    body:z.object({
    title:z.string().trim().max(60).optional(), //tis is the optional title. 
    type:z.enum( PurchaseType),//didnt import this as it caused problems 
    amount: z.number().positive(),//ensure the number is posotive 
    transaction:z.enum(TransactionType).optional(),//using the same enum typing for this. also ensreing its optional. 
    date: z.coerce.date().min(new Date("2000-01-01")).optional(),
    }),
   
});
//this is using for checking the params entered. 
export const purchaseParamsSchema = z.object({
      params: z.object({
    id: z
      .string()//this is the regex
      .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId')
  })
});
