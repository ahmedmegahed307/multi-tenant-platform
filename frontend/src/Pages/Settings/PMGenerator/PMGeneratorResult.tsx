import {
  Alert,
  AlertIcon,
  Badge,
  Box,
  Divider,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";

import { IPMGenerationRun } from "../../../interfaces/IPMGenerationRun";

import PMGeneratorPreview from "./PMGeneratorPreview";

import { PM_MONTHS, formatPMDateTime } from "../PPMShared/ppmUtils";

interface PMGeneratorResultProps {
  result: IPMGenerationRun;
}

const PMGeneratorResult = ({ result }: PMGeneratorResultProps) => {
  const requiresAttention =
    result.failedCount > 0 ||
    result.pendingCount > 0 ||
    result.status === "Incomplete" ||
    result.status === "Running" ||
    result.status === "CompletedWithErrors";

  const totals = [
    {
      label: "Total Visits",
      value: result.totalVisits,
      color: "gray.700",
    },
    {
      label: "Created",
      value: result.createdCount,
      color: "green.600",
    },
    {
      label: "Already Generated",
      value: result.alreadyGeneratedCount,
      color: "teal.600",
    },
    {
      label: "Skipped",
      value: result.skippedCount,
      color: "orange.600",
    },
    {
      label: "Failed",
      value: result.failedCount,
      color: "red.600",
    },
    {
      label: "Pending",
      value: result.pendingCount,
      color: "gray.600",
    },
  ];

  return (
    <VStack align="stretch" spacing={5}>
      <HStack justify="space-between" wrap="wrap">
        <Heading size="sm">
          Generation Results — {PM_MONTHS[result.month - 1]} {result.year}
        </Heading>

        <Badge
          colorScheme={requiresAttention ? "orange" : "green"}
          textTransform="none"
          px={2}
          py={1}
        >
          {result.status.replace(/([a-z])([A-Z])/g, "$1 $2")}
        </Badge>
      </HStack>

      {requiresAttention && (
        <Alert status="warning" borderRadius="md">
          <AlertIcon />
          Some visits could not be processed. Review the individual outcomes
          below.
        </Alert>
      )}

      <SimpleGrid
        columns={{
          base: 2,
          md: 3,
          xl: 6,
        }}
        spacing={3}
      >
        {totals.map((total) => (
          <Box
            key={total.label}
            border="1px solid"
            borderColor="gray.200"
            borderRadius={8}
            p={4}
          >
            <Text fontSize="sm" color="Neutral.500">
              {total.label}
            </Text>

            <Text fontSize="2xl" fontWeight="bold" color={total.color}>
              {total.value}
            </Text>
          </Box>
        ))}
      </SimpleGrid>

      <HStack spacing={6} wrap="wrap" fontSize="sm" color="gray.500">
        <Text>Started: {formatPMDateTime(result.startedAt)}</Text>

        <Text>Completed: {formatPMDateTime(result.completedAt)}</Text>
      </HStack>

      <Divider />

      <PMGeneratorPreview items={result.items ?? []} />
    </VStack>
  );
};

export default PMGeneratorResult;
