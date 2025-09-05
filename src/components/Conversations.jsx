import { Box, VStack, Link, Text } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";

const conversations = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
  { id: 3, name: "Charlie" },
];

const Conversations = () => {
  return (
    <Box
      w="300px"
      h="100%"
      bg="gray.200"
      p={4}
      borderRight="1px solid"
      borderColor="gray.300"
    >
      <VStack spacing={4} align="stretch">
        {conversations.map((conv) => (
          <Link
            as={RouterLink}
            to={`/chat/${conv.id}`}
            key={conv.id}
            _hover={{ textDecoration: "none", bg: "gray.300" }}
            p={2}
            borderRadius="md"
          >
            <Text fontWeight="bold">{conv.name}</Text>
          </Link>
        ))}
      </VStack>
    </Box>
  );
};

export default Conversations;
