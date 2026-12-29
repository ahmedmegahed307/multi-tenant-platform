import { Box, Heading, Text, HStack, Badge, Image } from "@chakra-ui/react";
import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import TermsAndConditions from "../../../../../../assets/icons/servicereport/TermsAndConditions";

interface Props {
  logo: any;
  terms: string;
}

const ServiceReportTermsAndConditions = ({ logo, terms }: Props) => {
  return (
    <Box width="100%" bg="white" overflow="visible">
      {/* Header */}{" "}
      <Box
        bg="#E8F9FB"
        px={5}
        py={6}
        mb={5}
        position="relative"
        minHeight="120px"
        boxSizing="border-box"
      >
        {" "}
        <HStack align="center" spacing={3} minHeight="64px" pr="150px">
          {" "}
          <Badge
            p={3}
            borderRadius="full"
            bg="#03BAC6"
            display="flex"
            alignItems="center"
            justifyContent="center"
            flexShrink={0}
          >
            {" "}
            <TermsAndConditions />{" "}
          </Badge>
          <Heading fontSize="22px" lineHeight="1.4" mb={0} whiteSpace="normal">
            Terms and Conditions
          </Heading>
        </HStack>
        <Image
          src={logo ?? clientLogo}
          position="absolute"
          top="50%"
          right={6}
          transform="translateY(-50%)"
          maxH="48px"
          maxW="130px"
          objectFit="contain"
          backgroundColor="transparent"
        />
      </Box>
      {/* Terms content */}
      <Box
        mx={5}
        pb={5}
        overflow="visible"
        fontSize="14px"
        lineHeight="1.6"
        sx={{
          "& p": {
            marginBottom: "8px",
            lineHeight: "1.6",
          },
          "& ul, & ol": {
            paddingLeft: "24px",
            marginBottom: "8px",
          },
          "& li": {
            marginBottom: "4px",
            breakInside: "avoid",
          },
          "& h1, & h2, & h3, & h4": {
            lineHeight: "1.4",
            marginBottom: "8px",
          },
          "& img": {
            maxWidth: "100%",
            height: "auto",
          },
        }}
      >
        {terms ? (
          <Box dangerouslySetInnerHTML={{ __html: terms }} />
        ) : (
          <Text fontSize="14px" lineHeight="1.6">
            No terms and conditions available.
          </Text>
        )}
      </Box>
    </Box>
  );
};

export default ServiceReportTermsAndConditions;
