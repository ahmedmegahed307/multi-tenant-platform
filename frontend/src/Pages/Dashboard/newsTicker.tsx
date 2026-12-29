import {
  Heading,
  Box,
  Spinner,
  HStack,
  Image,
  Flex,
  Center,
} from "@chakra-ui/react";
import newsArrow from "../../assets/icons/navbar/newsArrow.svg";
import useAuthStore from "../../store/AuthStore";
import { useState } from "react";
import useJobPerformanceReport from "../../hooks/AI/useJobPerformanceReport";
import useJobLocationReport from "../../hooks/AI/useJobLocationReport";
import useEngineerPerformanceReport from "../../hooks/AI/useEngineerPerformanceReport";
import useMaintenanceReport from "../../hooks/AI/useMaintenanceReport";
import useTravelVSWorkReport from "../../hooks/AI/useTravelVSWorkReport";
import useSystemAnalysisReport from "../../hooks/AI/useSystemAnalysisReport";
import { SideBarStore } from "../../store/SideBarStore";
import useAIReport from "../../hooks/Settings/AIReport/useAIReport";
import { EReportGoal } from "../../enums/EReportStatus";

export const NewsTicker = () => {
  const { data, isLoading: aiLoading, isError } = useAIReport(true);

  const { isSideBarCollapsed } = SideBarStore();

  const jobPerformance = useJobPerformanceReport();
  const locationReport = useJobLocationReport();
  const engineerPerformance = useEngineerPerformanceReport();
  const msReport = useMaintenanceReport();
  const travelVsWorkReport = useTravelVSWorkReport();
  const systemAnalysis = useSystemAnalysisReport();
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuthStore();
  const handleClick = async (userInput) => {
    setIsLoading(true);
    try {
      if (userInput === EReportGoal.ENGINEERPERFORMANCE) {
        await engineerPerformance.mutateAsync(user.companyId);
      } else if (userInput === EReportGoal.JOBPERFORMANCE) {
        await jobPerformance.mutateAsync(user.companyId);
      } else if (userInput === EReportGoal.MOSTUSEDSITE) {
        await locationReport.mutateAsync(user.companyId);
      } else if (userInput === EReportGoal.MOSTUSEDMS) {
        await msReport.mutateAsync(user.companyId);
      } else if (userInput === EReportGoal.SYSTEMANALYSIS) {
        await systemAnalysis.mutateAsync(user.companyId);
      } else if (userInput === EReportGoal.TRAVELVSWORK) {
        await travelVsWorkReport.mutateAsync(user.companyId);
      } else {
        await systemAnalysis.mutateAsync(user.companyId);
      }
    } catch (error) {
      console.error("Error:", error);
    }
    setIsLoading(false);
  };

  return (
    <Box
      h="45px"
      position="fixed"
      // left={isSideBarCollapsed ? "5%" : "15%"}
      left={
        isSideBarCollapsed
          ? "5%"
          : {
              base: "10%",
              md: "15%",
            }
      }
      bg="#03BAC6"
      width="100%"
      top="0"
      overflow="hidden"
      zIndex="999"
    >
      {isLoading ? (
        <Center>
          <Spinner
            size={"lg"}
            position="absolute"
            top="20%"
            left="40%"
            transform="translate(-50%, -50%)"
            zIndex="999"
            thickness="4px"
            speed="0.65s"
            emptyColor="Neutral.300"
            color="Primary.700"
          />
        </Center>
      ) : (
        <>
          <Box
            display="flex"
            w="200%"
            position="absolute"
            animation="scroll 15s linear infinite"
          >
            <HStack spacing={4} w="full" mt={3}>
              {data
                ?.filter((a) => a.status == "Active")
                .map((item, index) => (
                  <Flex key={index} align="center" mx={4}>
                    <Heading
                      fontFamily={"Staatliches"}
                      color="white"
                      fontSize="21px"
                      fontWeight="400"
                      whiteSpace="nowrap"
                      letterSpacing={"2.52px"}
                      textTransform={"capitalize"}
                      textDecor="underline"
                      onClick={() => handleClick(item.goal)}
                      _hover={{
                        cursor: "pointer",
                      }}
                    >
                      {item.title}
                    </Heading>
                    <Image src={newsArrow} alt="news arrow" ml={5} />
                  </Flex>
                ))}
            </HStack>
            <HStack spacing={4} w="full" mt={3}>
              {data
                ?.filter((a) => a.status == "Active")
                .map((item, index) => (
                  <Flex key={index} align="center" mx={4}>
                    <Heading
                      fontFamily={"Staatliches"}
                      color="white"
                      fontSize="21px"
                      fontWeight="400"
                      whiteSpace="nowrap"
                      letterSpacing={"2.52px"}
                      textTransform={"capitalize"}
                      textDecor="underline"
                      onClick={() => handleClick(item.goal)}
                      _hover={{
                        cursor: "pointer",
                      }}
                    >
                      {item.title}
                    </Heading>
                    <Image src={newsArrow} alt="news arrow" ml={5} />
                  </Flex>
                ))}
            </HStack>
          </Box>
          <style>
            {`
                @keyframes scroll {
                  0% {
                    transform: translateX(0);
                  }
                  100% {
                    transform: translateX(-50%);
                  }
                }
              `}
          </style>
        </>
      )}
    </Box>
  );
};
