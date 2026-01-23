import 'dotenv/config';
import express from 'express';
import { sendSqsMessage } from './sqs/sendMessage';

// Create an Express application instance
const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
const queueUrl = process.env.QEUEUE_URL;

// Define a route for the home page
app.get('/', (req, res) => {
  res.send('Hello, Express TypeScript Node.js App!');
});

app.get('/banner/send-promotion', async (req, res) => {
    const message = req?.query?.msg ? String(req?.query?.msg) : undefined;
    let data: any = {}
    console.log("message: ",message);
    console.log("queueUrl: ",queueUrl);
    if(message && queueUrl){
        data = await sendSqsMessage(message,queueUrl);
    }
  res.send({data});
});

// Start the server and listen on the specified port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
