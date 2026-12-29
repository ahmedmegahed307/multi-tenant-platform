import { Box, Flex, Text, Image } from "@chakra-ui/react";
import EmptySignature from "../../../../../assets/icons/shared/EmptySignature.svg";

interface Props {
  engineerSignature?: string;
  engineerNameOnSignature?: string;
  clientSignature?: string;
  clientNameOnSignature?: string;
}

const Signature = ({
  engineerSignature,
  engineerNameOnSignature,
  clientSignature,
  clientNameOnSignature,
}: Props) => {
  return (
    <Flex align="start" pt={5}>
      <Flex
        justify="space-between"
        w="100%"
        maxW="800px"
        flexDir={{
          base: "column",
          xl: "row",
        }}
        h={{
          base: "auto",
          xl: "50vh",
        }}
        gap={10}
      >
        <Box>
          <Text mb={4} textAlign="start" color={"#878787"} ml={1}>
            Engineer's Signature
          </Text>
          <Box
            h={220}
            w={{
              base: "100%",
              lg: 400,
            }}
            border="2px dashed #ABA5A5"
            p={5}
            flex="1"
            borderRadius={8}
            position={"relative"}
            overflow="hidden"
          >
            <Image
              position={"absolute"}
              top={"50%"}
              left={"50%"}
              transform={"translate(-50%, -50%)"}
              src={engineerSignature ?? EmptySignature}
              alt="Engineer's Signature"
              maxW="100%"
              maxH="100%"
              objectFit="contain"
            />
          </Box>
          <Text mt={2} textAlign="start" color={"#878787"} ml={1}>
            Engineer Name: {engineerNameOnSignature ?? "-"}
          </Text>
        </Box>

        <Box>
          <Text mb={4} textAlign="start" color={"#878787"} ml={1}>
            Client's Signature
          </Text>
          <Box
            h={220}
            w={{
              base: "100%",
              lg: 400,
            }}
            border="2px dashed #ABA5A5"
            p={5}
            flex="1"
            borderRadius={8}
            position={"relative"}
            overflow="hidden"
          >
            <Image
              position={"absolute"}
              top={"50%"}
              left={"50%"}
              transform={"translate(-50%, -50%)"}
              src={clientSignature ?? EmptySignature}
              alt="Client's Signature"
              maxW="100%"
              maxH="100%"
              objectFit="contain"
            />
          </Box>
          <Text mt={2} textAlign="start" color={"#878787"} ml={1}>
            Client Name: {clientNameOnSignature ?? "-"}
          </Text>
        </Box>
      </Flex>
    </Flex>
  );
};

export default Signature;
