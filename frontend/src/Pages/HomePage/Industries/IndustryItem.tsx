import {
  Box,
  Flex,
  HStack,
  Heading,
  Image,
  Text,
  VStack,
} from "@chakra-ui/react";

interface Props {
  logo: string;
  title: string;
  description: string;
}

function IndustryItem({ logo, title, description }: Props) {
  return (
    // <HStack w={"full"} alignItems={"start"} justifyContent={"start"}>
    <Flex
      flexDir={{
        base: "column",
        md: "row",
      }}
      gap={5}
      w={"full"}
      alignItems={"start"}
      justifyContent={"start"}
    >
      <VStack alignItems={"start"} justifyContent={"start"}>
        <Box
          w={"100px"}
          h={"100px"}
          p={"4px"}
          bgColor={"#E9ECEFBF"}
          borderRadius={"10px"}
        >
          <HStack
            w={"full"}
            h={"full"}
            alignItems={"center"}
            justifyContent={"center"}
          >
            <Image src={logo} width={"48px"} height={"48px"} />
          </HStack>
        </Box>
      </VStack>
      <VStack alignItems={"start"} justifyContent={"start"}>
        <Heading fontSize={"20px"} fontWeight={"700"} color={"#292A2B"}>
          {title}
        </Heading>
        <Text fontSize={"18px"} color={"#878787"}>
          {description}
        </Text>
      </VStack>
    </Flex>
  );
}

export default IndustryItem;
