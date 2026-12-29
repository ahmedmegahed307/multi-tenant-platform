import { ArrowBackIcon } from "@chakra-ui/icons";
import {
  Badge,
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  Flex,
  FormControl,
  FormLabel,
  Heading,
  HStack,
  Icon,
  Select,
  Spacer,
  StackDivider,
  Text,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { FaRegListAlt } from "react-icons/fa";

import { IconFlag } from "../../../../../assets/icons/jobs/IconFlag";
import useMSDataMutation from "../../../../../hooks/Settings/MaintenanceSheet/MSData/useMSDataMutation";
import useCreateMSData from "../../../../../hooks/Settings/MaintenanceSheet/MSData/useCreateMSData";
import { useGetJobMSById } from "../../../../../hooks/Jobs/useGetJobMS";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import { IJobMSs } from "../../../../../interfaces/IJob";

// Change this import path to wherever your enum is located
import { EMSFieldType } from "../../../../../enums/EMSFieldType";

const JobMaintenanceSheetDetails = () => {
  const { id } = useParams();

  const jobMSId = Number(id);

  const { data, isLoading, isError } = useGetJobMSById(jobMSId);

  const [jobMS, setJobMS] = useState<IJobMSs | undefined>(undefined);
  const [fields, setFields] = useState<any[]>([]);
  const [msData, setMsData] = useState<any[]>([]);

  const msDataQuery = useCreateMSData();
  const msDataBatchMutation = useMSDataMutation(false, true);

  /**
   * Load maintenance sheet data.
   */
  useEffect(() => {
    if (!data) return;

    setJobMS(data);
    setMsData(data.msDatas || []);

    const activeFields =
      data?.maintenanceSheet?.msFields
        ?.filter((field) => field.isActive)
        ?.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) || [];

    setFields(activeFields);
  }, [data]);

  /**
   * Get the current value for a maintenance sheet field.
   */
  const getFieldValue = (msFieldId: number): string => {
    return msData.find((item) => item.msFieldId === msFieldId)?.dataValue ?? "";
  };

  /**
   * Update an existing MSData item or create a new local item.
   *
   * Existing records keep their ID so handleBatchUpdate knows
   * whether they need to be created or updated.
   */
  const updateFieldValue = (msFieldId: number, value: string) => {
    if (!jobMS) return;

    setMsData((previousData) => {
      const existingIndex = previousData.findIndex(
        (item) => item.msFieldId === msFieldId,
      );

      // Existing MSData
      if (existingIndex !== -1) {
        return previousData.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                dataValue: value,
              }
            : item,
        );
      }

      // New MSData
      return [
        ...previousData,
        {
          jobMSId: jobMS.id,
          msFieldId,
          dataValue: value,
        },
      ];
    });
  };

  /**
   * Create new MSData records and update existing records.
   */
  const handleBatchUpdate = async () => {
    const dataToCreate = msData.filter((item) => !item?.id);
    const dataToUpdate = msData.filter((item) => item?.id);

    if (dataToCreate.length > 0) {
      await msDataQuery.mutateAsync(dataToCreate);
    }

    if (dataToUpdate.length > 0) {
      await msDataBatchMutation.mutateAsync(dataToUpdate);
    }
  };

  /**
   * Render a field based on msFieldTypeId.
   */
  const renderField = (field: any) => {
    const value = getFieldValue(field.id);

    switch (field.msFieldTypeId) {
      /**
       * HEADER
       */
      case EMSFieldType.Header:
        return (
          <Heading as="h2" fontSize="2xl" color="Primary.700">
            {field.name}
          </Heading>
        );

      /**
       * SUBHEADER
       */
      case EMSFieldType.Subheader:
        return (
          <Heading as="h3" fontSize="xl" color="gray.700">
            {field.name}
          </Heading>
        );

      /**
       * TITLE
       */
      case EMSFieldType.Title:
        return (
          <Heading as="h1" fontSize="3xl" color="Primary.700">
            {field.name}
          </Heading>
        );

      /**
       * TEXTBOX
       */
      case EMSFieldType.Textbox:
        return (
          <FormControl isRequired={field.isRequired}>
            <FormLabel fontWeight="bold">{field.name}</FormLabel>

            <Textarea
              w={{
                base: "100%",
                xl: "50%",
              }}
              color="gray.500"
              resize={{
                base: "vertical",
                md: "none",
              }}
              value={value}
              onChange={(e) => updateFieldValue(field.id, e.target.value)}
              placeholder="Enter your answer here..."
              focusBorderColor="Primary.500"
            />
          </FormControl>
        );

      /**
       * DROPDOWN
       *
       * initialValue example:
       *
       * "yes,no"
       *
       * becomes:
       *
       * ["yes", "no"]
       */
      case EMSFieldType.Dropdown: {
        const options =
          field.initialValue
            ?.split(",")
            .map((option: string) => option.trim())
            .filter(Boolean) || [];

        return (
          <FormControl isRequired={field.isRequired}>
            <FormLabel fontWeight="bold">{field.name}</FormLabel>

            <Select
              w={{
                base: "100%",
                xl: "50%",
              }}
              value={value}
              onChange={(e) => updateFieldValue(field.id, e.target.value)}
              placeholder="Select an option"
              focusBorderColor="Primary.500"
            >
              {options.map((option: string) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
          </FormControl>
        );
      }

      /**
       * CHECKBOX
       *
       * Stored as:
       *
       * "yes"
       * "no"
       */
      case EMSFieldType.Checkbox:
        return (
          <FormControl isRequired={field.isRequired}>
            <Checkbox
              isChecked={value === "yes"}
              onChange={(e) =>
                updateFieldValue(field.id, e.target.checked ? "yes" : "no")
              }
              colorScheme="teal"
            >
              <Text fontWeight="bold">{field.name}</Text>
            </Checkbox>
          </FormControl>
        );

      /**
       * PICTURE
       *
       * Ignored for now.
       */
      case EMSFieldType.Picture:
        return null;

      default:
        return null;
    }
  };

  if (isLoading) {
    return <IsLoading />;
  }

  if (isError) {
    return <IsError />;
  }

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow="none">
      {/* Back button */}
      <Box mb={5}>
        <Link to={`/jobs/${jobMS?.jobId}`}>
          <HStack
            fontSize="14px"
            align="flex-start"
            color="Neutral.500"
            spacing={0}
            _hover={{
              color: "Primary.700",
            }}
          >
            <ArrowBackIcon mt={1} />

            <Text>Back to job detail</Text>
          </HStack>
        </Link>
      </Box>

      {/* Sheet Header */}
      <HStack>
        <Flex
          gap={2}
          flexDir={{
            base: "column",
            md: "row",
          }}
        >
          <HStack spacing={0}>
            {/* Mandatory flag */}
            <Button
              title={
                jobMS?.maintenanceSheet?.isMandatory
                  ? "Mandatory"
                  : "Not Mandatory"
              }
              variant="link"
              textDecoration="none"
              color={
                jobMS?.maintenanceSheet?.isMandatory ? "Error.500" : "green.500"
              }
              leftIcon={<IconFlag />}
              aria-label={
                jobMS?.maintenanceSheet?.isMandatory
                  ? "Mandatory"
                  : "Not Mandatory"
              }
              mr={-3}
            />

            <Heading fontSize="xl" color="Primary.700" mt={1}>
              {jobMS?.maintenanceSheet?.name || "N/A"}
            </Heading>
          </HStack>

          {/* Completion status */}
          {jobMS?.isCompleted ? (
            <Badge
              variant="subtle"
              borderRadius="lg"
              w={120}
              px={8}
              py={1.5}
              color="green"
              background="green.100"
            >
              Completed
            </Badge>
          ) : (
            <Badge
              variant="subtle"
              borderRadius="lg"
              w={120}
              px={4}
              py={1.5}
              color="red"
              background="red.100"
            >
              Not Completed
            </Badge>
          )}
        </Flex>

        <Spacer />

        {/* Top Update Button */}
        <Button
          variant="outline"
          onClick={handleBatchUpdate}
          isLoading={msDataQuery.isLoading || msDataBatchMutation.isLoading}
        >
          Update
        </Button>
      </HStack>

      <Divider my={4} borderColor="gray.200" />

      {/* Maintenance Sheet Fields */}
      {fields.length > 0 ? (
        <Box p={4} border="none">
          <VStack
            align="stretch"
            divider={<StackDivider borderColor="gray.200" />}
            spacing={4}
          >
            {fields.map((field) => (
              <Box key={field.id}>{renderField(field)}</Box>
            ))}
          </VStack>

          {/* Bottom Update Button */}
          <Button
            variant="outline"
            mt={6}
            onClick={handleBatchUpdate}
            isLoading={msDataQuery.isLoading || msDataBatchMutation.isLoading}
          >
            Update
          </Button>
        </Box>
      ) : (
        <Box textAlign="center" mt={8}>
          <VStack spacing={4}>
            <Icon as={FaRegListAlt} boxSize={12} color="gray.500" />

            <Text fontSize="xl" fontWeight="bold" color="gray.600">
              No Fields found.
            </Text>
          </VStack>
        </Box>
      )}
    </Card>
  );
};

export default JobMaintenanceSheetDetails;
