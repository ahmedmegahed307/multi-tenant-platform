import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Link,
  Text,
  VStack,
  Stepper,
  Step,
  Image,
  StepIndicator,
  StepStatus,
  StepIcon,
  StepNumber,
  StepSeparator,
  useSteps,
  Alert,
  AlertIcon,
  HStack,
  PinInput,
  PinInputField,
  InputGroup,
  InputRightElement,
  IconButton,
  StepTitle,
} from "@chakra-ui/react";
import loginCover from "../../assets/img/authentication/login.png";
import LeftArrow from "../../assets/icons/shared/LeftArrow.tsx";
import { NavLink, useNavigate } from "react-router-dom";
import useForgotPassword from "../../hooks/Authentication/useForgotPassword";
import useConfirmCode from "../../hooks/Authentication/useConfirmCode";
import useResetPassword from "../../hooks/Authentication/useResetPassword";
import RequiredFormLabel from "../GeneralComponents/RequiredFormLabel.tsx";
import passwordOpen from "../../assets/icons/authentication/PasswordOpen.svg";
import passwordClose from "../../assets/icons/authentication/PasswordClose.svg";
import whiteLogoBig from "../../assets/icons/shared/whiteLogoBig.tsx";
import AfsgoLogo from "../../assets/img/branding/AfsgoLogo";
import { isAfsgoHost } from "../../statics/brand";
const ForgotPassword = () => {
  const navigate = useNavigate();
  const { activeStep, setActiveStep } = useSteps({
    index: 0, // Start from step 0 (Email Input)
    count: 3,
  });

  const [timeLeft, setTimeLeft] = useState(120); // 5 minutes in seconds
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleShowPasswordClick = () => setShowPassword(!showPassword);
  const handleShowConfirmPasswordClick = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const forgotPassword = useForgotPassword();
  const confirmCode = useConfirmCode();
  const resetPassword = useResetPassword();

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [timeLeft]);

  const handleResendCode = async () => {
    setErrorMessage(null);
    try {
      await forgotPassword.mutateAsync({ email });
      setTimeLeft(120);
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to resend code.",
      );
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim()) {
      setErrorMessage("Email is required.");
      return;
    }

    try {
      await forgotPassword.mutateAsync({ email });
      setActiveStep(1); // Move to the next step
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to send reset email.",
      );
    }
  };

  const handleCodeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!code.trim()) {
      setErrorMessage("Verification code is required.");
      return;
    }

    try {
      await confirmCode.mutateAsync({ email, code });
      setActiveStep(2); // Move to the password reset step
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Invalid verification code.",
      );
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!password.trim() || !confirmPassword.trim()) {
      setErrorMessage("All fields are required.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    try {
      await resetPassword.mutateAsync({ email, password, code });
      navigate("/login"); // Redirect to login on success
    } catch (error: any) {
      setErrorMessage(
        error?.response?.data?.message || "Failed to reset password.",
      );
    }
  };
  const steps = ["Email", "VerificationCode", "NewPassword"];
  return (
    <Flex
      h="100vh"
      align="center"
      justify="center"
      backgroundSize="cover"
      bgImage={{
        base: "none",
        sm: `linear-gradient(5deg, rgba(3, 167, 177, 0.6) 11.25%, rgba(3, 167, 177, 0.6) 102.02%), url(${loginCover})`,
      }}
      bgRepeat="no-repeat"
      bgColor={{ base: "white", sm: "transparent" }}
      flexDir={{
        base: "column",
        sm: "row",
      }}
    >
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
        <Button
          onClick={() => {
            window.location.href = "/";
          }}
          borderRadius={37}
          bg="rgba(255, 255, 255, 0.70)"
          p={5}
        >
          <LeftArrow />
          <span style={{ color: "black", marginLeft: "5px" }}>
            Back to website
          </span>
        </Button>
      </Box>

      <Box
        bg="white"
        p={12}
        shadow="md"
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
        <Stepper
          index={activeStep}
          colorScheme="Primary"
          size="md"
          w="100%"
          mb={10}
        >
          {steps.map((step, index) => (
            <Step key={index}>
              <VStack mt={5} spacing={1}>
                <StepIndicator>
                  <StepStatus
                    complete={<StepIcon />}
                    incomplete={<StepNumber />}
                    active={<StepNumber />}
                  />
                </StepIndicator>
                <Box>
                  <StepTitle>
                    {step === "Email"
                      ? "Email"
                      : step === "VerificationCode"
                        ? "Code"
                        : "Password"}
                  </StepTitle>
                </Box>
              </VStack>
              {index < 2 && <StepSeparator />}
            </Step>
          ))}
        </Stepper>

        {errorMessage && (
          <Alert status="error" mb={6}>
            <AlertIcon />
            {errorMessage}
          </Alert>
        )}

        {activeStep === 0 && (
          <VStack spacing={6}>
            <Heading size="lg" fontWeight="bold">
              Recover Password 🔑
            </Heading>
            <Text fontSize="md" color="gray.600">
              Enter your email address below and we will send you a code to
              reset your password.
            </Text>
            <form onSubmit={handleEmailSubmit}>
              <FormControl>
                <RequiredFormLabel label={"E-mail"} />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  focusBorderColor="Primary.500"
                  borderRadius={8}
                  h={12}
                  w={"md"}
                />
              </FormControl>
              <Button
                type="submit"
                colorScheme="teal"
                bgColor={'"#03BAC6"'}
                width="100%"
                my={8}
                h={12}
                borderRadius={8}
              >
                Send Code
              </Button>
              <Text as={NavLink} to="/login">
                Go back to{" "}
                <span
                  style={{
                    color: "#03BAC6",
                    cursor: "pointer",
                    fontWeight: "bold",
                    marginLeft: "2px",
                  }}
                >
                  Sign in
                </span>
              </Text>
            </form>
          </VStack>
        )}

        {activeStep === 1 && (
          <VStack spacing={6}>
            <Heading size="lg" fontWeight="bold">
              Verification Code ✅
            </Heading>
            <Text fontSize="md" color="gray.600">
              Enter your 5-digit code that you received on your email.
            </Text>
            <form onSubmit={handleCodeSubmit}>
              <HStack justify="center">
                <PinInput
                  otp
                  value={code}
                  onChange={(value) => setCode(value)}
                  focusBorderColor="Primary.500"
                >
                  <PinInputField h={16} w={16} borderRadius={10} />
                  <PinInputField h={16} w={16} borderRadius={10} />
                  <PinInputField h={16} w={16} borderRadius={10} />
                  <PinInputField h={16} w={16} borderRadius={10} />
                  <PinInputField h={16} w={16} borderRadius={10} />
                </PinInput>
              </HStack>
              <Text fontSize="lg" mt={6} color="gray.500">
                {timeLeft > 0
                  ? `${Math.floor(timeLeft / 60)}:${(timeLeft % 60)
                      .toString()
                      .padStart(2, "0")}`
                  : "Time expired"}
              </Text>
              <Button
                type="submit"
                colorScheme="teal"
                width="100%"
                mt={6}
                h={12}
                borderRadius={10}
              >
                Continue
              </Button>
            </form>
            <Text fontSize="sm" mt={4}>
              {timeLeft === 0 ? (
                <Link
                  color="teal.500"
                  fontWeight="bold"
                  onClick={handleResendCode}
                >
                  Resend Code
                </Link>
              ) : (
                "If you didn't receive a code, please wait for a while."
              )}
            </Text>
          </VStack>
        )}

        {activeStep === 2 && (
          <VStack spacing={6}>
            <Heading size="lg" fontWeight="bold">
              New Password 🔐
            </Heading>
            <Text fontSize="md" color="gray.600">
              Enter your new password below.
            </Text>
            <form onSubmit={handlePasswordSubmit}>
              <FormControl>
                <RequiredFormLabel label={"New Password"} />
                <InputGroup>
                  <Input
                    focusBorderColor="Primary.500"
                    h={12}
                    borderRadius={10}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    _placeholder={{ color: "#B0B0B0" }}
                    padding="16px 20px"
                    borderColor="#D0D0D0"
                    mb={5}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    w={"md"}
                  />
                  <InputRightElement
                    mt={1}
                    mr={2}
                    children={
                      <IconButton
                        bg="transparent"
                        icon={
                          showPassword ? (
                            <Image src={passwordClose} />
                          ) : (
                            <Image src={passwordOpen} />
                          )
                        }
                        aria-label="view"
                        onClick={handleShowPasswordClick}
                        _hover={{ bg: "transparent" }}
                      />
                    }
                  />
                </InputGroup>
              </FormControl>
              <FormControl>
                <RequiredFormLabel label={"Confirm Password"} />

                <InputGroup>
                  <Input
                    focusBorderColor="Primary.500"
                    h={12}
                    borderRadius={10}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm new password"
                    _placeholder={{ color: "#B0B0B0" }}
                    padding="16px 20px"
                    borderColor="#D0D0D0"
                    mb={5}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    w={"md"}
                  />
                  <InputRightElement
                    mt={1}
                    mr={2}
                    children={
                      <IconButton
                        bg="transparent"
                        icon={
                          showConfirmPassword ? (
                            <Image src={passwordClose} />
                          ) : (
                            <Image src={passwordOpen} />
                          )
                        }
                        aria-label="view"
                        onClick={handleShowConfirmPasswordClick}
                        _hover={{ bg: "transparent" }}
                      />
                    }
                  />
                </InputGroup>
              </FormControl>
              <Button
                type="submit"
                colorScheme="teal"
                width="100%"
                mt={6}
                h={12}
                borderRadius={10}
              >
                Save Password
              </Button>
            </form>
          </VStack>
        )}
      </Box>
    </Flex>
  );
};

export default ForgotPassword;
