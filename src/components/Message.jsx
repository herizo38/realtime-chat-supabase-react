import { Box, Text } from "@chakra-ui/react";

export default function Message({ message, isYou }) {
  return (
    <Box
      display="flex"
      justifyContent={isYou ? "flex-end" : "flex-start"}
      mb={2}
    >
      <Box
        bg={isYou ? "blue.500" : "gray.200"}
        color={isYou ? "white" : "black"}
        px={4}
        py={2}
        borderRadius="lg"
      >
        <Text>{message.text}</Text>
      </Box>
    </Box>
  );
}
