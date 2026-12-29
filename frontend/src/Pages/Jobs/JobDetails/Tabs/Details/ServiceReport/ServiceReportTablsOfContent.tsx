import { Box, Heading, Text, HStack, Divider } from "@chakra-ui/react";
const ServiceReportTablsOfContent = () => {
  return (
    <>
      <Box h={"200px"} bgColor={"#D2FCFF"}>
        <Heading fontSize={42} pt={20} pl={10}>
          Table Of Contents
        </Heading>
      </Box>
      <Box mt={10} pl={10}>
        <Divider mb={5} mt={10} w={"96%"} />
        <HStack spacing={16}>
          <Text color={"#00ABB6"} fontSize={"xl"} fontWeight={"bold"}>
            1.
          </Text>
          <Text fontSize={"xl"} fontWeight={"bold"}>
            Table Of Content
          </Text>
        </HStack>
        <Divider mb={5} mt={10} w={"96%"} />
        <HStack spacing={16}>
          <Text color={"#00ABB6"} fontSize={"xl"} fontWeight={"bold"}>
            2.
          </Text>
          <Text fontSize={"xl"} fontWeight={"bold"}>
            Work Docket
          </Text>
        </HStack>
        <Divider mb={5} mt={10} w={"96%"} />
        <HStack spacing={16}>
          <Text color={"#00ABB6"} fontSize={"xl"} fontWeight={"bold"}>
            3.
          </Text>
          <Text fontSize={"xl"} fontWeight={"bold"}>
            Maintenance Sheet
          </Text>
        </HStack>
        <Divider mb={5} mt={10} w={"96%"} />
        <HStack spacing={16}>
          <Text color={"#00ABB6"} fontSize={"xl"} fontWeight={"bold"}>
            4.
          </Text>
          <Text fontSize={"xl"} fontWeight={"bold"}>
            Attachments and Photos
          </Text>
        </HStack>
        <Divider mb={5} mt={10} w={"96%"} />
        <HStack spacing={16}>
          <Text color={"#00ABB6"} fontSize={"xl"} fontWeight={"bold"}>
            5.
          </Text>
          <Text fontSize={"xl"} fontWeight={"bold"}>
            Terms and Conditions
          </Text>
        </HStack>
        <Divider mb={5} mt={10} w={"96%"} />
      </Box>
    </>
  );
};

export default ServiceReportTablsOfContent;
