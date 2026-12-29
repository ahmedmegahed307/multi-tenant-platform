import {
  Badge,
  Box,
  Flex,
  Heading,
  HStack,
  Image,
  Table,
  Tbody,
  Td,
  Text,
  Tr,
} from "@chakra-ui/react";

import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import MSIcon from "../../../../../../assets/icons/shared/MSIcon";

import { IJob, IJobMSs } from "../../../../../../interfaces/IJob";
import { EMSFieldType } from "../../../../../../enums/EMSFieldType";

interface Props {
  jobMS: IJobMSs[];
  job?: IJob;
  logo: any;
}

const ServiceReportMS = ({ jobMS, logo }: Props) => {
  /**
   * Get the saved answer for a particular field.
   *
   * Always match:
   *
   * MSField.id === MSData.msFieldId
   *
   * Do not use array indexes because headers/subheaders
   * don't necessarily have MSData entries.
   */
  const getFieldValue = (currentJobMS: IJobMSs, fieldId?: number): string => {
    if (!fieldId) {
      return "";
    }

    return (
      currentJobMS.msDatas?.find((data) => data.msFieldId === fieldId)
        ?.dataValue ?? ""
    );
  };

  /**
   * ============================================================
   * CHECKBOX
   * ============================================================
   *
   * Important:
   * We are NOT using Unicode:
   *
   * ☑
   * ☐
   *
   * because PDF renderers can give those glyphs different
   * widths/baselines.
   *
   * Instead we draw our own 14x14 square.
   */
  const renderCheckbox = (value: string) => {
    const normalizedValue = value?.trim().toLowerCase() ?? "";

    const checked =
      normalizedValue === "true" ||
      normalizedValue === "yes" ||
      normalizedValue === "1";

    return (
      <Flex
        display="flex"
        alignItems="center"
        justifyContent="flex-start"
        width="100%"
        height="22px"
      >
        {/* Checkbox */}
        <Box
          width="14px"
          height="14px"
          minWidth="14px"
          maxWidth="14px"
          minHeight="14px"
          maxHeight="14px"
          boxSizing="border-box"
          border="1.5px solid"
          borderColor={checked ? "#03BAC6" : "#AAB7C4"}
          backgroundColor={checked ? "#03BAC6" : "#FFFFFF"}
          position="relative"
          flexShrink={0}
        >
          {checked && (
            <>
              {/* Check mark drawn with CSS */}
              <Box
                position="absolute"
                left="4px"
                top="1px"
                width="4px"
                height="8px"
                borderRight="2px solid white"
                borderBottom="2px solid white"
                transform="rotate(45deg)"
              />
            </>
          )}
        </Box>

        {/* Fixed spacing */}
        <Box width="8px" minWidth="8px" flexShrink={0} />

        {/* Value */}
        <Text
          fontSize="sm"
          lineHeight="20px"
          m={0}
          p={0}
          color="#484646"
          whiteSpace="nowrap"
        >
          {checked ? "Yes" : "No"}
        </Text>
      </Flex>
    );
  };

  /**
   * ============================================================
   * DROPDOWN
   * ============================================================
   *
   * Displays options as radio buttons.
   *
   * Example:
   *
   *  ● yes    ○ no
   *
   * But the circles are CSS shapes, NOT Unicode characters.
   */
  const renderDropdown = (initialValue?: string, selectedValue?: string) => {
    const options =
      initialValue
        ?.split(",")
        .map((option) => option.trim())
        .filter(Boolean) ?? [];

    if (options.length === 0) {
      return (
        <Text fontSize="sm" lineHeight="20px" m={0} p={0} color="#484646">
          {selectedValue || "-"}
        </Text>
      );
    }

    const normalizedSelected = selectedValue?.trim().toLowerCase() ?? "";

    return (
      <Flex
        display="flex"
        alignItems="center"
        justifyContent="flex-start"
        width="100%"
        minHeight="22px"
        flexWrap="wrap"
      >
        {options.map((option, index) => {
          const isSelected = option.toLowerCase() === normalizedSelected;

          return (
            <Flex
              key={`${option}-${index}`}
              display="flex"
              alignItems="center"
              justifyContent="flex-start"
              height="22px"
              mr={5}
              flexShrink={0}
            >
              {/* Radio outer circle */}
              <Box
                width="14px"
                height="14px"
                minWidth="14px"
                maxWidth="14px"
                minHeight="14px"
                maxHeight="14px"
                borderRadius="50%"
                border="1.5px solid"
                borderColor={isSelected ? "#03BAC6" : "#AAB7C4"}
                boxSizing="border-box"
                position="relative"
                flexShrink={0}
              >
                {/* Selected inner circle */}
                {isSelected && (
                  <Box
                    position="absolute"
                    width="6px"
                    height="6px"
                    borderRadius="50%"
                    backgroundColor="#03BAC6"
                    left="50%"
                    top="50%"
                    transform="translate(-50%, -50%)"
                  />
                )}
              </Box>

              {/* Fixed spacing */}
              <Box width="7px" minWidth="7px" flexShrink={0} />

              {/* Option text */}
              <Text
                fontSize="sm"
                lineHeight="20px"
                m={0}
                p={0}
                whiteSpace="nowrap"
                color={isSelected ? "#03BAC6" : "#484646"}
                fontWeight={isSelected ? "bold" : "normal"}
              >
                {option}
              </Text>
            </Flex>
          );
        })}
      </Flex>
    );
  };

  /**
   * ============================================================
   * NORMAL TEXT VALUE
   * ============================================================
   */
  const renderTextValue = (value: string) => {
    return (
      <Text
        fontSize="sm"
        lineHeight="20px"
        m={0}
        p={0}
        color="#484646"
        wordBreak="break-word"
      >
        {value || "-"}
      </Text>
    );
  };

  return (
    <>
      {/* ======================================================
          REPORT HEADER
      ====================================================== */}
      <Box bgColor="#E8F9FB" p={5} mb={5}>
        <HStack mt={5}>
          {/* Client Logo */}
          <Box position="absolute" top={8} right={8}>
            <Image
              src={logo ?? clientLogo}
              h={12}
              backgroundColor="transparent"
            />
          </Box>

          {/* Maintenance Sheet Icon */}
          <Badge
            p={3}
            borderRadius="50%"
            backgroundColor="#03BAC6"
            display="flex"
          >
            <MSIcon />
          </Badge>

          <Heading mb={5} fontSize="22px">
            Maintenance Sheet
          </Heading>
        </HStack>
      </Box>

      {/* ======================================================
          MAINTENANCE SHEETS
      ====================================================== */}
      {jobMS.map((currentJobMS) => {
        /**
         * Active fields only.
         *
         * Title is excluded.
         *
         * Sort fields by Order.
         */
        const orderedFields =
          currentJobMS.maintenanceSheet?.msFields
            ?.filter(
              (field) =>
                field.isActive && field.msFieldTypeId !== EMSFieldType.Title,
            )
            .sort(
              (a, b) =>
                (a.order ?? Number.MAX_SAFE_INTEGER) -
                (b.order ?? Number.MAX_SAFE_INTEGER),
            ) ?? [];

        return (
          <Box key={currentJobMS.id} mb={6} width="100%">
            {/* =================================================
                MAINTENANCE SHEET NAME
            ================================================= */}
            <Text
              pl={6}
              py={2}
              fontWeight="bold"
              background="#F0F0F0"
              color="#1A1A1A"
            >
              {currentJobMS.maintenanceSheet?.name}
            </Text>

            {/* =================================================
                FIELD TABLE
            ================================================= */}
            <Table
              variant="simple"
              width="100%"
              border="1px solid #F0F0F0"
              sx={{
                tableLayout: "fixed",
                borderCollapse: "collapse",
              }}
            >
              {/* Explicit column widths */}
              <colgroup>
                <col style={{ width: "52%" }} />
                <col style={{ width: "48%" }} />
              </colgroup>

              <Tbody color="#484646">
                {orderedFields.map((field) => {
                  const value = getFieldValue(currentJobMS, field.id);

                  /**
                   * ==========================================
                   * HEADER
                   * ==========================================
                   */
                  if (field.msFieldTypeId === EMSFieldType.Header) {
                    return (
                      <Tr key={field.id}>
                        <Td
                          colSpan={2}
                          py={3}
                          px={5}
                          background="#E8F9FB"
                          color="#087F87"
                          borderBottom="1px solid #D5F0F2"
                        >
                          <Text m={0} p={0} fontWeight="bold" lineHeight="20px">
                            {field.name}
                          </Text>
                        </Td>
                      </Tr>
                    );
                  }

                  /**
                   * ==========================================
                   * SUBHEADER
                   * ==========================================
                   */
                  if (field.msFieldTypeId === EMSFieldType.Subheader) {
                    return (
                      <Tr key={field.id}>
                        <Td
                          colSpan={2}
                          py={2.5}
                          px={5}
                          background="#F0F0F0"
                          color="#484646"
                          borderBottom="1px solid #E2E2E2"
                        >
                          <Text m={0} p={0} fontWeight="bold" lineHeight="20px">
                            {field.name}
                          </Text>
                        </Td>
                      </Tr>
                    );
                  }

                  /**
                   * ==========================================
                   * NORMAL FIELD
                   * ==========================================
                   */
                  return (
                    <Tr key={field.id}>
                      {/* ======================================
                          QUESTION
                      ====================================== */}
                      <Td
                        py={0}
                        px={5}
                        height="46px"
                        verticalAlign="middle"
                        borderBottom="1px solid #EDF2F7"
                      >
                        <Box display="table" width="100%" height="46px">
                          <Box display="table-cell" verticalAlign="middle">
                            <Text
                              fontSize="sm"
                              lineHeight="20px"
                              m={0}
                              p={0}
                              color="#484646"
                            >
                              {field.name}

                              {field.isRequired && (
                                <Text as="span" color="red.500" ml={1}>
                                  *
                                </Text>
                              )}
                            </Text>
                          </Box>
                        </Box>
                      </Td>

                      {/* ======================================
                          ANSWER
                      ====================================== */}
                      <Td
                        py={0}
                        px={5}
                        height="46px"
                        verticalAlign="middle"
                        borderBottom="1px solid #EDF2F7"
                      >
                        {/*
                          IMPORTANT:

                          display: table/table-cell is intentional.

                          html2canvas / jsPDF generally handles
                          this more consistently than nested Flex
                          vertical alignment inside actual tables.
                        */}
                        <Box display="table" width="100%" height="46px">
                          <Box
                            display="table-cell"
                            verticalAlign="middle"
                            textAlign="left"
                          >
                            {field.msFieldTypeId === EMSFieldType.Checkbox
                              ? renderCheckbox(value)
                              : field.msFieldTypeId === EMSFieldType.Dropdown
                                ? renderDropdown(field.initialValue, value)
                                : field.msFieldTypeId === EMSFieldType.Picture
                                  ? renderTextValue("-")
                                  : renderTextValue(value)}
                          </Box>
                        </Box>
                      </Td>
                    </Tr>
                  );
                })}
              </Tbody>
            </Table>
          </Box>
        );
      })}
    </>
  );
};

export default ServiceReportMS;
