import {
  Alert,
  AlertIcon,
  AlertDialog,
  AlertDialogBody,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogOverlay,
  Box,
  Button,
  Card,
  Divider,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Input,
  Select,
  SimpleGrid,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";

import { SearchIcon } from "@chakra-ui/icons";

import { FaPlay } from "react-icons/fa";

import { useEffect, useRef, useState } from "react";

import { IPMGenerationRun } from "../../../interfaces/IPMGenerationRun";

import {
  usePMGeneratorPreview,
  usePMGeneratorMutation,
} from "../../../hooks/Settings/PMGenerator/usePMGenerator";

import usePageTitleStore from "../../../store/NavPageTitleStore";

import PMGeneratorPreview from "./PMGeneratorPreview";
import PMGeneratorResult from "./PMGeneratorResult";
import PMGenerationHistory from "./PMGenerationHistory";

import { PM_MONTHS } from "../PPMShared/ppmUtils";

const PMGeneratorMain = () => {
  const pageTitleStore = usePageTitleStore();

  const [month, setMonth] = useState(new Date().getMonth() + 1);

  const [year, setYear] = useState(String(new Date().getFullYear()));

  const [generationResult, setGenerationResult] = useState<IPMGenerationRun>();

  const generateModal = useDisclosure();

  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    pageTitleStore.setPageTitle("PM Generator");
  }, []);

  // Preview

  const previewMutation = usePMGeneratorPreview();

  const previewItems = previewMutation.data ?? [];

  const readyCount = previewItems.filter((item) => item.canGenerate).length;

  const alreadyGeneratedCount = previewItems.filter(
    (item) => item.outcome === "AlreadyGenerated",
  ).length;

  const ineligibleCount = previewItems.filter(
    (item) => item.outcome === "Skipped" || item.outcome === "Failed",
  ).length;

  // Generate

  const generateMutation = usePMGeneratorMutation((result) => {
    setGenerationResult(result);

    generateModal.onClose();

    // A previous preview is no longer valid
    // once generation has been completed.
    previewMutation.reset();
  });

  const isBusy = previewMutation.isLoading || generateMutation.isLoading;

  const parsedYear = Number(year);

  const isValidPeriod =
    Number.isInteger(parsedYear) &&
    parsedYear >= 1 &&
    parsedYear <= 9998 &&
    month >= 1 &&
    month <= 12;

  const clearPreviousResults = () => {
    previewMutation.reset();
    setGenerationResult(undefined);
  };

  const handlePreview = () => {
    if (!isValidPeriod || isBusy) return;

    setGenerationResult(undefined);

    previewMutation.mutate({
      year: parsedYear,
      month,
    });
  };

  const handleGenerate = () => {
    if (
      !isValidPeriod ||
      !previewMutation.isSuccess ||
      readyCount <= 0 ||
      isBusy
    ) {
      return;
    }

    generateMutation.mutate(
      {
        type: "monthly",
        year: parsedYear,
        month,
      },
      {
        onError: () => {
          generateModal.onClose();

          // Re-preview after an unsuccessful
          // request to retrieve the latest status.
          previewMutation.reset();
        },
      },
    );
  };

  const previewTotals = [
    {
      label: "Total Visits",
      value: previewItems.length,
      color: "gray.700",
    },
    {
      label: "Ready to Generate",
      value: readyCount,
      color: "teal.600",
    },
    {
      label: "Already Generated",
      value: alreadyGeneratedCount,
      color: "green.600",
    },
    {
      label: "Ineligible",
      value: ineligibleCount,
      color: "orange.600",
    },
  ];

  return (
    <Card
      mr={{
        base: 2,
        lg: 12,
      }}
      mb={5}
      p={{
        base: 4,
        lg: 10,
      }}
      borderRadius={8}
      boxShadow="none"
    >
      <Heading size="md" mb={5}>
        PM Generator
      </Heading>

      <Tabs w="full" colorScheme="teal" isLazy lazyBehavior="keepMounted">
        <TabList>
          <Tab>Generate Jobs</Tab>

          <Tab isDisabled={isBusy}>Generation History</Tab>
        </TabList>

        <TabPanels>
          {/* Monthly Generator */}

          <TabPanel px={0} py={6}>
            <VStack align="stretch" spacing={5}>
              <Text color="gray.600" fontSize="sm">
                Select a month and year to preview planned maintenance visits
                and generate the corresponding jobs.
              </Text>

              <HStack align="end" spacing={4} wrap="wrap">
                <FormControl
                  w={{
                    base: "full",
                    md: "220px",
                  }}
                >
                  <FormLabel>Month</FormLabel>

                  <Select
                    value={month}
                    isDisabled={isBusy}
                    className="FormControl"
                    onChange={(event) => {
                      setMonth(Number(event.target.value));

                      clearPreviousResults();
                    }}
                  >
                    {PM_MONTHS.map((name, index) => (
                      <option key={name} value={index + 1}>
                        {name}
                      </option>
                    ))}
                  </Select>
                </FormControl>

                <FormControl
                  w={{
                    base: "full",
                    md: "150px",
                  }}
                  isInvalid={!isValidPeriod}
                >
                  <FormLabel>Year</FormLabel>

                  <Input
                    type="number"
                    min={1}
                    max={9998}
                    value={year}
                    isDisabled={isBusy}
                    className="FormControl"
                    onChange={(event) => {
                      setYear(event.target.value);

                      clearPreviousResults();
                    }}
                  />
                </FormControl>

                <Button
                  leftIcon={<SearchIcon />}
                  variant="outline"
                  onClick={handlePreview}
                  isLoading={previewMutation.isLoading}
                  isDisabled={!isValidPeriod || generateMutation.isLoading}
                  loadingText="Loading"
                >
                  Preview
                </Button>
              </HStack>

              {previewMutation.isError && (
                <Alert status="error" borderRadius="md">
                  <AlertIcon />
                  Unable to retrieve the generator preview. Please try again.
                </Alert>
              )}

              {generateMutation.isError && (
                <Alert status="warning" borderRadius="md">
                  <AlertIcon />
                  Generation could not be confirmed. Preview the month again and
                  review Generation History before retrying.
                </Alert>
              )}

              {/* Preview Results */}

              {previewMutation.isSuccess && (
                <>
                  <Divider />

                  <Heading size="sm">
                    Preview — {PM_MONTHS[month - 1]} {year}
                  </Heading>

                  <SimpleGrid
                    columns={{
                      base: 2,
                      xl: 4,
                    }}
                    spacing={4}
                  >
                    {previewTotals.map((total) => (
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

                        <Text
                          fontSize="2xl"
                          fontWeight="bold"
                          color={total.color}
                        >
                          {total.value}
                        </Text>
                      </Box>
                    ))}
                  </SimpleGrid>

                  <PMGeneratorPreview items={previewItems} />

                  {readyCount === 0 && (
                    <Alert status="info" borderRadius="md">
                      <AlertIcon />
                      There are no eligible visits available for generation in
                      this preview.
                    </Alert>
                  )}

                  <HStack justify="end">
                    <Button
                      leftIcon={<FaPlay />}
                      colorScheme="teal"
                      isDisabled={readyCount === 0 || isBusy}
                      isLoading={generateMutation.isLoading}
                      onClick={generateModal.onOpen}
                    >
                      Generate Jobs ({readyCount})
                    </Button>
                  </HStack>
                </>
              )}

              {/* Completed Generation Results */}

              {generationResult && (
                <>
                  <Divider />

                  <PMGeneratorResult result={generationResult} />
                </>
              )}
            </VStack>
          </TabPanel>

          {/* Generation History */}

          <TabPanel px={0} py={6}>
            <PMGenerationHistory />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Generation Confirmation */}

      <AlertDialog
        isOpen={generateModal.isOpen}
        leastDestructiveRef={cancelRef}
        onClose={() => {
          if (!generateMutation.isLoading) {
            generateModal.onClose();
          }
        }}
        isCentered
      >
        <AlertDialogOverlay />

        <AlertDialogContent>
          <AlertDialogHeader>Confirm PM Generation</AlertDialogHeader>

          <AlertDialogBody>
            <Text mb={3}>
              Are you sure you want to generate PM Jobs for{" "}
              <strong>
                {PM_MONTHS[month - 1]} {year}
              </strong>
              ?
            </Text>

            <Text mb={3}>
              The preview contains <strong>{readyCount}</strong> eligible
              visit(s).
            </Text>

            <Alert status="info" borderRadius="md">
              <AlertIcon />
              The backend will recheck all visits for the selected month.
              Previously generated jobs will not be duplicated. The final count
              may differ from the preview.
            </Alert>

            <Text mt={4} fontSize="sm" color="gray.500">
              Generated jobs will appear in the normal Jobs module with an Open
              status. No engineers will be assigned automatically.
            </Text>
          </AlertDialogBody>

          <AlertDialogFooter>
            <Button
              ref={cancelRef}
              onClick={generateModal.onClose}
              isDisabled={generateMutation.isLoading}
            >
              Cancel
            </Button>

            <Button
              ml={3}
              colorScheme="teal"
              onClick={handleGenerate}
              isLoading={generateMutation.isLoading}
              loadingText="Generating"
            >
              Generate Jobs
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
};

export default PMGeneratorMain;
