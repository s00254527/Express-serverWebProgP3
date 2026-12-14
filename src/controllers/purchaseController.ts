import {Request, Response} from "express";
import { PurchaseService } from "../services/PurchaseService";
import { IPurchase } from "../model/purchases";
import {Types} from 'mongoose'; //this is for users 

const purchaseService = new PurchaseService();

export class PurchaseController {
    //creating purchase
createPurchase = async(req: Request, res: Response): Promise<void> => {
        try {
            const purchaseData: IPurchase = {
                ...req.body,
                userId:new Types.ObjectId(req.user!.sub),//this is to 'stamp' the owner of the purchase
            };
            const newPurchase = await purchaseService.createPurchase(purchaseData);
            res.status(201).json(newPurchase);
        } catch (error) {
            res.status(500).json({ error: "Failed to create purchase" });
        }
    }
//get all purchases
getAllPurchases = async (req:Request, res:Response): Promise<void> => {
    try{
        const purchase = await purchaseService.getAllPurchases(req.user!.sub);
        res.status(200).json(purchase);
    }catch(error){
        res.status(500).json({message:'Error fetching purchases',error});
    }
};
//getting purchases by id 
getAllPurchasesById = async (req:Request,res:Response):Promise<void>=>{
    try{
        const id=Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
        const purchase = await purchaseService.getPurchaseById(id, req.user!.sub);
        if(!purchase){
            res.status(404).json({message:'Purchase not found'});
            return;
        }
        res.status(200).json(purchase);
    }catch(error){
        res.status(500).json({message:'Error fetching car',error});
    }
};
//updating 
updatePurchases = async (req: Request, res: Response) : Promise<void> => {
    try{
        const id = Array.isArray(req.params.id)? req.params.id[0]: req.params.id;
        const updatedPurchase = await purchaseService.updatePurchase(id, req.user!.sub, req.body);
        
        if(!updatedPurchase){
            await this.sendNoAccess(id,res);
            return;
        }
        res.status(200).json(updatedPurchase);
    }catch (error){
        res.status(500).json({message : 'Error updating Purchase',error});
    }
};
//deleting 
deletePurchase = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const deleted = await purchaseService.deletePurchase(id, req.user!.sub);
    if (!deleted) {
      res.status(404).json({ message: 'Purchase not found' });
      return;
    }
    res.status(200).json({ success: true, message: `Purchase deleted with id of ${id}` });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting purchase', error });
  }
};

//not allowing it to access things 
private sendNoAccess = async (id: string, res: Response): Promise<void> => {
  if (await purchaseService.purchaseExists(id)) {
    res.status(403).json({ message: 'You are not allowed to access this purchase' });
  } else {
    res.status(404).json({ message: 'Purchase not found' });
  }
};

};