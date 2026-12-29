import {
  Avatar,
  Box,
  Divider,
  Flex,
  HStack,
  Text,
  VStack,
  useBreakpointValue,
} from "@chakra-ui/react";
import moment from "moment";
import NoResultFound from "../../../../GeneralComponents/NoResultFound";
import useGetJobHistory from "../../../../../hooks/Jobs/useGetJobHistory";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import { formatDateToIrishDate } from "../../../../../utilities/formatDateToIrishDate";

interface Props {
  jobId: number;
}

const History = ({ jobId }: Props) => {
  const { data: history, isLoading, isError } = useGetJobHistory(jobId);
  const isMobile = useBreakpointValue({ base: true, md: false });
  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;
  if (history?.length === 0) {
    return <NoResultFound title="history" />;
  }

  return (
    <>
      <VStack align="flex-start" fontSize={14}>
        {history?.map((item, index) => {
          return (
            <Flex
              key={index}
              flexDirection={isMobile ? "column" : "row"}
              alignItems="start"
              justify="space-between"
              width={{
                base: "100%",
                lg: "60%",
              }}
              position={"relative"}
              mb={10}
            >
              <HStack>
                <Avatar
                  size={"sm"}
                  name={
                    item?.createdByUser?.fullName +
                    " " +
                    item?.createdByUser?.lastName
                  }
                  src="https://bit.ly/broken-lisdsdsdnk"
                />
                <Text color="Neutral.600">
                  {item?.createdByUser?.firstName +
                    " " +
                    item?.createdByUser?.lastName}
                </Text>
              </HStack>
              <Text
                color="Neutral.600"
                width={{
                  base: "100%",
                  md: "30%",
                }}
                mt={isMobile ? 2 : 0}
              >
                {item.comments}
              </Text>
              <Text color="Neutral.500" mt={isMobile ? 2 : 0}>
                {formatDateToIrishDate(item?.createdAt.toString())}
              </Text>
              {index !== history.length - 1 && (
                <Box height="30px" pl={4} position={"absolute"} bottom={-10}>
                  <Divider
                    borderColor="#BDBDBD"
                    orientation="vertical"
                    borderWidth="3px"
                    borderStyle={"none none none dotted"}
                  />
                </Box>
              )}
            </Flex>
          );
        })}
      </VStack>
    </>
  );
};

export default History;
