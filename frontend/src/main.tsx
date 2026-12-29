import { useState, useEffect } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { ChakraProvider } from "@chakra-ui/react";
import { RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import theme from "./Theme.tsx";
import { getCurrentUser } from "./services/authService.ts";
import IsLoading from "./Pages/GeneralComponents/IsLoading.tsx";
import router from "./Routes/Routes.tsx";
import { isAfsgoHost } from "./statics/brand.ts";
import afsgoFavicon from "./assets/img/branding/afsgo-favicon.png";
import useAuthStore from "./store/AuthStore.ts";

if (isAfsgoHost) {
  document.title = "AFSGO";
  const favicon = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  if (favicon) {
    favicon.type = "image/png";
    favicon.href = afsgoFavicon;
  }
}

const queryClient = new QueryClient();
const userStore = useAuthStore();
const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Check if user is valid
        await getCurrentUser();
      } catch (error) {
        const path = window.location.pathname;
        const publicPaths = [
          "/quick-demo",
          "/contactUs",
          "/product",
          "/solutions",
          "/terms",
          "/industries",
          "/integration",
          "/getStarted",
          "/blog",
          "/careers",
          "/whyChooseUs",
          "/privacy",
          "/login",
          "/signup",
          "/aboutus",
          "/forgot-password",
          "/",
        ];
        const isPublic =
          publicPaths.includes(path) || path.startsWith("/confirm");
        if (!isPublic) {
          localStorage.removeItem("token");
          if (userStore.user) {
            userStore.logout();
          }
          // Support reply emails link straight to a ticket: send signed-out users to sign in
          window.location.href = window.location.pathname.startsWith("/support")
            ? "/login"
            : "/quick-demo";
          return;
        }
      } finally {
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  if (isLoading) {
    return (
      <QueryClientProvider client={queryClient}>
        <ChakraProvider theme={theme}>
          <IsLoading />
        </ChakraProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider theme={theme}>
        <RouterProvider router={router} />
        <ReactQueryDevtools />
      </ChakraProvider>
    </QueryClientProvider>
  );
};

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <App />,
);
