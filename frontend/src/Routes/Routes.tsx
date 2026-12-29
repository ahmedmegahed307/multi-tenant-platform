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
import ClientAssetsMain from "../Pages/Settings/Clients/ClientInfo/ClientAssets/ClientAssetsMain";
import JobSubTypesMain from "../Pages/Settings/JobSubTypes/JobSubTypesMain";
import JobQuery from "../Pages/Reports/JobQuery/JobQuery";
import AllNotifications from "../Pages/NavBar/Notification/AllNotifications";
import TimeSheet from "../Pages/Reports/TimeSheet/TimeSheet";
import Dashboard from "../Pages/Dashboard/Dashboard";
import HomePageMain from "../Pages/HomePage/HomePageMain";
import CalendarMain from "../Pages/Scheduler/CalendarMain";
import ContactUs from "../Pages/HomePage/ContactUs/ContactUsPage";
import WhyChooseUsPage from "../Pages/HomePage/WhyChooseUs/WhyChooseUsPage";
import GetStarted from "../Pages/HomePage/GetStarted/GetStarted";
import BookADemoPage from "../Pages/HomePage/BookADemo/BookADemoPage";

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
import ClientContactsMain from "../Pages/Settings/Clients/ClientInfo/ClientContacts/ClientContactsMain";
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
        path: "/notifications",
        element: <AllNotifications />,
      },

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
        path: "/globalSettings/clients/:id/contacts",
        element: <ClientContactsMain />,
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
]);
export default router;
