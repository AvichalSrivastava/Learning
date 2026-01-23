import { SendMessageCommand, SendMessageCommandInput } from "@aws-sdk/client-sqs";
import { sqsClient } from './sqs.config'
export const sendSqsMessage = async (messageBody: string, queueUrl: string) => {
  const params: SendMessageCommandInput = {
    MessageBody: messageBody,
    QueueUrl: queueUrl,
  };

  try {
    const command = new SendMessageCommand(params);
    const data = await sqsClient.send(command);
    console.log("Message sent successfully:", data.MessageId);
    return data;
  } catch (err) {
    console.error("Error sending message:", err);
    throw err;
  }
};
