import express, {Application} from "express" ; 
import PurchaseRoutes from '../src/routes/purchaseRoutes';
import { purchaseZSchema } from "./model/purchases";
import { validate } from "./middleware/validate.middleware";
import cors from "cors";
import { swaggerSpec } from "./config/swagger";
import swaggerUi from 'swagger-ui-express';
import authRoutes from './routes/auth';
//adding this for 'Users'
import {authenticateJWT} from './middleware/auth.middleware';

//app is using express
export const app: Application = express(); 
//using express.json for transferring refrences
app.use(express.json());
app.use(cors({origin:'http://localhost:4200',credentials:true}));
//these are the auth routes
app.use('/API/V1/auth',authRoutes);
//these are the purchase routes - added users to this as I want to display their payments not general payments
app.use('/Api/V1/Purchases',authenticateJWT,validate(purchaseZSchema), PurchaseRoutes);

//using cookie parser
app.use(cookieParser);

//importing swagger 
app.use('/api-docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

app.use((_req, _res, next) => setTimeout(next, 1000)); // Simulate a delay of 1 second

function cookieParser():any {
  throw new Error("Function not implemented");
}