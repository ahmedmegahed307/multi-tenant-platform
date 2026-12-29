import { VStack, Box, Heading, Text, Button, Flex } from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";
import loginCover from "../../assets/img/authentication/login.png";

const SignupConfirmation = () => {
  const navigate = useNavigate();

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
      <Box
        p={8}
        shadow="lg"
        bg="white"
        borderRadius="md"
        textAlign="center"
        w="xl"
      >
        <Heading
          fontSize="2xl"
          mb={4}
          bgGradient="linear(to-r, teal.500, blue.500)"
          bgClip="text"
        >
          Confirmation Email Sent!
        </Heading>
        <Text fontSize="lg" mb={4} color="gray.600">
          Thank you for signing up. A confirmation email has been sent to your
          email address. Please check your inbox to verify your account.
        </Text>
        <Text fontSize="sm" mb={8} color="gray.500">
          Didn't receive the email? Check your spam folder.
        </Text>
      </Box>
    </Flex>
  );
};

export default SignupConfirmation;
