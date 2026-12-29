import {
  Card,
  Center,
  Heading,
  Box,
  Flex,
  Text,
  Input,
  Checkbox,
  Select,
  Divider,
  HStack,
} from "@chakra-ui/react";
import { Link, useParams } from "react-router-dom";
import { ArrowBackIcon } from "@chakra-ui/icons";

import { LogoSVG } from "../../../assets/icons/sidemenu/logoWhiteSVG";
import useGetMSById from "../../../hooks/Settings/MaintenanceSheet/useGetMSById";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";

const PreviewMaintenanceSheet = () => {
  const { id } = useParams();

  const {
    data: maintenanceSheet,
    isLoading,
    isError,
  } = useGetMSById(parseInt(id!));

  if (isLoading) {
    return <IsLoading />;
  }

  if (isError) {
    return <IsError />;
  }

  return (
    <Card
      mr={12}
      mb={5}
      p={10}
      borderRadius={8}
      boxShadow="none"
      position="relative"
    >
      {/* Back */}
      <Link to="/globalSettings/maintenanceSheet">
        <HStack
          fontSize="14px"
          align="flex-start"
          color="Neutral.500"
          spacing={0}
          _hover={{ color: "Primary.700" }}
        >
          <ArrowBackIcon mt={1} />
          <Text>Back to Maintenance Sheets</Text>
        </HStack>
      </Link>

      {/* Logo */}
      <Center>
        <LogoSVG />
      </Center>

      {/* Maintenance Sheet Name */}
      <Heading fontSize="lg" my={5}>
        {maintenanceSheet?.name}
      </Heading>

      {/* Fields */}
      {maintenanceSheet?.msFields
        ?.filter((field) => field.isActive && field.msFieldTypeId !== 8)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((field) => {
          const fieldType = field.msFieldType?.name;

          const isHeader = fieldType === "Header";
          const isSubheader = fieldType === "SubHeader";

          /**
           * Header
           */
          if (isHeader) {
            return (
              <Box key={field.id} mt={4}>
                <Text
                  w="full"
                  p={3}
                  bg="Primary.50"
                  color="Primary.700"
                  fontWeight="bold"
                  fontSize="md"
                  borderRadius="md"
                >
                  {field.name}
                </Text>
              </Box>
            );
          }

          /**
           * Subheader
           */
          if (isSubheader) {
            return (
              <Box key={field.id} mt={4}>
                <Text
                  w="full"
                  p={3}
                  bg="gray.100"
                  color="gray.700"
                  fontWeight="bold"
                  fontSize="md"
                  borderRadius="md"
                >
                  {field.name}
                </Text>
              </Box>
            );
          }

          /**
           * Normal Fields
           */
          return (
            <Box key={field.id} mt={4}>
              <Flex
                flexDir={{
                  base: "column",
                  lg: "row",
                }}
              >
                {/* Field Name */}
                <Text flex={1} p={2}>
                  {field.name}

                  {field.isRequired && (
                    <Text as="span" color="red.500" ml={1}>
                      *
                    </Text>
                  )}
                </Text>

                {/* Field Value */}
                <Box flex={2} p={2}>
                  {/* Checkbox */}
                  {fieldType === "Checkbox" ? (
                    <Checkbox
                      isChecked={field.initialValue === "true"}
                      colorScheme={
                        field.initialValue === "true" ? "Primary" : "gray"
                      }
                      variant="outline"
                    />
                  ) : fieldType === "Dropdown" ? (
                    /**
                     * Dropdown
                     */
                    <Select defaultValue="" focusBorderColor="Primary.600">
                      <option value="" disabled>
                        Select an option
                      </option>

                      {field.initialValue
                        ?.split(",")
                        .map((option) => option.trim())
                        .filter(Boolean)
                        .map((option, index) => (
                          <option key={index} value={option}>
                            {option}
                          </option>
                        ))}
                    </Select>
                  ) : (
                    /**
                     * Textbox
                     */
                    <Input
                      type="text"
                      defaultValue={field.initialValue}
                      focusBorderColor="Primary.600"
                    />
                  )}
                </Box>

                {/* Comments */}
                <Box flex={2} p={2}>
                  <Input
                    focusBorderColor="Primary.600"
                    type="text"
                    placeholder="Comments"
                  />
                </Box>
              </Flex>

              <Box p={2}>
                <Divider my={1} />
              </Box>
            </Box>
          );
        })}
    </Card>
  );
};

export default PreviewMaintenanceSheet;
