



import { useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Box,
  Center,
  Heading,
  Icon,
  Spinner,
  useToast,
  VStack,
  Text,
} from "@chakra-ui/react";
import { confirmRegistration } from "../../services/authService";
import { CheckCircleIcon } from "@chakra-ui/icons";

const ConfirmRegistration = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const toast = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const handleConfirmation = async () => {
      if (!token) {
        toast({
          title: "Error",
          description: "Confirmation token is missing.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        return;
      }

      try {
        await confirmRegistration(token);
        toast({
          title: "Success",
          description:
            "Your account has been successfully confirmed. You can now log in.",
          status: "success",
          position: "top",
          duration: 5000,
          isClosable: true,
        });
        navigate("/login");
      } catch (error: any) {
        toast({
          title: "Error",
          description:
            error.message || "Invalid or expired confirmation token.",
          status: "error",
          duration: 5000,
          isClosable: true,
        });
        navigate("/");
      }
    };

    handleConfirmation();
  }, [token, toast, navigate]);

  return (
    <Center minH="100vh" bgGradient="linear(to-r, teal.400, blue.500)">
      <VStack
        spacing={6}
        p={8}
        boxShadow="lg"
        rounded="lg"
        bg="white"
        maxW="lg"
        w="full"
        textAlign="center"
      >
        <Heading
          fontSize="3xl"
          bgGradient="linear(to-r, teal.400, blue.500)"
          bgClip="text"
        >
          Processing Your Confirmation
        </Heading>
        <Spinner
          size="xl"
          speed="0.65s"
          thickness="4px"
          color="teal.400"
          emptyColor="gray.200"
        />
        <Text fontSize="lg" color="gray.600">
          Please wait while we process your account confirmation. You will be
          redirected shortly.
        </Text>
        <Box mt={4}>
          <Icon as={CheckCircleIcon} w={12} h={12} color="teal.400" />
        </Box>
      </VStack>
    </Center>
  );
};

export default ConfirmRegistration;
