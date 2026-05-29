import { Flex, Heading, Text } from "@chakra-ui/react";
import { Counter } from "./components/Counter";

function App() {
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      minH="100vh"
      bg="gray.50"
      gap={8}
    >
      <Heading
        fontFamily="'Inter', sans-serif"
        fontWeight={600}
        fontSize="28px"
        color="gray.800"
      >
        Yendou Counter
      </Heading>

      <Text
        fontFamily="'Inter', sans-serif"
        fontSize="14px"
        color="gray.500"
        mb={2}
      >
        Click the button to increment the global counter
      </Text>

      <Counter />
    </Flex>
  );
}

export default App;
