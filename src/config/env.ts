import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({ 
    PORT: z.coerce.number().int().positive(), 
    NODE_ENV: z.enum(["development", "test", "production"]), 
    MONGODB_URI: z.string().min(1, "MONGODB_URI is required"), 
//this jwt secret is based on asokatoah, used in trig, our 
//junior cert math teacher made us remember this rythme. 
JWT_SECRET:z.string().min(32,"SomeOldHagCrackedAllHerTeethOnAspargus"),
JWT_EXPIRES_IN:z.string().default("1h"),
}); 

const result = envSchema.safeParse(process.env); 
if (!result.success) { 
    console.error("Environment validation failed"); 
    console.error(z.prettifyError(result.error)); 
    process.exit(1); 
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  nodeEnv: process.env.NODE_ENV ?? "development",
  mongodbUri: process.env.MONGODB_URI ?? "",
  //updated for the jsonwebtoken and its secret
  jwtSecret:result.data.JWT_SECRET,
  jwtExpiresIN:result.data.JWT_EXPIRES_IN
};