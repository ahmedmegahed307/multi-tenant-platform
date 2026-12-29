import { useAdminPagedJobs } from "../../hooks/Jobs/useAdminJobs";

import { Grid, Card, Box, Spinner, Text } from "@chakra-ui/react";

import JobInfoCards from "./JobInfoCards";
import SLABreachMonitor from "./SLABreachMonitor";
import RecentJobs from "./RecentJobs";
import JobLocations from "./JobLocations";
import useSLABreachMonitor from "../../hooks/Settings/Company/SLA/useSLABreachMonitor";
import { useState } from "react";

const Dashboard = () => {
  // Open jobs
  const [page, setPage] = useState(1);

  const { data: jobs, isLoading } = useAdminPagedJobs(
    true,
    "",
    "Open",
    page,
    5,
  );
  // Real SLA monitoring
  const {
    data: slaJobs,
    isLoading: slaLoading,
    isError: slaError,
  } = useSLABreachMonitor();

  return (
    <Box className="joyride-welcome" zIndex={1000}>
      <Box mr={10} mt={2}>
        <JobInfoCards />

        <Grid
          templateColumns={{ base: "1fr", xl: "1fr 1fr" }}
          gap={4}
          p={2}
          mb={2}
        >
          <SLABreachMonitor
            jobs={slaJobs ?? []}
            isLoading={slaLoading}
            isError={slaError}
          />

          <JobLocations />
        </Grid>

        <Card mx="1.5" p={2} borderRadius={10} boxShadow="none">
          <Text fontWeight="bold" fontSize={16} p={2} pl={5}>
            Open Jobs
          </Text>

          {isLoading ? (
            <Box display="flex" justifyContent="center" alignItems="center">
              <Spinner
                size="xl"
                thickness="4px"
                speed="0.65s"
                emptyColor="Neutral.300"
                color="Primary.700"
              />
            </Box>
          ) : (
            <RecentJobs
              data={jobs?.listItems ?? []}
              page={page}
              totalPages={Math.ceil((jobs?.count ?? 0) / 5)}
              onPageChange={setPage}
            />
          )}
        </Card>
      </Box>
    </Box>
  );
};

export default Dashboard;
