import { Text, HStack, Spacer, Card, Box } from "@chakra-ui/react";

import { Link, useParams } from "react-router-dom";
import { ArrowBackIcon } from "@chakra-ui/icons";

import WorkDocketDetails from "./WorkDocketDetails";
import WorkDocketPDF from "./WorkDocketPDF";
import IsLoading from "../../../../../GeneralComponents/IsLoading";
import IsError from "../../../../../GeneralComponents/IsError";
import useGetWorkDocketDetails from "../../../../../../hooks/Jobs/useGetWorkDocketDetails";
import useAuthStore from "../../../../../../store/AuthStore";

const WorkDocketMain = () => {
  const { user } = useAuthStore();
  const { id } = useParams();
  const {
    data: job,
    isLoading,
    isError,
  } = useGetWorkDocketDetails(parseInt(id));
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) {
    return <IsError />;
  }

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
              <WorkDocketPDF job={job} logo={user?.company?.logoUrl} />
            </HStack>
          </HStack>
        </Box>

        <WorkDocketDetails job={job} logo={user?.company?.logoUrl} />
      </Card>
    </>
  );
};

export default WorkDocketMain;
