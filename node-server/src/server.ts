import 'dotenv/config';
import express, { Request, Response } from 'express';
import { pollMessages } from './sqs/message-consumer';
const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT) : 3000;
app.get('/', (req: Request, res: Response) => {
    res.send('Hello from TypeScript Express!');
});
pollMessages();
app.listen(port, () => {
    console.log(`Server listening at http://localhost:${port}`);
});