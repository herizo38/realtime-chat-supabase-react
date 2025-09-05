import { Box, Container, Text } from "@chakra-ui/react";
import { useParams } from "react-router-dom";
import Messages from "./Messages";

export default function Chat() {
  const { chatId } = useParams();

  return (
    <Container maxW="100%" h="100%" pb="20px">
      <Box bg="white" h="100%" p="5" overflow="auto" borderRadius="10px">
        <Text mb={4} fontSize="xl" fontWeight="bold">
          Chat with User {chatId}
        </Text>
        <Messages />
      </Box>
    </Container>
  );
}
