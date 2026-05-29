import { Box, Flex, Icon } from "@chakra-ui/react";
import { CheckCircle } from "lucide-react";

interface CounterToastProps {
  count: number;
}

/**
 * Renders the custom-styled toast that matches the Figma design.
 * Used as the `render` callback in Chakra's useToast.
 */
export function CounterToast({ count }: CounterToastProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        padding: "12px 20px 12px 16px",
        gap: "8px",
        background:
          "radial-gradient(53.57% 282.15% at 2.14% 50%, rgba(116, 200, 152, 0.15) 0%, rgba(116, 200, 152, 0.03) 100%), #46474F",
        boxShadow:
          "0px 0px 0px 1px rgba(40, 41, 50, 0.04), 0px 2px 2px -1px rgba(40, 41, 50, 0.04), 0px 4px 4px -2px rgba(40, 41, 50, 0.04), 0px 8px 8px -4px rgba(40, 41, 50, 0.06), 0px 16px 32px rgba(40, 41, 50, 0.06)",
        borderRadius: "8px",
        // Gradient border via outline trick (border-image not supported in CSS-in-JS)
        outline: "1px solid #6F7076",
        position: "relative",
        minWidth: "240px",
      }}
    >
      {/* Green checkmark icon */}
      <Icon
        as={CheckCircle}
        w="24px"
        h="24px"
        color="#74C898"
        flexShrink={0}
      />

      {/* Text block */}
      <Flex direction="column" gap="2px">
        <Box
          as="span"
          fontFamily="'Inter', sans-serif"
          fontWeight={700}
          fontSize="14px"
          lineHeight="16px"
          color="#FFFFFF"
        >
          Incremented
        </Box>
        <Box
          as="span"
          fontFamily="'Inter', sans-serif"
          fontWeight={500}
          fontSize="14px"
          lineHeight="16px"
          color="#FFFFFF"
        >
          Counter is now {count}
        </Box>
      </Flex>
    </Box>
  );
}
