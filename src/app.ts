// configures the setting for express app object
import express, {Express} from 'express';
import { userRouter } from './router/user.router.js';
import { findById } from './controller/user.controller.js';

const app: Express = express();

app.get('/health', (_req, res) => {
    res.json({
        status: 'ok!',
        timeStamp: new Date().toString()
        
    })
});

app.use('/users', userRouter); // if the route starts with /users, userRouter will handle it 
app.use('/users/:id', findById)

export { app };