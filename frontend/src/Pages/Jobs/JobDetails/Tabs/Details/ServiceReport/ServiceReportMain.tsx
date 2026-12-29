import { Text, HStack, Spacer, Card, Box } from "@chakra-ui/react";

import { Link, useParams } from "react-router-dom";
import { ArrowBackIcon } from "@chakra-ui/icons";

import IsLoading from "../../../../../GeneralComponents/IsLoading";
import IsError from "../../../../../GeneralComponents/IsError";
import ServiceReportDetails from "./ServiceReportDetails";
import ServiceReportPDF from "./ServiceReportPDF";
import useGetJobDetails from "../../../../../../hooks/Jobs/useGetJobDetails";
import useGetServiceReportDetails from "../../../../../../hooks/Jobs/useGetServiceReportDetails";
import useAuthStore from "../../../../../../store/AuthStore";

const ServiceReportMain = () => {
  const { user } = useAuthStore();
  const { id } = useParams();
  const {
    data: job,
    isLoading,
    isError,
  } = useGetServiceReportDetails(parseInt(id));
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) {
    return <IsError />;
  }
  console.log("jobms", job.jobMSs);

  return (
    <>
      <Card
        mr={12}
        mb={5}
        borderRadius={5}
        boxShadow={"none"}
        border={"none"}
        position={"relative"}
        p={5}
      >
        <Box mb={5}>
          <HStack
            fontSize={"14px"}
            align={"flex-start"}
            color={"Neutral.500"}
            spacing={0}
            _hover={{ color: "Primary.700" }}
          >
            <ArrowBackIcon mt={1} />
            <Link to={`/jobs/${id}`}>
              <Text>Back to job details</Text>
            </Link>

            <Spacer />
            <HStack>
              <ServiceReportPDF job={job} logo={user?.company?.logoUrl} />
            </HStack>
          </HStack>
        </Box>

        <ServiceReportDetails job={job} logo={user?.company?.logoUrl} />
      </Card>
    </>
  );
};

export default ServiceReportMain;
