import { Box } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import Message from "./Message";

const getMessagesForChat = (chatId) => {
  // In a real app, you would fetch this from your backend
  const allMessages = {
    1: [
      { id: 1, text: "Hello from Alice", sender: "Alice" },
      { id: 2, text: "Hi Alice!", sender: "You" },
    ],
    2: [
      { id: 3, text: "Hey from Bob", sender: "Bob" },
      { id: 4, text: "What's up, Bob?", sender: "You" },
    ],
    3: [
      { id: 5, text: "Good morning from Charlie", sender: "Charlie" },
      { id: 6, text: "Morning, Charlie!", sender: "You" },
    ],
  };
  return allMessages[chatId] || [];
};

export default function Messages() {
  const { chatId } = useParams();
  const messages = getMessagesForChat(chatId);

  if (!messages.length)
    return (
      <Box as="h3" textAlign="center">
        No messages in this chat yet.
      </Box>
    );

  return messages.map((message) => {
    const isYou = message.sender === "You";
    return <Message key={message.id} message={message} isYou={isYou} />;
  });
}
