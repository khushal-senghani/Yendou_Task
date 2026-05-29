import { useToast, Flex, Text, Button } from "@chakra-ui/react";
import { useCounter } from "../context/CounterContext";
import { CounterToast } from "./CounterToast";

/**
 * Counter component.
 * - Reads `count` and `increment` from the global CounterContext via useCounter().
 * - Shows a custom Chakra toast on every click.
 */
export function Counter() {
  const { count, increment } = useCounter();
  const toast = useToast();

  const handleIncrement = () => {
    // Increment the global counter first...
    increment();

    // ...then show the toast with the *next* value (count + 1)
    toast({
      position: "bottom-right",
      duration: 2500,
      isClosable: true,
      render: () => <CounterToast count={count + 1} />,
    });
  };

  return (
    <Flex align="center" gap={4}>
      <Text
        fontFamily="'Inter', sans-serif"
        fontSize="18px"
        fontWeight={400}
        color="gray.700"
      >
        Current count {count}
      </Text>

      <Button
        onClick={handleIncrement}
        bg="gray.100"
        color="gray.700"
        borderRadius="full"
        fontFamily="'Inter', sans-serif"
        fontWeight={600}
        fontSize="15px"
        px={5}
        py={2}
        _hover={{ bg: "gray.200" }}
        _active={{ bg: "gray.300" }}
      >
        +1
      </Button>
    </Flex>
  );
}
