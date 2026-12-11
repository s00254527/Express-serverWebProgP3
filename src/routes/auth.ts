import {Router} from 'express';
import {validate} from '../middleware/validate.middleware';
import {loginZSchema,registerZSchema} from '../model/users';
import {AuthController} from '../controllers/auth';
import {authenticateJWT} from '../middleware/auth.middleware';

//router and the auth controller are created here 
const router = Router();
const authController = new AuthController();

//these are all of the routes
router.post('/register',validate(registerZSchema),authController.register);
router.post('/login',validate(loginZSchema),authController.login);
router.get('/me',authenticateJWT,authController.me);
router.post('/logout',authenticateJWT,authController.logout);
router.post('/refresh',authController.refresh);

export default router;