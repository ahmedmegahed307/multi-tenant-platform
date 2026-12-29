import { Badge, HStack } from "@chakra-ui/react";

const BadgeTypes = () => {
  return (
    <HStack p={2} pl={6} mb={-5} spacing={1}>
      <Badge
        variant={"subtle"}
        borderRadius={"5px"}
        px={5}
        py={1.5}
        color={"#01565B"}
        background={"#C8EDFF"}
      >
        A/L
      </Badge>
      <Badge
        variant={"subtle"}
        borderRadius={"5px"}
        px={5}
        py={1.5}
        color={"#01565B"}
        background="#FFE0DC"
      >
        Meeting
      </Badge>
      <Badge
        variant={"subtle"}
        borderRadius={"5px"}
        px={5}
        py={1.5}
        color={"#01565B"}
        background="#D3F7F4"
      >
        Job
      </Badge>
    </HStack>
  );
};

export default BadgeTypes;
