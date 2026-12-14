import { IPurchase, PurchaseModel } from "../model/purchases";
import {HydratedDocument, model} from "mongoose";

//added users to these passing routes everything should be grand from here 

//importing the purchase model.
const Purchase = model<IPurchase>("Purchase", PurchaseModel);
//creating the new functions to call the service and await on the data. 
export class PurchaseService {
    //getting purches by id 
    async getPurchaseById(id:string,userId:string) : Promise<IPurchase | null> {
        return await Purchase.findById({_id:id,userId}).lean();
    }
    //creating a purchase 
    async createPurchase(purchaseData: IPurchase): Promise<HydratedDocument<IPurchase>> {
        const purchase = new Purchase(purchaseData);
        return await purchase.save();
    }
//getting all purhcases - updated this to add users to find all purhcases
    async getAllPurchases(userId:string): Promise<HydratedDocument<IPurchase>[]> {
        return await Purchase.find({userId});
    }
//updating a purchase by id 
    async updatePurchase(id: string,userId:string, purchaseData: Partial<IPurchase>): Promise<HydratedDocument<IPurchase> | null> {
        return await Purchase.findByIdAndUpdate({_id:id,userId}, purchaseData, { returnDocument: "after",validators:true });
    }
//deleting a purchase by id 
    async deletePurchase(id: string,userId:string): Promise<HydratedDocument<IPurchase> | null> {
        return await Purchase.findByIdAndDelete({_id:id,userId});
    }
    //purchase exsists
async purchaseExists(id: string): Promise<boolean> {
    return (await Purchase.exists({ _id: id })) !== null;
}
}
