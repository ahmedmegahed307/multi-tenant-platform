import {
  Box,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  ModalBody,
  ModalCloseButton,
  Divider,
  Text,
  useDisclosure,
  keyframes,
  Icon,
} from "@chakra-ui/react";
import { FaUser, FaBriefcase, FaCogs, FaTasks, FaTags } from "react-icons/fa";
import { useEffect } from "react";
import useAuthStore from "../../store/AuthStore";
import { brandShortName } from "../../statics/brand";

const slideIn = keyframes`
      0% { transform: translateY(-100%); opacity: 0; }
      100% { transform: translateY(0); opacity: 1; }
    `;

const fadeIn = keyframes`
      0% { opacity: 0; }
      100% { opacity: 1; }
    `;

const WelcomeModal = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  useEffect(() => {
    onOpen();
  }, [onOpen]);

  const disableWelcomeModal = () => {
    localStorage.setItem("isFirstLogin", JSON.stringify(false));
    onClose();
  };
  return (
    <Modal isOpen={isOpen} onClose={disableWelcomeModal} size="4xl">
      <ModalOverlay
        bg="blackAlpha.600"
        backdropFilter="blur(8px) hue-rotate(0deg)"
      />
      <ModalContent
        bg="#FFFFFF"
        borderRadius={10}
        animation={`${slideIn} 0.5s ease-out`}
      >
        <ModalHeader color="#00ABB6">Welcome to {brandShortName} Trial!</ModalHeader>
        <Divider mb={5} borderColor="#00ABB6" />
        <ModalCloseButton color="#00ABB6" />
        <ModalBody mb={10}>
          <Text mb={4} fontSize="lg" color="gray.700">
            We're excited to have you here. To help you get started, we've set
            up some sample data for you to explore:
          </Text>
          <Box
            p={4}
            borderRadius="md"
            boxShadow="md"
            mb={4}
            bg="gray.100"
            animation={`${fadeIn} 1s ease-in`}
          >
            <Box mb={3}>
              <Icon as={FaBriefcase} color="#00ABB6" boxSize={6} />
              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                Sample Jobs
              </Text>
              <Text color="gray.600">
                Explore various sample jobs created to give you a sense of how
                the system handles job data.
              </Text>
            </Box>
            <Box mb={3}>
              <Icon as={FaTags} color="#00ABB6" boxSize={6} />
              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                Job Types & Subtypes
              </Text>
              <Text color="gray.600">
                We’ve included a range of job types and Subtypes to demonstrate
                the flexibility of job categorization.
              </Text>
            </Box>
            <Box mb={3}>
              <Icon as={FaUser} color="#00ABB6" boxSize={6} />
              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                Sample Clients
              </Text>
              <Text color="gray.600">
                View and manage sample clients to understand how client data is
                structured and utilized.
              </Text>
            </Box>
            <Box mb={3}>
              <Icon as={FaCogs} color="#00ABB6" boxSize={6} />
              <Text fontWeight="bold" fontSize="lg" color="gray.800">
                Sample Engineers
              </Text>
              <Text color="gray.600">
                Check out sample engineers to see how engineer profiles and
                details are integrated into the system.
              </Text>
            </Box>
          </Box>
          <Button
            colorScheme="teal"
            onClick={disableWelcomeModal}
            variant="solid"
            size="lg"
            w="full"
            animation={`${fadeIn} 1s ease-in`}
            _hover={{ bg: "#008C95" }}
          >
            Get Started
          </Button>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default WelcomeModal;
