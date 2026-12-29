import "./App.css";
import { Box, VStack, Grid, GridItem } from "@chakra-ui/react";
import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import SideBar from "./Pages/SideBar/SideBar";
import useAuthStore from "./store/AuthStore";
import { SideBarStore } from "./store/SideBarStore";
import Login from "./Pages/Authentication/Login";
import Navbar from "./Pages/NavBar/Navbar";

const App = () => {
  const { isSideBarCollapsed } = SideBarStore();

  const location = useLocation();

  const userStore = useAuthStore();

  if (!userStore.user) {
    return <Login />;
  }
  const [isDashboard, setIsDashboard] = useState(true);

  useEffect(() => {
    if (location.pathname === "/dashboard") {
      setIsDashboard(true);
    } else {
      setIsDashboard(false);
    }
  }, [location.pathname]);

  return (
    <>
      <Grid
        h="100vh"
        templateColumns={{
          base: "10% 90%",
          md: `${isSideBarCollapsed ? "5% 95%" : "15% 85%"}`,
        }}
        gap={5}
      >
        <GridItem h="100vh" bgColor={"grey.100"}>
          <SideBar />
        </GridItem>
        <GridItem h="100vh">
          <VStack w={"full"} h="100vh">
            <Navbar />
            <Box w={"full"} overflowX="hidden">
              <Outlet />
            </Box>
          </VStack>
        </GridItem>
      </Grid>
    </>
  );
};

export default App;
