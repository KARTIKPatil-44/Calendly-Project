// configures the setting for express app object
import express, {Express} from 'express';
import { userRouter } from './routers/user.router.js';
 import { errorHandler } from './middlewares/error-handler.js';
import { routeNotFound } from './middlewares/route-not-found.js';

const app: Express = express();

app.use(express.json()); // this will help  express to deserilize the request body (JSON) into javascript object
app.use(express.text());
app.use(express.urlencoded());

app.get('/health', (_req, res) => {
    res.json({
        status: 'ok!',
        timeStamp: new Date().toString()
        
    })
});

app.use('/users', userRouter); // if the route starts with /users, userRouter will handle it 
app.use('/users/:id', userRouter) // if ther route starts with /users:id , userRouter will handle it 
app.use('/users',userRouter)

app.use(routeNotFound);
app.use(errorHandler);
export { app };