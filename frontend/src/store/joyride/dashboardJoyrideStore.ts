import { Step } from "react-joyride";
import { create } from "zustand";
import { EJoyrideClassNames } from "../../enums/EJoyrideClassNames";

interface UseDashboardJoyrideStore {
  run: boolean;
  dashboardSteps: any[];
  isDone: boolean;
  setRunToTrue: () => void;
  setRunToFalse: () => void;
  setSteps: (name: string) => void;
  setToDone: () => void;
  setStepIndex: (indexGiven: number) => void;
  currentIndex: number;
  styles: any;
}

const getDashboardSteps = (name: string) => {
  return [
    {
      target: "." + EJoyrideClassNames.JOYRIDE_DASHBOARD,
      title: `Welcome, ${name}`,
      content:
        "Track your jobs, view key stats, and manage your workflow seamlessly.",
      disableBeacon: true,
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_AITAB,
      title: "AI Search Bar 🧠💬",
      content:
        "Up here, you can type or speak commands - try 'Show me the job performance report' and let AI do the work!",
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_JOBINFOCARDS,
      title: "Job Status Overview 📊",
      content:
        "Here's a quick glance at your job stats - open, assigned, closed, pending, and total engineers. Easy tracking!",
    },
    // {
    //   target: "." + EJoyrideClassNames.JOYRIDE_ADDNEWJOB,
    //   title: "New Job Creation 💼",
    //   content:
    //     "To get started, click 'Add New Job' to create your first job or explore the list for insights.",
    // },
    // {
    //   target: "." + EJoyrideClassNames.JOYRIDE_QUICKSTARTGUIDE,
    //   title: "Quick Start Guide 🎥",
    //   content: "New here? Click 'Watch now!' for a quick walkthrough.",
    // },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_JOBS_TAB,
      title: "Manage All Jobs",
      content: 'View and manage all your jobs here. Search, filter, update tasks, or add a new job!',
      disableBeacon: true,
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_JOBSTATUSFILTERS,
      title: "Job Status Filters 🔍",
      content: 'Use these filters to sort jobs based on their status (e.g., Open, Closed, Pending). This helps you focus on the most relevant jobs.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_JOBLIST,
      title: "View All Created Jobs 📋",
      content: 'Use these filters to sort jobs based on their status (e.g., Open, Closed, Pending). This helps you focus on the most relevant jobs.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_NEW_JOB_BUTTON,
      title: "Create a New Job ➕",
      content: 'Click the "+ New Job" button to add a new job and fill in its details.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_CLIENT_SITE_DROPDOWN,
      title: "",
      content: '',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_CLIENT_SITE_DROPDOWN,
      title: "Select Client / Site 🏢",
      content: 'Choose the client or site where the job will take place. This ensures accurate job tracking and reporting.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_JOB_TYPE_DROPDOWN,
      title: "Define Job Type & Sub Type ⚙️",
      content: 'Specify the type and sub-type of the job to categorize and manage tasks efficiently.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_CONTACT_DROPDOWN,
      title: "Choose a Contact Person 👥",
      content: 'Select the main contact for this job. This helps in communication and coordination with the right person.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_ADDRESS,
      title: "Auto-Filled Site Address 📍",
      content: 'The site address will be auto-filled once you select a client/site. Double-check for accuracy!',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_ISSUES_TAB,
      title: "Report Issues Clearly ❗",
      content: 'Add job-related issues for better troubleshooting and resolution tracking.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_ASSIGN_TAB,
      title: "Assign to the Right Person 👤",
      content: 'Assign this job to an available engineer or team member to ensure smooth execution.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_SAVE_BUTTONS,
      title: "Final Step: Save Your Job! 🎯",
      content: 'Once all details are filled, click Save to create the job. Need to start over? Click Cancel to discard changes.',
    },
    {
      target: "." + EJoyrideClassNames.JOYRIDE_SAVE_BUTTONS,
      title: "Congratulations!🎉",
      content: "You're ready!🚀 Now you can start working and explore all the system features with ease.",
      placement: "center",
    },
  ];
};

export const useDashboardJoyrideStore = create<UseDashboardJoyrideStore>(
  (set) => ({
    setRunToTrue: () => set({ run: true }),
    setRunToFalse: () => set({ run: false }),
    setSteps: (name: string) =>
      set({ dashboardSteps: getDashboardSteps(name) }),
    setToDone: () => set({ isDone: true }),
    setStepIndex: (indexGiven: number) => set({ currentIndex: indexGiven }),
    currentIndex: 0,
    isDone: false,
    dashboardSteps: [],
    run: false,
    styles: {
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
        textAlign: "start" as "start",
        marginLeft: "8px",
      },
      tooltipContent: {
        fontSize: "14px",
        color: "#E2E8F0",
        textAlign: "start" as "start",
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
    },
  })
);
