import {
  Button,
  Card,
  Grid,
  Heading,
  HStack,
  Text,
  VStack,
} from "@chakra-ui/react";
import useEngineer from "../../hooks/Settings/User/useEngineer";
import useGetJobCounts from "../../hooks/Jobs/useGetJobCounts";
import openJobs from "../../assets/icons/dashbord/openjobs.svg";
import assignedJobs from "../../assets/icons/dashbord/assignedJobs.svg";
import closedJobs from "../../assets/icons/dashbord/closedJobs.svg";
import pendingJobs from "../../assets/icons/dashbord/pendingJobs.svg";
import engineerCount from "../../assets/icons/dashbord/engineerCount.svg";
import { NavLink, useNavigate } from "react-router-dom";
import { EJoyrideClassNames } from "../../enums/EJoyrideClassNames";
import { AddIcon } from "@chakra-ui/icons";

const JobInfoCards = () => {
  const { data: jobsCount } = useGetJobCounts();
  const { data: users } = useEngineer(true);
  const navigate = useNavigate();

  return (
    <Grid templateColumns={{ base: "1fr", xl: "1fr" }} p={2} mt={2}>
      <Grid
        templateColumns={{
          base: "repeat(1, 1fr)",
          md: "repeat(2,1fr)",
          lg: "repeat(3,1fr)",
          xl: "repeat(5,1fr)",
        }}
        gap={4}
        className={EJoyrideClassNames.JOYRIDE_JOBINFOCARDS}
      >
        <Card
          borderRadius={10}
          align={"center"}
          boxShadow={"none"}
          minH={"100px"}
          minW={"200px"}
          _hover={{
            cursor: "pointer",
          }}
          onClick={() => navigate("/jobs/addJob")}
          justifyContent={"center"}
          bgColor={"#00ABB6"}
          color={"white"}
          fontWeight={"bold"}
          fontSize={"lg"}
        >
          <HStack>
            <AddIcon fontSize={"14"} color={"white"} />
            <Text>New Job</Text>
          </HStack>
        </Card>
        <Card
          borderRadius={10}
          align={"center"}
          boxShadow={"none"}
          minH={"100px"}
          minW={"200px"}
          _hover={{
            cursor: "pointer",
          }}
          onClick={() => navigate("/jobs", { state: { status: "Open" } })}
        >
          <HStack spacing={6} pt={4}>
            <img src={openJobs} alt="open jobs" />
            <VStack align={"start"}>
              <Text fontSize={"sm"} pt={4}>
                Open Jobs
              </Text>
              <Heading size={"lg"} fontWeight={"bold"}>
                {jobsCount?.OPEN ?? 0}
              </Heading>
            </VStack>
          </HStack>
        </Card>
        <Card
          borderRadius={10}
          align={"center"}
          boxShadow={"none"}
          minH={"100px"}
          minW={"200px"}
          _hover={{
            cursor: "pointer",
          }}
          onClick={() => navigate("/jobs", { state: { status: "Assigned" } })}
        >
          <HStack spacing={6} pt={4}>
            <img src={assignedJobs} alt="open jobs" />
            <VStack align={"start"}>
              <Text fontSize={"sm"} pt={4}>
                Assigned Jobs
              </Text>
              <Heading size={"lg"} fontWeight={"bold"}>
                {jobsCount?.ASSIGNED ?? 0}
              </Heading>
            </VStack>
          </HStack>
        </Card>
        <Card
          borderRadius={10}
          align={"center"}
          boxShadow={"none"}
          minH={"100px"}
          minW={"200px"}
          _hover={{
            cursor: "pointer",
          }}
          onClick={() => navigate("/jobs", { state: { status: "Resolved" } })}
        >
          <HStack spacing={6} pt={4}>
            <img src={pendingJobs} alt="open jobs" />
            <VStack align={"start"}>
              <Text fontSize={"sm"} pt={4}>
                Resolved Jobs
              </Text>
              <Heading size={"lg"} fontWeight={"bold"}>
                {jobsCount?.RESOLVED ?? 0}
              </Heading>
            </VStack>
          </HStack>
        </Card>
        <Card
          borderRadius={10}
          align={"center"}
          boxShadow={"none"}
          minH={"100px"}
          minW={"200px"}
          _hover={{
            cursor: "pointer",
          }}
          onClick={() => navigate("/jobs", { state: { status: "Closed" } })}
        >
          <HStack spacing={6} pt={4}>
            <img src={closedJobs} alt="open jobs" />
            <VStack align={"start"}>
              <Text fontSize={"sm"} pt={4}>
                Closed Jobs
              </Text>
              <Heading size={"lg"} fontWeight={"bold"}>
                {jobsCount?.CLOSED ?? 0}
              </Heading>
            </VStack>
          </HStack>
        </Card>

        {/* <Card
          borderRadius={10}
          align={"center"}
          boxShadow={"none"}
          minH={"100px"}
          minW={"200px"}
        >
          <HStack spacing={6} pt={4}>
            <img src={engineerCount} alt="open jobs" />
            <VStack align={"start"}>
              <Text fontSize={"sm"} pt={4}>
                Total Engineers
              </Text>
              <Heading size={"lg"} fontWeight={"bold"}>
                {users?.filter((user) => user.userRoleId === 5).length ?? 0}
              </Heading>
            </VStack>
          </HStack>
        </Card> */}
      </Grid>
    </Grid>
  );
};

export default JobInfoCards;
