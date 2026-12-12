import { Router } from "express";
import { PurchaseController } from "../controllers/purchaseController";
import { purchaseParamsSchema, purchaseZSchema } from "../model/purchases";
import { validate } from "../middleware/validate.middleware";
import {authenticateJWT} from '../middleware/auth.middleware';

const router = Router();
const purchaseController = new PurchaseController();

//getting all purchases
router.get('/:id', purchaseController.getAllPurchasesById);
router.get('/',purchaseController.getAllPurchases);
//validations from the middleware that validates that I/the user can submit a purchase. 
router.post('/', validate(purchaseZSchema), purchaseController.createPurchase);

//update purchases
router.put('/:id',purchaseController.updatePurchases);

//deletion of a pruchase.Im debating deleting everything after a month but ill have to ask
//una baout that
//updated this to have authentication for the JWT
router.delete('/:id',authenticateJWT,validate(purchaseParamsSchema),purchaseController.deletePurchase);

export default router;