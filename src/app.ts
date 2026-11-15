// configures the setting for express app object
import express, {Express} from 'express';
import { userRouter } from './router/user.router.js';

const app: Express = express();

app.use(express.json());

app.get('/health', (_req, res) => {
    res.json({
        status: 'ok!',
        timeStamp: new Date().toString()
        
    })
});

app.use('/users', userRouter); // if the route starts with /users, userRouter will handle it 
app.use('/users/:id', userRouter) // if ther route starts with /users:id , userRouter will handle it 
app.use('/users',userRouter)
export { app };