import {
  Button,
  Card,
  CardBody,
  Flex,
  Heading,
  Spacer,
  Text,
  VStack,
} from "@chakra-ui/react";
import ArrowRight from "../../../assets/icons/sidemenu/ArrowRight";

interface Props {
  heading: string;
  subheading: string;
}

const postings: Props[] = [
  {
    heading: "Wordpress Developer",
    subheading: "Full-time, Temporary or Contract",
  },
  {
    heading: "UI/UX",
    subheading: "Full-time, Temporary or Contract",
  },
  {
    heading: "Backend Developer",
    subheading: "Full-time, Temporary or Contract",
  },
];

function JobPostingItem({ heading, subheading }: Props) {
  return (
    <>
      <Card w={{ base: "92%", md: "80%" }} my={5}>
        <CardBody p={6}>
          {/* Stacks on phones so the button isn't squeezed by the title */}
          <Flex
            w={"full"}
            direction={{ base: "column", md: "row" }}
            align={{ base: "start", md: "center" }}
            gap={4}
          >
            <VStack justifyContent={"start"} alignItems={"start"}>
              <Heading
                fontSize={{ base: "24px", md: "32px" }}
                color={"#292A2B"}
                fontWeight={"700"}
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {heading}
              </Heading>
              <Text
                fontFamily="Plus Jakarta Sans, sans-serif"
                color={"#6C757D"}
                fontSize={{ base: "17px", md: "23px" }}
              >
                {subheading}
              </Text>
            </VStack>
            <Spacer />
            <Button rightIcon={<ArrowRight />} flexShrink={0}>
              Apply Now
            </Button>
          </Flex>
        </CardBody>
      </Card>
    </>
  );
}

function JobPostings() {
  return postings.map((posting) => (
    <JobPostingItem heading={posting.heading} subheading={posting.subheading} />
  ));
}

export default JobPostings;
