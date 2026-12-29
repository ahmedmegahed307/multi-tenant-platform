import "./App.css";
import { Box, VStack, Grid, GridItem } from "@chakra-ui/react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import CheckJobInfoPopUp from "./Pages/AIPopUps/CheckJobInfoPopUp";
import TopNav from "./Pages/NavBar/TopNav";
import SideBar from "./Pages/SideBar/SideBar";
import useAuthStore from "./store/AuthStore";
import { SideBarStore } from "./store/SideBarStore";
import { AICheckCreateJobInfoStore } from "./store/AICheckCreateJobInfoStore";
import WelcomeModal from "./Pages/WelcomeModal/WelcomeModal";
import { NewsTicker } from "./Pages/Dashboard/newsTicker";
import Login from "./Pages/Authentication/Login";
import Joyride, {
  ACTIONS,
  CallBackProps,
  EVENTS,
  STATUS,
  Step,
} from "react-joyride";
import { useDashboardJoyrideStore } from "./store/joyride/dashboardJoyrideStore";
import TopNavWithOpenAI from "./Pages/NavBar/TopNavWithOpenAI";
import { brandShortName } from "./statics/brand";

const App = () => {
  const { isSideBarCollapsed } = SideBarStore();
  const { user, startTourGuide } = useAuthStore();

  //joyride
  const [run, setRun] = useState(false);
  const dashboardJoyrideStore = useDashboardJoyrideStore();
  // useEffect(() => {
  //   dashboardJoyrideStore.setSteps(user.firstName);
  // }, []);

  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (
        !dashboardJoyrideStore.isDone &&
        location.pathname === "/dashboard" &&
        startTourGuide
      )
        dashboardJoyrideStore.setRunToTrue();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const steps: Step[] = [
    {
      target: ".joyride-welcome",
      title: `Welcome To ${brandShortName}`,
      content:
        "we will guide you through the platform. Click next to continue.",
      disableBeacon: true,
      disableCloseOnEsc: true,
      hideBackButton: true,
      placement: "center",
    },
    {
      target: ".joyride-jobs-tab",
      title: "Jobs Tab",
      content: "This is the Jobs tab. Click here to view your jobs.",
    },
    {
      target: ".joyride-new-job-button",
      title: "Add Job",
      content: "Click this button to log a job.",
    },
    {
      target: ".joyride-client-site-dropdown",
      title: "Client/Site",
      content: "Select a client and site from this dropdown.",
      placement: "right",
    },
    {
      target: ".joyride-job-type-dropdown",
      title: "JobType/SubType",
      content: "Select the type and subtype of the job here.",
      placement: "right",
    },
    {
      target: ".joyride-contact-dropdown",
      title: "Contact",
      content: "Select a contact related to the job.",
      placement: "right",
    },
    {
      target: ".joyride-address",
      title: "Address",
      content: "The address of the selected site will appear here.",
      placement: "right",
    },
    {
      target: ".joyride-issues-tab",
      title: "Issues Tab",
      content: "Add issues for the job in this tab.",
      placement: "top",
    },
    {
      target: ".joyride-assign-tab",
      title: "Assign Tab",
      content: "Assign engineers to the job in this tab.",
      placement: "top",
    },

    {
      target: ".joyride-log-button",
      title: "Log Job",
      content: "Click this button to log the job.",
      placement: "bottom",
    },
  ];

  const navigate = useNavigate();

  const handleJoyrideCallback = (data: CallBackProps) => {
    const { status, index, action } = data;
    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      setRun(false);
    } else if (index === 2 && action === "next") {
      navigate("/jobs");
    } else if (index === 3 && action === "next") {
      navigate("/jobs/addJob");
    }
  };
  const startJobJoyride = async (data: CallBackProps) => {
    const { status, action, index, type } = data;

    if (status === STATUS.FINISHED || status === STATUS.SKIPPED) {
      dashboardJoyrideStore.setToDone();
      dashboardJoyrideStore.setRunToFalse();
      return;
    }

    if (type === EVENTS.STEP_AFTER) {
      if (index === 2) {
        navigate("/jobs");
      }
      if (index === 6 && action === "next") {
        navigate("/jobs/addJob");
        setTimeout(() => {
          dashboardJoyrideStore.setStepIndex(index + 1);
        }, 500);
      } else if (index === 7 && action === "prev") {
        navigate("/jobs");
        setTimeout(() => {
          dashboardJoyrideStore.setStepIndex(index + 1);
        }, 500);
      } else {
        dashboardJoyrideStore.setStepIndex(
          index + (action === ACTIONS.PREV ? -1 : 1),
        );
      }
    } else if (type === EVENTS.TARGET_NOT_FOUND) {
      dashboardJoyrideStore.setStepIndex(index + 1);
    }
  };

  const userStore = useAuthStore();

  const {
    setIsConfirmCreateJobPopUp,
    isConfirmCreateJobPopUp,
    jobInfoFromBackend,
  } = AICheckCreateJobInfoStore();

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
      {/*
     
      <Joyride
        steps={dashboardJoyrideStore.dashboardSteps}
        continuous={true}
        run={dashboardJoyrideStore.run}
        callback={startJobJoyride}
        showProgress={false}
        hideCloseButton
        hideBackButton
        disableScrolling
        disableCloseOnEsc
        styles={dashboardJoyrideStore.styles}
      />
      <Joyride
        steps={steps}
        run={run}
        callback={handleJoyrideCallback}
        continuous
        showProgress={true}
        hideCloseButton
        showSkipButton={false}
        disableOverlay
        styles={{
          options: {
            zIndex: 100000,
            arrowColor: "#292A2A",
            backgroundColor: "#292A2A",
            textColor: "#fff",
            primaryColor: "#00ABB6",
            overlayColor: "rgba(0, 0, 0, 0.3)",
          },

          buttonNext: {
            backgroundColor: "#00ABB6",
            color: "#fff",
            fontSize: "16px",
            padding: "10px 16px",
            marginRight: "10px",
            borderRadius: "8px",
            height: "40px",
          },
          buttonBack: {
            color: "#fff",
            fontSize: "16px",
            marginRight: "10px",
            height: "40px",
          },
          tooltip: {
            boxShadow: "0px 6px 12px rgba(0, 0, 0, 0.5)",
            borderRadius: "8px",
            padding: "16px",
          },
          tooltipTitle: {
            fontSize: "16px",
            fontWeight: "bold",
            textAlign: "start",
            marginLeft: "8px",
          },
          tooltipContent: {
            fontSize: "14px",
            color: "#E2E8F0",
            textAlign: "start",
          },
          buttonClose: {
            color: "#fff",
            fontSize: "16px",
          },
          tooltipFooter: {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          },
        }}
        locale={{
          back: "Previous",
          next: "Next",
          last: "Finish",
          close: "Close",
        }}
      />

     */}
      {/* {isDashboard && <NewsTicker />} */}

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
            {/* {!isDashboard && <TopNavWithOpenAI />} */}
            <TopNavWithOpenAI />
            <Box w={"full"} overflowX="hidden">
              <Outlet />
            </Box>
          </VStack>
        </GridItem>
      </Grid>

      {/* {userStore.isFirstLogin && <WelcomeModal />} */}

      {isConfirmCreateJobPopUp && (
        <CheckJobInfoPopUp
          isOpen={isConfirmCreateJobPopUp}
          jobInfoFromBackend={jobInfoFromBackend}
          onClose={() => setIsConfirmCreateJobPopUp(false)}
        />
      )}
    </>
  );
};

export default App;
