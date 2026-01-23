import 'dotenv/config'
import { ReceiveMessageCommand, DeleteMessageCommand, ReceiveMessageCommandInput } from "@aws-sdk/client-sqs";
import { sqsClient } from './sqs.config'
const SQS_QUEUE_URL = process.env.QUEUE_URL; //

export const pollMessages = async () => {
    console.log("polling messages...");
    
  const params: ReceiveMessageCommandInput = {
    QueueUrl: SQS_QUEUE_URL,
    MaxNumberOfMessages: 10, // Receive up to 10 messages at a time
    WaitTimeSeconds: 10,     // Use long polling for efficiency
  };
  try {
    const command = new ReceiveMessageCommand(params);
    const data = await sqsClient.send(command);
    const messages = data.Messages;
    
    if (messages && messages.length > 0) {
      for (const message of messages) {
        console.log("Processing message:", message.Body);
        await deleteMessage(message.ReceiptHandle!);
        console.log("messages deleted: ", message);
      }
    } else {
      console.log("No messages to process. Polling again...");
    }
  } catch (err) {
    console.error("Error receiving messages:", err);
  } finally {
    // Keep polling recursively
    pollMessages();
  }
};

const deleteMessage = async (receiptHandle: string) => {
  const deleteParams = {
    QueueUrl: SQS_QUEUE_URL,
    ReceiptHandle: receiptHandle,
  };

  try {
    await sqsClient.send(new DeleteMessageCommand(deleteParams));
    console.log("Message deleted:", receiptHandle);
  } catch (err) {
    console.error("Error deleting message:", err);
  }
};
