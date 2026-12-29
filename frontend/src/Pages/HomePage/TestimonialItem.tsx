import { StarIcon } from "@chakra-ui/icons";
import {
  Card,
  CardBody,
  VStack,
  HStack,
  Image,
  Text,
  Box,
} from "@chakra-ui/react";

interface Props {
  logo: string;
  testimony: string;
  name: string;
  company: string;
  stars: number;
  dataValue: number;
}

function TestimonialItem({
  logo,
  testimony,
  name,
  company,
  stars,
}: Props) {
  return (
    <Card
      minH="320px"
      borderRadius="16px"
      border="1px solid"
      borderColor="blackAlpha.100"
      boxShadow="none"
      maxW="388px"
      bg="white"
      mx={2}
    >
      <CardBody p={6}>
        <VStack align="start" spacing={4}>
          <Image
            border="1px solid"
            borderColor="blackAlpha.100"
            borderRadius="10px"
            src={logo}
            w="72px"
            h="72px"
            objectFit="contain"
            p={2}
          />

          <Text
            fontFamily="'Inter', sans-serif"
            fontSize="15px"
            color="rgb(96, 95, 95)"
            lineHeight="1.6"
          >
            {testimony}
          </Text>

          <Box w="full" pt={2}>
            <Text
              fontFamily="'Inter', sans-serif"
              fontSize="14px"
              fontWeight="600"
              color="#000"
            >
              {name}
            </Text>
            <Text
              fontFamily="'Inter', sans-serif"
              fontSize="13px"
              color="rgb(96, 95, 95)"
            >
              {company}
            </Text>
            <HStack mt={2}>
              {[...Array(stars)].map((_, index) => (
                <StarIcon key={index} color="#FFBB00" boxSize={3} />
              ))}
            </HStack>
          </Box>
        </VStack>
      </CardBody>
    </Card>
  );
}

export default TestimonialItem;
