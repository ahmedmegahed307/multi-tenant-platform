import {
  Box,
  Heading,
  Text,
  HStack,
  VStack,
  Image,
  Center,
} from "@chakra-ui/react";
import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import ServiceReportCoverIcon from "../../../../../../assets/icons/servicereport/ServiceReportCoverIcon";
interface Props {
  logo: any;
}
const ServiceReportCover = ({ logo }: Props) => {
  return (
    <>
      <Box h={28} bgColor={"#D2FCFF"}>
        <Center>
          <Image
            mt={35}
            src={logo ?? clientLogo}
            h={12}
            backgroundColor={"transparent"}
          />
        </Center>
      </Box>

      <Box h={"150px"} bgColor={"white"}>
        <Center pt={10}>
          <Heading fontSize={42}>Service Report</Heading>
        </Center>
      </Box>
      <Box h={700} bgColor={"#E8F9FB"} px={20} mx={5}>
        <Center pt={20}>
          <Image
            as={ServiceReportCoverIcon}
            h={10}
            backgroundColor={"transparent"}
          />
        </Center>
      </Box>

      {/* <Box>
        <Center mt={20}>
          <HStack spacing={60}>
            <VStack align={"start"}>
              <Text fontSize={"xl"} fontWeight={"bold"}>
                Client Name
              </Text>
              <Text fontSize={"xl"} fontWeight={"bold"}>
                
              </Text>
            </VStack>
            <VStack align={"start"}>
              <Text fontSize={"xl"} fontWeight={"bold"}>
                Lorem ipsum
              </Text>
              <Text fontSize={"xl"} fontWeight={"bold"}>
                Dolor sit amet
              </Text>
            </VStack>
          </HStack>
        </Center>
      </Box> */}
    </>
  );
};

export default ServiceReportCover;
