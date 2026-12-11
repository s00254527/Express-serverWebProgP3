import {Router} from 'express';
import {validate} from '../middleware/validate.middleware';
import {loginZSchema,registerZSchema} from '../model/users';
import {AuthController} from '../controllers/auth';
