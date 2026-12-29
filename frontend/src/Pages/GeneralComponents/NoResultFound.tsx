import { Box, Icon, VStack, Text } from "@chakra-ui/react";
import EmptyResultIcon from "../../assets/icons/servicereport/EmptyResultIcon";
interface Props {
  title: any;
}
const NoResultFound = ({ title }: Props) => {
  return (
    <Box textAlign="center" mt={8}>
      <VStack spacing={4}>
        <Icon as={EmptyResultIcon} boxSize={12} color="gray.500" />
        <Text fontSize="xl" fontWeight="bold" color="gray.600">
          No {title} found.
        </Text>
      </VStack>
    </Box>
  );
};

export default NoResultFound;
