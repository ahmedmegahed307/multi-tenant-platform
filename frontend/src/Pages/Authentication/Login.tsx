import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Stack,
  Text,
  Image,
  HStack,
  Spacer,
  InputGroup,
  InputRightElement,
  IconButton,
  ButtonGroup,
  FormErrorMessage,
  Alert,
  AlertIcon,
  Spinner,
} from "@chakra-ui/react";
import loginCover from "../../assets/img/authentication/login.png";
import passwordOpen from "../../assets/icons/authentication/PasswordOpen.svg";
import passwordClose from "../../assets/icons/authentication/PasswordClose.svg";
import whiteLogoBig from "../../assets/icons/shared/whiteLogoBig.tsx";
import LeftArrow from "../../assets/icons/shared/LeftArrow.tsx";
import { Link, NavLink, useNavigate } from "react-router-dom";
import mainLogowithText from "../../assets/icons/shared/mainLogowithText.tsx";
import AfsgoLogo from "../../assets/img/branding/AfsgoLogo";
import { isAfsgoHost } from "../../statics/brand";
import { getCurrentUser } from "../../services/authService.ts";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import useAuthStore from "../../store/AuthStore.ts";
import useLoginValidation from "../../hooks/Authentication/useLoginValidation.ts";
import { EUserRole } from "../../enums/EUserRole.ts";

const schema = z.object({
  email: z.string().email().min(1, { message: "Invalid email" }),
  password: z.string().nonempty({ message: "Password is required" }),
});
export type LoginInValidation = z.infer<typeof schema>;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInValidation>({
    resolver: zodResolver(schema),
  });
  const userStore = useAuthStore();

  const handleShowClick = () => setShowPassword(!showPassword);

  const navigate = useNavigate();
  const [backendErrorMessage, setBackendErrorMessage] = useState(undefined);

  const loginValidation = useLoginValidation();
  const [isLoading, setIsLoading] = useState(true);
  const [rememberChecked, setRememberChecked] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  //clear storage on page load

  useEffect(() => {
    // Clear authentication token
    localStorage.removeItem("token");

    // Clear user data from Zustand
    if (userStore.user) {
      userStore.logout();
    }

    setIsLoading(false);
  }, []);

  const handleLogin = async (data?: LoginInValidation) => {
    setIsLoading(true);
    try {
      const response = await loginValidation.mutateAsync(data);
      if (response.message === "Success_First_Login") {
        userStore.setIsFirstLogin(true);
        userStore.setStartTourGuide(true);
      } else {
        userStore.setIsFirstLogin(false);
        userStore.setStartTourGuide(false);
      }
      localStorage.setItem("token", response.data);
      setBackendErrorMessage(undefined);
      const currentUser = await getCurrentUser();
      if (currentUser.userRoleId === EUserRole.Admin) {
        userStore.setUser(currentUser);
        navigate("/dashboard");
      } else {
        localStorage.removeItem("token");
        userStore.logout();
        setBackendErrorMessage("You are not authorized to access this page");
      }
    } catch (error) {
      setBackendErrorMessage(error.response?.data?.Message);
    }
    setIsLoading(false);
  };

  return (
    <Flex
      h="100vh"
      align="center"
      justify="center"
      backgroundSize="cover"
      bgImage={{
        base: "none", // No background image for mobile
        sm: `linear-gradient(5deg, rgba(3, 167, 177, 0.6) 11.25%, rgba(3, 167, 177, 0.6) 102.02%), url(${loginCover})`, // Background for desktop
      }}
      bgRepeat="no-repeat"
      bgColor={{ base: "white", sm: "transparent" }} // White background for mobile
      flexDir={{
        base: "column",
        sm: "row",
      }}
    >
      {/* Mobile Header: Logo and Title */}
      <Box
        display={{ base: "flex", sm: "none" }}
        flexDirection="column"
        alignItems="center"
        mt={6}
        mb={4}
      >
        {isAfsgoHost ? (
          <Box mb={2}>
            <AfsgoLogo height={48} />
          </Box>
        ) : (
          <Image as={mainLogowithText} h={12} mb={2} />
        )}
        <Heading size="md" fontWeight={700} my={4}>
          Welcome Back
        </Heading>
        <Text fontSize="sm" color="gray.600">
          Please log in to your account.
        </Text>
      </Box>

      <Box
        as={HStack}
        position="absolute"
        top={{ base: "32", sm: "10" }}
        left={{
          base: "50%",
          sm: "5",
          md: "20",
        }}
        display={{ base: "none", sm: "flex" }}
      >
        {isAfsgoHost ? (
          <AfsgoLogo height={44} />
        ) : (
          <>
            <Image as={whiteLogoBig} h={20} />
            <Text fontSize={20} fontWeight={700} color={"white"}>
              UK Field Service
            </Text>
          </>
        )}
      </Box>

      <Box
        position="absolute"
        top={12}
        right={20}
        display={{ base: "none", sm: "block" }}
      >
        <ButtonGroup>
          <Button
            onClick={() => (window.location.href = "/")}
            borderRadius={37}
            bg="rgba(255, 255, 255, 0.70)"
            p={5}
          >
            <LeftArrow />
            <span
              style={{
                color: "black",
                marginLeft: "5px",
              }}
            >
              Back to website
            </span>
          </Button>
        </ButtonGroup>
      </Box>

      <Box
        bg="white"
        p={12}
        shadow={{
          base: "none",
          sm: "md",
        }}
        width={{
          base: "100%",
          sm: "80%",
          md: "50%",
          lg: "40%",
          xl: "30%",
        }}
        textAlign="center"
        borderRadius={{
          base: "none",
          sm: "10px",
        }}
      >
        <Heading
          size="lg"
          mb={2}
          fontFamily="Manrope"
          fontWeight={800}
          display={{ base: "none", sm: "block" }}
        >
          Welcome Back
        </Heading>
        <Text
          fontSize="md"
          color="var(--Gray-Dark, #4B4B4B)"
          mb={6}
          fontFamily="Manrope"
          fontWeight={400}
          display={{ base: "none", sm: "block" }}
        >
          Please log in to your account.
        </Text>

        <form onSubmit={handleSubmit(handleLogin)}>
          <FormControl id="email" isRequired mb={4} isInvalid={!!errors.email}>
            <FormLabel ml={1} fontFamily="Manrope" fontWeight={600}>
              Email
            </FormLabel>
            <Input
              {...register("email")}
              focusBorderColor="Primary.500"
              borderRadius={10}
              h={12}
              type="email"
              placeholder="Enter your email"
              _placeholder={{ color: "#B0B0B0" }}
              padding={{
                base: "16px 20px",
                md: "20px",
              }}
              borderColor="#D0D0D0"
            />
            {errors.email && (
              <FormErrorMessage color="red">
                {errors.email.message}
              </FormErrorMessage>
            )}
          </FormControl>

          <FormControl isRequired mb={4} isInvalid={!!errors.password}>
            <HStack>
              <FormLabel ml={1} fontFamily="Manrope" fontWeight={600}>
                Password
              </FormLabel>
              <Spacer />
              <Text
                as={NavLink}
                to={"/forgot-password"}
                color="#03BAC6"
                fontFamily="Manrope"
                fontWeight={600}
                fontSize="sm"
              >
                Forgot your password?
              </Text>
            </HStack>
            <InputGroup>
              <Input
                {...register("password")}
                focusBorderColor="Primary.500"
                h={12}
                borderRadius={10}
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                _placeholder={{ color: "#B0B0B0" }}
                padding="16px 20px"
                borderColor="#D0D0D0"
                mb={10}
              />
              <InputRightElement
                mt={1}
                mr={2}
                children={
                  <IconButton
                    bg="transparent"
                    icon={
                      showPassword ? (
                        <Image src={passwordOpen} />
                      ) : (
                        <Image src={passwordClose} />
                      )
                    }
                    aria-label="view"
                    onClick={handleShowClick}
                    _hover={{ bg: "transparent" }}
                  />
                }
              />
            </InputGroup>
            {errors.password && (
              <FormErrorMessage color="red">
                {errors.password.message}
              </FormErrorMessage>
            )}
          </FormControl>
          <Box mb={5}>
            {backendErrorMessage != undefined && (
              <Alert status="error" color="#444" borderRadius={4}>
                <AlertIcon />
                {backendErrorMessage}
              </Alert>
            )}
          </Box>

          <Button
            type="submit"
            isLoading={isLoading}
            loadingText="Logging in"
            spinner={
              <Spinner
                thickness="4px"
                speed="0.65s"
                emptyColor="Neutral.300"
                color="Primary.700"
              />
            }
            colorScheme="teal"
            size="md"
            width="full"
            mb={10}
            borderRadius={10}
            h={12}
          >
            Sign in
          </Button>
        </form>

        {/* Footer */}
        <Text fontSize="sm" ml={2} mb={6}>
          Don’t have an account?{" "}
          <Text as={NavLink} color="#00ABB6" fontWeight={700} to="/signup">
            Create an account
          </Text>
        </Text>
      </Box>
    </Flex>
  );
};

export default Login;
