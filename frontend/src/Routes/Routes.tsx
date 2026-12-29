import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Login from "../Pages/Authentication/Login";

import JobList from "../Pages/Jobs/JobList/JobList";

import CompanyInfo from "../Pages/Settings/Company/CompanyInfo";
import UserInfo from "../Pages/Settings/Users/UserInfo/UserInfo";
import UsersMain from "../Pages/Settings/Users/UsersMain";
import JobTypesMain from "../Pages/Settings/JobTypes/JobTypesMain";
import CreateJobMain from "../Pages/Jobs/CreateJob/CreateJobMain";
import AssetManufacturerMain from "../Pages/Settings/Asset/AssetManufacturer/AssetManufacturerMain";
import AssetTypeMain from "../Pages/Settings/Asset/AssetType/AssetTypeMain";
import AssetModelMain from "../Pages/Settings/Asset/AssetModel/AssetModelMain";
import AssetMain from "../Pages/Settings/Asset/MainAsset/AssetMain";
import ProductCategoryMain from "../Pages/Settings/Product/ProductCategory/ProductCategoryMain";
import ProductMain from "../Pages/Settings/Product/MainProduct/ProductMain";
import JobInfo from "../Pages/Jobs/JobDetails/JobInfo";
import ClientInfo from "../Pages/Settings/Clients/ClientInfo/ClientInfo";
import ClientContactsMain from "../Pages/Settings/Clients/ClientInfo/ClientContacts/ClientContactsMain";
import ClientAssetsMain from "../Pages/Settings/Clients/ClientInfo/ClientAssets/ClientAssetsMain";
import JobSubTypesMain from "../Pages/Settings/JobSubTypes/JobSubTypesMain";
import JobQuery from "../Pages/Reports/JobQuery/JobQuery";
import PPMMain from "../Pages/PPM/PPMMain";
import AddContract from "../Pages/PPM/Contracts/AddContract";
import EditContract from "../Pages/PPM/Contracts/EditContract/EditContract";
import AllNotifications from "../Pages/NavBar/Notification/AllNotifications";
import SupportMain from "../Pages/Support/SupportMain";
import SupportTicketDetail from "../Pages/Support/SupportTicketDetail";
import { SUPPORT_TICKETS_ENABLED } from "../statics/features";
import TimeSheet from "../Pages/Reports/TimeSheet/TimeSheet";
import Dashboard from "../Pages/Dashboard/Dashboard";
import HomePageMain from "../Pages/HomePage/HomePageMain";
import CalendarMain from "../Pages/Scheduler/CalendarMain";
import ContactUs from "../Pages/HomePage/ContactUs/ContactUsPage";
import WhyChooseUsPage from "../Pages/HomePage/WhyChooseUs/WhyChooseUsPage";
import GetStarted from "../Pages/HomePage/GetStarted/GetStarted";
import BookADemoPage from "../Pages/HomePage/BookADemo/BookADemoPage";
import ClientPortalApp from "../Pages/ClientPortal/ClientPortalApp";
import PortalOpenJobs from "../Pages/ClientPortal/PortalJobs/PortalOpenJobs";
import PortalAssignedJobs from "../Pages/ClientPortal/PortalJobs/PortalAssignedJobs";
import PortalResolvedJobs from "../Pages/ClientPortal/PortalJobs/PortalResolvedJobs";
import PortalClosedJobs from "../Pages/ClientPortal/PortalJobs/PortalClosedJobs";
import PortalCancelledJobs from "../Pages/ClientPortal/PortalJobs/PortalCancelledJobs";
import PortalPendingJobs from "../Pages/ClientPortal/PortalJobs/PortalPendingJobs";
import PortalCalendar from "../Pages/ClientPortal/PortalScheduler/PortalCalendar";
import ClientPortalContactsMain from "../Pages/ClientPortal/PortalSettings/Contacts/ClientPortalContactsMain";
import ClientPortalInfo from "../Pages/ClientPortal/PortalSettings/Account/ClientPortalInfo";
import ClientPortalNewRequest from "../Pages/ClientPortal/PortalNewRequest/ClientPortalNewRequest";
import ClientPortalLogin from "../Pages/ClientPortal/PortalAuth/ClientPortalLogin";
import PortalAllJobs from "../Pages/ClientPortal/PortalJobs/PortalAllJobs";
import MaintenanceSheetMain from "../Pages/Settings/MaintenanceSheet/MaintenanceSheetMain";
import UpdateMaintenanceSheet from "../Pages/Settings/MaintenanceSheet/UpdateMaintenanceSheet/UpdateMaintenanceSheet";
import JobMaintenanceSheetDetails from "../Pages/Jobs/JobDetails/Tabs/MaintenanceSheet/JobMaintenanceSheetDetails";
import PreviewMaintenanceSheet from "../Pages/Settings/MaintenanceSheet/PreviewMaintenanceSheet";
import Industries from "../Pages/HomePage/Industries/Industries";
import AboutUs from "../Pages/HomePage/AboutUs/AboutUs";
import NotificationMain from "../Pages/Settings/Notification/MainNotification/NotificationMain";
import NotificationGroupMain from "../Pages/Settings/Notification/NotificationGroup/NotificationGroupMain";
import WorkDocketMain from "../Pages/Jobs/JobDetails/Tabs/Details/WorkDocket/WorkDocketMain";
import ServiceReportMain from "../Pages/Jobs/JobDetails/Tabs/Details/ServiceReport/ServiceReportMain";
import ClientsMain from "../Pages/Settings/Clients/ClientsMain";
import GlobalSettingsMain from "../Pages/GlobalSettings/GlobalSettingsMain";
import DynamicTable from "../Pages/GeneralComponents/DynamicTable";
import AIReportMain from "../Pages/Settings/AIReport/AIReportMain";
import ConfirmRegistration from "../Pages/Authentication/ConfirmRegistration";
import SignupConfirmation from "../Pages/Authentication/SignupConfirmation";
import ForgotPassword from "../Pages/Authentication/ForgotPassword";
import SignUp from "../Pages/Authentication/SignUp";
import Privacy from "../Pages/HomePage/Privacy/Privacy";
import ProductPage from "../Pages/HomePage/Product/ProductPage";
import IntegrationPage from "../Pages/HomePage/Integration/IntegrationPage";
import SolutionsPage from "../Pages/HomePage/Solutions/SolutionsPage";
import Blogs from "../Pages/HomePage/Blog/Blogs";
import Terms from "../Pages/HomePage/Terms/Terms";
import Careers from "../Pages/HomePage/Careers/Careers";
import JobClosingDelayMain from "../Pages/Settings/JobClosingDelay/JobClosingDelayMain";
import ClientContractMain from "../Pages/Settings/ClientContract/ClientContractMain";

import ClientContractDetails from "../Pages/Settings/ClientContract/ClientContractDetails/ClientContractDetails";
import PMGeneratorMain from "../Pages/Settings/PMGenerator/PMGeneratorMain";
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePageMain />,
  },
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/dashboard",
        element: <Dashboard />,
      },
      {
        path: "/jobs",
        element: <JobList />,
      },
      {
        path: "/jobs/addJob",
        element: <CreateJobMain />,
      },

      {
        path: "/scheduler",
        element: <CalendarMain />,
      },

      {
        path: "/jobs/:id",
        element: <JobInfo />,
      },
      {
        path: "/reports/jobQuery",
        element: <JobQuery />,
      },
      {
        path: "/reports/timeSheet",
        element: <TimeSheet />,
      },
      {
        path: "/reports/dynamic",
        element: <DynamicTable />,
      },
      {
        path: "/notifications",
        element: <AllNotifications />,
      },
      ...(SUPPORT_TICKETS_ENABLED
        ? [
            {
              path: "/support",
              element: <SupportMain />,
            },
            {
              path: "/support/:id",
              element: <SupportTicketDetail />,
            },
          ]
        : []),
      {
        path: "/jobs/:id/workDocket",
        element: <WorkDocketMain />,
      },
      {
        path: "/jobs/:id/serviceReport",
        element: <ServiceReportMain />,
      },
      {
        path: "/jobs/:id/ms/:id",
        element: <JobMaintenanceSheetDetails />,
      },
    ],
  },
  //marketing pages
  {
    path: "/contactUs",
    element: <ContactUs />,
  },
  {
    path: "/industries",
    element: <Industries />,
  },
  { path: "/aboutus", element: <AboutUs /> },
  {
    path: "/whyChooseUs",
    element: <WhyChooseUsPage />,
  },

  {
    path: "/privacy",
    element: <Privacy />,
  },
  {
    path: "/getStarted",
    element: <GetStarted />,
  },
  {
    path: "/product",
    element: <ProductPage />,
  },
  {
    path: "/integration",
    element: <IntegrationPage />,
  },
  {
    path: "/solutions",
    element: <SolutionsPage />,
  },
  {
    path: "/blog",
    element: <Blogs />,
  },
  {
    path: "/terms",
    element: <Terms />,
  },
  {
    path: "/careers",
    element: <Careers />,
  },
  {
    path: "/quick-demo",
    element: <BookADemoPage />,
  },

  //global settings
  {
    path: "/globalSettings",
    element: <GlobalSettingsMain />,
    children: [
      { index: true, element: <UserInfo /> },
      {
        path: "/globalSettings/company/info",
        element: <CompanyInfo />,
      },
      {
        path: "/globalSettings/users",
        element: <UsersMain />,
      },
      {
        path: "/globalSettings/clients/:id",
        element: <ClientInfo />,
      },
      {
        path: "/globalSettings/clients",
        element: <ClientsMain />,
      },

      {
        path: "/globalSettings/clientContracts",
        element: <ClientContractMain />,
      },
      {
        path: "/globalSettings/clientContracts/:id",
        element: <ClientContractDetails />,
      },
      {
        path: "/globalSettings/pmGenerator",
        element: <PMGeneratorMain />,
      },
      {
        path: "/globalSettings/clients/:id/assets",
        element: <ClientAssetsMain />,
      },

      {
        path: "/globalSettings/jobTypes",
        element: <JobTypesMain />,
      },
      {
        path: "/globalSettings/jobSubTypes",
        element: <JobSubTypesMain />,
      },
      {
        path: "/globalSettings/maintenanceSheet",
        element: <MaintenanceSheetMain />,
      },
      {
        path: "/globalSettings/maintenanceSheet/:id/preview",

        element: <PreviewMaintenanceSheet />,
      },
      {
        path: "/globalSettings/maintenanceSheet/:id",

        element: <UpdateMaintenanceSheet />,
      },

      {
        path: "/globalSettings/userInfo/:id",

        element: <UserInfo />,
      },

      {
        path: "/globalSettings/assets",
        element: <AssetMain />,
      },

      {
        path: "/globalSettings/assetManufacturers",
        element: <AssetManufacturerMain />,
      },

      {
        path: "/globalSettings/assetTypes",
        element: <AssetTypeMain />,
      },
      {
        path: "/globalSettings/assetModels",
        element: <AssetModelMain />,
      },
      {
        path: "/globalSettings/products",
        element: <ProductMain />,
      },
      {
        path: "/globalSettings/productCategories",
        element: <ProductCategoryMain />,
      },
      {
        path: "/globalSettings/jobClosingDelays",
        element: <JobClosingDelayMain />,
      },

      {
        path: "/globalSettings/notifications",
        element: <NotificationMain />,
      },
      {
        path: "/globalSettings/notificationGroups",
        element: <NotificationGroupMain />,
      },
      {
        path: "/globalSettings/aiReports",
        element: <AIReportMain />,
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/signup",
    element: <SignUp />,
  },

  {
    path: "/confirm",
    element: <ConfirmRegistration />,
  },
  {
    path: "/signup-confirmation",
    element: <SignupConfirmation />,
  },
  //client portal

  {
    path: "/clientPortal",
    element: <ClientPortalApp />,
    children: [
      { index: true, element: <PortalOpenJobs /> },

      {
        path: "/clientPortal/newRequest",
        element: <ClientPortalNewRequest />,
      },
      {
        path: "/clientPortal/jobs/all",
        element: <PortalAllJobs />,
      },
      {
        path: "/clientPortal/jobs/pending",
        element: <PortalPendingJobs />,
      },
      {
        path: "/clientPortal/jobs/open",
        element: <PortalOpenJobs />,
      },
      {
        path: "/clientPortal/jobs/assigned",
        element: <PortalAssignedJobs />,
      },
      {
        path: "/clientPortal/jobs/resolved",
        element: <PortalResolvedJobs />,
      },
      {
        path: "/clientPortal/jobs/closed",
        element: <PortalClosedJobs />,
      },
      {
        path: "/clientPortal/jobs/cancelled",
        element: <PortalCancelledJobs />,
      },
      {
        path: "/clientPortal/scheduler",
        element: <PortalCalendar />,
      },
      {
        path: "/clientPortal/settings/account",
        element: <ClientPortalInfo />,
      },

      {
        path: "/clientPortal/settings/contacts",
        element: <ClientPortalContactsMain />,
      },
    ],
  },
  {
    path: "/clientPortal/login",
    element: <ClientPortalLogin />,
  },
]);
export default router;
