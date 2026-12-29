import {
  VStack,
  Text,
  Box,
  Flex,
  Image,
  FormControl,
  Select,
  InputGroup,
  FormErrorMessage,
  Input,
  InputRightElement,
  IconButton,
  Button,
  Spinner,
  HStack,
  Grid,
  GridItem,
  ButtonGroup,
  Avatar,
} from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Swal from "sweetalert2";
import RequiredFormLabel from "../GeneralComponents/RequiredFormLabel";
import passwordOpen from "../../assets/icons/authentication/PasswordOpen.svg";
import passwordClose from "../../assets/icons/authentication/PasswordClose.svg";
import signUpImage from "../../assets/img/authentication/signup.png";
import plumbImage from "../../assets/img/authentication/plumb.png";
import calendarImage from "../../assets/img/authentication/calendar-tick.png";
import hamerImage from "../../assets/img/authentication/judge.png";
import { ECompanySize } from "../../enums/ECompanySize";
import mainLogowithText from "../../assets/icons/shared/mainLogowithText";
import AfsgoLogo from "../../assets/img/branding/AfsgoLogo";
import { isAfsgoHost, brandName, brandShortName } from "../../statics/brand";
import LeftArrow from "../../assets/icons/shared/LeftArrow";
import useInitialSignUpValidation from "../../hooks/Authentication/useInitialSignUpValidation";
import Carousel from "./Carousel";
import { CheckIcon, CloseIcon } from "@chakra-ui/icons";
const schema = z.object({
  companyName: z
    .string()
    .min(3, { message: "Company Name must be at least 3 characters" }),
  firstName: z
    .string()
    .min(3, { message: "First Name must be at least 3 characters" }),
  lastName: z
    .string()
    .min(3, { message: "Last Name must be at least 3 characters" }),
  email: z.string().email({ message: "Invalid email" }),
  companySize: z.string().min(1, { message: "Company Size is Required" }),
  primaryIndustry: z.string().optional(),
});

export type SignUpValidation = z.infer<typeof schema>;

const SignUp = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordErrors, setPasswordErrors] = useState<string[]>([]);
  const [confirmPasswordError, setConfirmPasswordError] = useState<
    string | null
  >(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
  });

  // Password Validation Function
  const validatePassword = (password: string) => {
    const errors: string[] = [];

    if (password.length < 8) {
      errors.push("Password must be at least 8 characters");
    }
    if (!/[A-Z]/.test(password)) {
      errors.push("Password must contain at least one uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
      errors.push("Password must contain at least one lowercase letter");
    }
    if (!/[0-9]/.test(password)) {
      errors.push("Password must contain at least one number");
    }

    return errors;
  };
  const passwordRules = [
    {
      label: "At least 8 characters",
      isValid: password.length >= 8,
    },
    {
      label: "At least one uppercase letter",
      isValid: /[A-Z]/.test(password),
    },
    {
      label: "At least one lowercase letter",
      isValid: /[a-z]/.test(password),
    },
    {
      label: "At least one number",
      isValid: /[0-9]/.test(password),
    },
  ];

  const isConfirmPasswordValid =
    confirmPassword.length > 0 && password === confirmPassword;

  // Validate Password on Change
  useEffect(() => {
    if (isSubmitted) {
      setPasswordErrors(validatePassword(password));
    }
  }, [password, isSubmitted]);

  // Validate Confirm Password on Change
  useEffect(() => {
    if (isSubmitted) {
      setConfirmPasswordError(
        password !== confirmPassword ? "Passwords do not match" : null,
      );
    }
  }, [password, confirmPassword, isSubmitted]);
  const signUpValidation = useInitialSignUpValidation();

  const handleFormSubmit = async (data: any) => {
    setIsSubmitted(true);
    const errors = validatePassword(password);
    setPasswordErrors(errors);
    // Validate confirmPassword
    let tempConfirmPasswordError = null;
    if (!confirmPassword || confirmPassword.trim() === "") {
      tempConfirmPasswordError = "Confirm Password is required";
    } else if (password !== confirmPassword) {
      tempConfirmPasswordError = "Passwords do not match";
    }

    setConfirmPasswordError(tempConfirmPasswordError);
    if (errors.length > 0 || tempConfirmPasswordError) {
      return;
    }

    try {
      setIsLoading(true);
      //add password to data
      data = {
        ...data,
        password: password,
      };
      await signUpValidation.mutateAsync(data);
      setIsLoading(false);
    } catch (error) {
      setIsLoading(false);
    }
  };

  return (
    <Flex
      direction={{ base: "column", lg: "row" }}
      w="100%"
      minH="100vh"
      bg={"white"}
    >
      {/* Left Section */}
      <Box
        bg="white"
        w={{ base: "100%", lg: "60%" }}
        py={{ base: 10, lg: 16 }}
        px={{ base: 6, lg: 12 }}
        position={"relative"}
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
            <AfsgoLogo height={40} />
          ) : (
            <>
              <Image as={mainLogowithText} h={10} />
              <Text fontSize={20} fontWeight={700}>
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
              bg="#eee"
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

        <VStack
          spacing={6}
          align="stretch"
          pt={{
            base: 5,
            sm: 16,
            "3xl": 40,
          }}
        >
          <VStack
            textAlign="center"
            spacing={2}
            pb={{
              base: 10,
              lg: 0,
              "3xl": 42,
            }}
          >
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
            </Box>
            <Text fontSize="4xl" fontWeight="bold">
              Welcome To {brandName}
            </Text>
            <Text color="gray.500">
              Create your account to get started with {brandName}.
            </Text>
          </VStack>

          {/* Form */}
          <form
            data-track-form="signup"
            onSubmit={(event) => {
              event.preventDefault(); // Prevent default behavior
              handleSubmit(handleFormSubmit)(event); // Manually trigger handleSubmit
            }}
          >
            <Grid
              templateColumns={{ base: "1fr", md: "repeat(2, 1fr)" }}
              gap={6}
            >
              {/* First Name */}
              <GridItem>
                <FormControl isInvalid={!!errors.firstName}>
                  <RequiredFormLabel label="First name" />
                  <Input
                    focusBorderColor="Primary.500"
                    h={12}
                    borderRadius={10}
                    {...register("firstName")}
                    placeholder="Enter your first name"
                  />
                  <FormErrorMessage>
                    {errors.firstName?.message?.toString()}
                  </FormErrorMessage>
                </FormControl>
              </GridItem>

              {/* Last Name */}
              <GridItem>
                <FormControl isInvalid={!!errors.lastName}>
                  <RequiredFormLabel label="Last name" />
                  <Input
                    focusBorderColor="Primary.500"
                    h={12}
                    borderRadius={10}
                    {...register("lastName")}
                    placeholder="Enter your last name"
                  />
                  <FormErrorMessage>
                    {errors.lastName?.message.toString()}
                  </FormErrorMessage>
                </FormControl>
              </GridItem>

              {/* Company Name */}
              <GridItem>
                <FormControl isInvalid={!!errors.companyName}>
                  <RequiredFormLabel label="Company name" />
                  <Input
                    focusBorderColor="Primary.500"
                    h={12}
                    borderRadius={10}
                    {...register("companyName")}
                    placeholder="Enter company name"
                  />
                  <FormErrorMessage>
                    {errors.companyName?.message.toString()}
                  </FormErrorMessage>
                </FormControl>
              </GridItem>

              {/* Email */}
              <GridItem>
                <FormControl isInvalid={!!errors.email}>
                  <RequiredFormLabel label="E-mail" />
                  <Input
                    focusBorderColor="Primary.500"
                    h={12}
                    borderRadius={10}
                    type="email"
                    {...register("email")}
                    placeholder="Enter your email"
                  />
                  <FormErrorMessage>
                    {errors.email?.message.toString()}
                  </FormErrorMessage>
                </FormControl>
              </GridItem>

              {/* Password */}
              <GridItem>
                <FormControl>
                  <RequiredFormLabel label="Password" />
                  <InputGroup>
                    <Input
                      focusBorderColor="Primary.500"
                      h={12}
                      borderRadius={10}
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                    />
                    <InputRightElement mt={1} mr={2}>
                      <IconButton
                        bg="transparent"
                        icon={
                          <Image
                            src={showPassword ? passwordOpen : passwordClose}
                          />
                        }
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label="Show password"
                        _hover={{ bg: "transparent" }}
                      />
                    </InputRightElement>
                  </InputGroup>
                  {password.length > 0 && (
                    <VStack align="start" spacing={1} mt={2}>
                      {passwordRules.map((rule) => (
                        <HStack key={rule.label} spacing={2}>
                          {rule.isValid ? (
                            <CheckIcon color="green.500" boxSize={3} />
                          ) : (
                            <CloseIcon color="red.500" boxSize={3} />
                          )}
                          <Text
                            fontSize="sm"
                            color={rule.isValid ? "green.500" : "red.500"}
                          >
                            {rule.label}
                          </Text>
                        </HStack>
                      ))}
                    </VStack>
                  )}
                </FormControl>
              </GridItem>

              {/* Confirm Password */}
              <GridItem>
                <FormControl>
                  <RequiredFormLabel label="Confirm Password" />
                  <InputGroup>
                    <Input
                      focusBorderColor="Primary.500"
                      h={12}
                      borderRadius={10}
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                    />
                    <InputRightElement mt={1} mr={2}>
                      <IconButton
                        icon={
                          <Image
                            src={
                              showConfirmPassword ? passwordOpen : passwordClose
                            }
                          />
                        }
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        aria-label="Show confirm password"
                        bg="transparent"
                        _hover={{ bg: "transparent" }}
                      />
                    </InputRightElement>
                  </InputGroup>
                  {confirmPassword.length > 0 && (
                    <HStack spacing={2} mt={2}>
                      {isConfirmPasswordValid ? (
                        <CheckIcon color="green.500" boxSize={3} />
                      ) : (
                        <CloseIcon color="red.500" boxSize={3} />
                      )}
                      <Text
                        fontSize="sm"
                        color={isConfirmPasswordValid ? "green.500" : "red.500"}
                      >
                        Passwords match
                      </Text>
                    </HStack>
                  )}
                </FormControl>
              </GridItem>
              <GridItem>
                <FormControl isInvalid={!!errors.companySize}>
                  <RequiredFormLabel
                    label={`How many people will be using ${brandShortName}?`}
                  />
                  <Select
                    h={12}
                    borderRadius={10}
                    focusBorderColor="Primary.500"
                    placeholder="Select company size"
                    {...register("companySize")}
                  >
                    <option value={ECompanySize.UP_TO_5_USERS}>
                      Up to 5 users
                    </option>
                    <option value={ECompanySize.UP_TO_10_USERS}>
                      Up to 10 users
                    </option>
                    <option value={ECompanySize.UP_TO_11_PLUS_USERS}>
                      11+ users
                    </option>
                  </Select>
                  {errors.companySize && (
                    <FormErrorMessage color="red">
                      {errors.companySize.message.toString()}
                    </FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>

              <GridItem>
                <FormControl isInvalid={!!errors.primaryIndustry}>
                  <RequiredFormLabel label={"Primary Industry"} />
                  <Select
                    {...register("primaryIndustry")}
                    h={12}
                    borderRadius={10}
                    focusBorderColor="Primary.500"
                  >
                    <option value="HVAC" defaultValue={"HVAC"}>
                      HVAC
                    </option>
                    <option value="Electrical">Electrical</option>
                    <option value="Health Care">Health Care</option>
                    <option value="Fire Systems">Fire Systems</option>
                    <option value="Plumbing">Plumbing</option>
                    <option value="Building and Construction">
                      Building and Construction
                    </option>
                    <option value="Gas Utilities">Gas Utilities</option>
                    <option value="Other">Other</option>
                  </Select>
                  {errors.primaryIndustry && (
                    <FormErrorMessage color="red">
                      {errors.primaryIndustry.message.toString()}
                    </FormErrorMessage>
                  )}
                </FormControl>
              </GridItem>
            </Grid>

            <Button
              h={12}
              borderRadius={10}
              type="submit"
              mt={12}
              w="full"
              colorScheme="teal"
              isLoading={isLoading}
            >
              Sign Up
            </Button>
          </form>
          <VStack alignSelf={"center"} mb={5}>
            <Text fontSize={"sm"} color={"#292A2B"}>
              By signing up, you agree to our{" "}
              <a
                href="/privacy"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#00ABB6", textDecoration: "underline" }}
              >
                Privacy Policy
              </a>{" "}
              and{" "}
              <a
                href="/terms"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#00ABB6", textDecoration: "underline" }}
              >
                Terms of Service
              </a>
              . Your information is secure, and we respect your privacy.
            </Text>
            <HStack>
              <Text>Already have an account?</Text>&nbsp;
              <Link to="/login">
                <Text size={"md"} color={"#00ABB6"}>
                  Login
                </Text>
              </Link>
            </HStack>
          </VStack>
        </VStack>
      </Box>

      {/* Right Section */}

      <Box
        w={{ base: "100%", lg: "40%" }}
        bg="linear-gradient(5deg, #03A6B1 11.25%, #94F8FF 102.02%)"
        display={{ base: "none", lg: "flex" }}
        justifyContent="center"
        alignItems="center"
        flexDirection="column"
        position="relative"
      >
        {/* Outer Circle (Parent Wrapper) */}
        <Box
          position="relative"
          borderRadius="full"
          w={{
            base: "380px",
            "2xl": "600px",
          }}
          h={{
            base: "380px",
            "2xl": "600px",
          }}
          display="flex"
          justifyContent="center"
          alignItems="center"
        >
          {/* Signup Image */}
          <Box
            borderRadius="full"
            overflow="hidden"
            w={{
              base: "250px",
              "2xl": "400px",
            }}
            h={{
              base: "250px",
              "2xl": "400px",
            }}
            zIndex={1}
          >
            <Image
              src={signUpImage}
              alt="Worker with laptop"
              objectFit="cover"
              w="100%"
              h="100%"
            />
          </Box>

          {/* Decorative Circles */}
          <Box
            position="absolute"
            borderRadius="full"
            border="1px solid rgba(255, 255, 255, 0.4)"
            w={{
              base: "300px",
              "2xl": "450px",
            }}
            h={{
              base: "300px",
              "2xl": "450px",
            }}
          ></Box>
          <Box
            position="absolute"
            borderRadius="full"
            border="1px solid rgba(255, 255, 255, 0.4)"
            // border="1px solid red"
            w={{
              base: "350px",
              "2xl": "550px",
            }}
            h={{
              base: "350px",
              "2xl": "550px",
            }}
          ></Box>

          <Box
            position="absolute"
            borderRadius="full"
            border="1px solid rgba(255, 255, 255, 0.4)"
            // border="1px solid yellow"
            w={{
              base: "400px",
              "2xl": "650px",
            }}
            h={{
              base: "400px",
              "2xl": "650px",
            }}
          ></Box>

          {/* Icons on Circle Border */}
          <Box
            position="absolute"
            w="52px"
            h="52px"
            bg="white"
            borderRadius="full"
            top="5%"
            left="40%"
            transform="translate(-50%, -50%)"
          >
            <Image
              src={plumbImage}
              alt="Plumb Icon"
              position={"absolute"}
              top={2}
              left={2}
            />
          </Box>
          <Box
            position="absolute"
            w="52px"
            h="52px"
            bg="white"
            borderRadius="full"
            top="20%"
            right="15%"
            transform="translate(50%, -50%)"
          >
            <Image
              src={calendarImage}
              alt="Calendar Icon"
              position={"absolute"}
              top={2}
              left={2}
            />
          </Box>
          <Box
            position="absolute"
            w="52px"
            h="52px"
            bg="white"
            borderRadius="full"
            top="20%"
            left="10%"
            transform="translate(-50%, 50%)"
          >
            <Image src={hamerImage} alt="Hammer Icon" />
          </Box>
        </Box>

        {/* Text Content Below */}
        {/* Text Content */}
        <VStack textAlign="center" maxW="80%" mt={52}>
          <Carousel />
        </VStack>
      </Box>
    </Flex>
  );
};

export default SignUp;
