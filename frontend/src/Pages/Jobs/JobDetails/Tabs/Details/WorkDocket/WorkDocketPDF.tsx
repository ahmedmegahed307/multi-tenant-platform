import {
  Box,
  Button,
  Heading,
  Table,
  Tbody,
  Td,
  Tr,
  Text,
  Thead,
  Th,
  HStack,
  Flex,
  Divider,
  GridItem,
  Grid,
  Badge,
  VStack,
  Image,
  useToast,
} from "@chakra-ui/react";
import { useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import moment from "moment";
import WorkDocketIcon from "../../../../../../assets/icons/workdocket/WorkDocketIcon";
import ClorfulLocationIcon from "../../../../../../assets/icons/shared/ClorfulLocationIcon";
import ColorfulEmailIcon from "../../../../../../assets/icons/shared/ColorfulEmailIcon";
import ColorfulPhoneIcon from "../../../../../../assets/icons/shared/ColorfulPhoneIcon";

import { IJob } from "../../../../../../interfaces/IJob";
import whiteLogo from "../../../../../../assets/icons/shared/whitelogo.png";
// import signature from "../../../../../../assets/img/shared/signature.png";
import { FaFilePdf } from "react-icons/fa";
import { SendWorkDocketToClient } from "../../../../../../services/pdfService";
import { brandCompactName } from "../../../../../../statics/brand";
import { formatDateToIrishDate } from "../../../../../../utilities/formatDateToIrishDate";
interface WorkDocketPDF {
  clientId: number;
  pdfFile: File;
}
interface Props {
  job: IJob;
  logo: any;
}

const WorkDocketPDF = ({ job, logo }: Props) => {
  const fetchImageAsBase64 = async (url: string) => {
    // Dynamically prepend the proxy prefix if the URL belongs to Azure Blob
    const isAzureBlob = url.includes("ukfsstaging.blob.core.windows.net");
    const proxyUrl = isAzureBlob
      ? url.replace("https://ukfsstaging.blob.core.windows.net", "/api")
      : url;

    const response = await fetch(proxyUrl); // Use the proxy URL
    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`);
    }

    const blob = await response.blob();
    return new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  };

  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  // Sessions included in the Work Docket
  const includedSessions =
    job?.jobSessions?.filter((session) => session.includeInWorkDocket) ?? [];

  // Calculate duration in minutes
  const calculateMinutes = (
    start?: string | Date | null,
    end?: string | Date | null,
  ): number => {
    if (!start || !end) return 0;

    const startDate = moment(start);
    const endDate = moment(end);

    if (!startDate.isValid() || !endDate.isValid()) return 0;

    return Math.max(0, endDate.diff(startDate, "minutes"));
  };

  // Total travel time
  const totalTravelMinutes = includedSessions.reduce(
    (total, session) =>
      total + calculateMinutes(session.travelStart, session.travelEnd),
    0,
  );

  // Total work time
  const totalWorkMinutes = includedSessions.reduce(
    (total, session) =>
      total + calculateMinutes(session.workStart, session.workEnd),
    0,
  );

  // Format minutes as hours and minutes
  const formatDuration = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    return `${hours}h ${remainingMinutes}m`;
  };
  const pdfRef = useRef(null);

  const openPDFInNewWindow = (pdf: jsPDF) => {
    const pdfBlob = pdf.output("blob");
    const pdfUrl = URL.createObjectURL(pdfBlob);
    window.open(pdfUrl, "_blank");
  };

  const OpenPDF = () => {
    const input = pdfRef.current;
    if (!input) {
      return;
    }

    html2canvas(input, { scale: 2, allowTaint: true, useCORS: true }).then(
      (canvas) => {
        // Reduce scale to 1
        const imgData = canvas.toDataURL("image/jpeg", 1); // Compress image using JPEG format with 100% quality
        const pdfWidth = 210;
        const pdfHeight = 297;
        const pdf = new jsPDF("p", "mm", [pdfWidth, pdfHeight]);

        const imgProps = pdf.getImageProperties(imgData);
        const imgWidth = pdfWidth;
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        const headerHeight = 5;
        const footerHeight = 14;
        const signatureHeight = 40;
        const contentHeight =
          pdfHeight - headerHeight - footerHeight - signatureHeight;
        let position = 0;
        let pageCount = 1;

        if (imgHeight < contentHeight) {
          pdf.addImage(
            imgData,
            "JPEG",
            0,
            position + headerHeight,
            imgWidth,
            imgHeight,
          ); // Use JPEG format
        } else {
          let heightLeft = imgHeight;

          while (heightLeft > 0) {
            pdf.addImage(
              imgData,
              "JPEG",
              0,
              position + headerHeight,
              imgWidth,
              imgHeight,
            ); // Use JPEG format
            heightLeft -= contentHeight - 10;
            position -= contentHeight - 10;

            if (heightLeft > 0) {
              pdf.addPage();
              pageCount++;
            }
          }
        }
        for (let i = 1; i <= pageCount; i++) {
          pdf.setPage(i);
          pdf.setFillColor("#FFFFFF");
          pdf.rect(0, 0, pdfWidth, 5, "F");
        }

        const addSignatureBox = async () => {
          const signatureHeight = 40;
          const footerHeight = 14;
          const pageHeight = pdf.internal.pageSize.height;
          const signatureY = pageHeight - footerHeight - signatureHeight;

          pdf.setPage(1);
          pdf.setFillColor("#ffffff");
          pdf.rect(0, signatureY, pdfWidth, signatureHeight, "F");

          pdf.setTextColor("#000000");
          pdf.setFontSize(10);
          pdf.text("Engineer Signature", 10, signatureY + 5);

          const engineerSignature = job?.engineerSignature;
          if (engineerSignature) {
            pdf.addImage(
              engineerSignature,
              "JPEG",
              5,
              signatureY + 8,
              60,
              18,
              undefined,
              "FAST",
            );
          }

          // Divider above Engineer Name
          pdf.setDrawColor("#999999");
          pdf.setLineWidth(0.3);
          pdf.line(10, signatureY + 27, 95, signatureY + 27);

          pdf.setFontSize(10);
          pdf.text(
            `Engineer Name: ${job?.engineerNameOnSignature ?? "-"}`,
            10,
            signatureY + 33,
          );

          pdf.setFontSize(10);
          pdf.text("Client Signature", 110, signatureY + 5);
          const clientSignature = job?.clientSignature;
          if (clientSignature) {
            pdf.addImage(
              clientSignature,
              "JPEG",
              110, // Same X position as Client Name
              signatureY + 8,
              60,
              18,
              undefined,
              "FAST",
            );
          }

          // Divider above Client Name
          pdf.setDrawColor("#999999");
          pdf.setLineWidth(0.3);
          pdf.line(110, signatureY + 27, 200, signatureY + 27);

          pdf.setFontSize(10);
          pdf.text(
            `Client Name: ${job?.clientNameOnSignature ?? "-"}`,
            110,
            signatureY + 33,
          );
        };

        addSignatureBox();

        const todayDate = moment().format("YYYY-MM-DD");
        const pdfFileName = `WorkDocket_JobId:${job?.externalId}_${todayDate}.pdf`;
        pdf.save(pdfFileName);
        openPDFInNewWindow(pdf);
      },
    );
  };

  //send pdf to client
  const sendPDFToBackend = () => {
    setIsLoading(true);

    const input = pdfRef.current;
    if (!input) {
      return;
    }

    html2canvas(input, { scale: 2, allowTaint: true, useCORS: true }).then(
      async (canvas) => {
        // Reduce scale to 1
        const imgData = canvas.toDataURL("image/jpeg", 1); // Compress image using JPEG format with 100% quality
        const pdfWidth = 210;
        const pdfHeight = 297;
        const pdf = new jsPDF("p", "mm", [pdfWidth, pdfHeight]);

        const imgProps = pdf.getImageProperties(imgData);
        const imgWidth = pdfWidth;
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        const headerHeight = 5;
        const footerHeight = 14;
        const signatureHeight = 40;
        const contentHeight =
          pdfHeight - headerHeight - footerHeight - signatureHeight;
        let position = 0;
        let pageCount = 1;

        if (imgHeight < contentHeight) {
          pdf.addImage(
            imgData,
            "JPEG",
            0,
            position + headerHeight,
            imgWidth,
            imgHeight,
          ); // Use JPEG format
        } else {
          let heightLeft = imgHeight;

          while (heightLeft > 0) {
            pdf.addImage(
              imgData,
              "JPEG",
              0,
              position + headerHeight,
              imgWidth,
              imgHeight,
            ); // Use JPEG format
            heightLeft -= contentHeight - 10;
            position -= contentHeight - 10;

            if (heightLeft > 0) {
              pdf.addPage();
              pageCount++;
            }
          }
        }
        for (let i = 1; i <= pageCount; i++) {
          pdf.setPage(i);
          pdf.setFillColor("#FFFFFF");
          pdf.rect(0, 0, pdfWidth, 5, "F");
        }

        const addSignatureBox = async () => {
          const signatureHeight = 40;
          const footerHeight = 14;
          const pageHeight = pdf.internal.pageSize.height;
          const signatureY = pageHeight - footerHeight - signatureHeight;

          pdf.setPage(1);
          pdf.setFillColor("#ffffff");
          pdf.rect(0, signatureY, pdfWidth, signatureHeight, "F");

          pdf.setTextColor("#000000");
          pdf.setFontSize(10);
          pdf.text("Engineer Signature", 10, signatureY + 5);

          const engineerSignature = job?.engineerSignature;
          if (engineerSignature) {
            pdf.addImage(
              engineerSignature,
              "JPEG",
              5,
              signatureY + 10,
              60,
              25,
              undefined,
              "FAST",
            );
          }

          pdf.setFontSize(10);
          pdf.text("Client Signature", 110, signatureY + 5);

          const clientSignature = job?.clientSignature;
          if (clientSignature) {
            pdf.addImage(
              clientSignature,
              "JPEG",
              pdfWidth / 2 - 30,
              signatureY + 10,
              60,
              25,
              undefined,
              "FAST",
            );
          }
        };

        addSignatureBox();

        for (let i = 1; i <= pageCount; i++) {
          pdf.setPage(i);
          pdf.setFillColor("#03BAC6");
          pdf.rect(0, pdf.internal.pageSize.height - 14, pdfWidth, 14, "F");
          pdf.setTextColor("#FCFCFC");
          pdf.setFontSize(10);
          pdf.text(
            "Powered by",
            pdfWidth / 2 - 20,
            pdf.internal.pageSize.height - 7,
            { align: "center" },
          );

          const logoSrc = whiteLogo;
          pdf.addImage(
            logoSrc,
            "PNG",
            pdfWidth / 2 - 10,
            pdf.internal.pageSize.height - 10,
            undefined,
            undefined,
          );

          pdf.text(
            brandCompactName,
            pdfWidth / 2 + 10,
            pdf.internal.pageSize.height - 7,
            { align: "center" },
          );
        }
        // Construct PDF file name and download it
        const todayDate = moment().format("YYYY-MM-DD");
        const pdfFileName = `WorkDocket_JobId:${job?.externalId}_${todayDate}.pdf`;

        // Create a File object from the PDF
        const pdfFile = new File([pdf.output("blob")], pdfFileName, {
          type: "application/pdf",
        });

        // Create FormData and append the clientId and PDF file
        const formData = new FormData();
        formData.append("clientId", job.client?.id?.toString());
        formData.append("PDF", pdfFile);

        // Send the formData to the backend using the postMultiForm method from  PDF service
        await SendWorkDocketToClient(formData);
        setIsLoading(false);
        //toast
        toast({
          title: "Success",
          description: "PDF sent to client successfully",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
      },
    );
  };

  return (
    <>
      <div
        ref={pdfRef}
        style={{
          position: "absolute",
          width: "794px",
          height: "auto",
          left: "-9999px",
          top: "-9999px",
          color: "black",
        }}
      >
        <Box position={"relative"}>
          <Box bgColor={"white"}>
            <Flex
              justifyContent="space-between"
              alignItems="center"
              px={8}
              pb={6}
              minH="120px"
              borderBottom="1px solid #E7E7E7"
            >
              {/* Logo - Top Left */}
              <Image
                src={logo || clientLogo}
                maxW="160px"
                maxH="85px"
                objectFit="contain"
              />

              {/* Title and Job Number - Top Right */}
              <Box textAlign="right">
                <Heading
                  fontSize="26px"
                  fontWeight="bold"
                  color="#1D252B"
                  textTransform="uppercase"
                  mb={2}
                >
                  WORK DOCKET
                </Heading>

                <Text fontSize="13px" color="#666">
                  Job No.{" "}
                  <Text as="span" fontWeight="bold" color="#1D252B">
                    {job?.externalId}
                  </Text>
                </Text>
              </Box>
            </Flex>
            <Grid
              border="none"
              bg="white"
              p={2}
              templateColumns="minmax(0, 1fr) auto"
              gap={4}
              minH="220px"
              h="auto"
              alignItems="start"
            >
              <GridItem pl={2} minW={0}>
                {" "}
                <Text fontSize={"3xl"} fontWeight={"bold"} mb={5}>
                  {job?.client?.name}
                </Text>
                <Flex>
                  {/* First column */}
                  <Box flex={1.5}>
                    <Text fontSize="lg" fontWeight="bold">
                      Client Address
                    </Text>
                    <HStack position={"relative"} pt={2}>
                      <Box position={"absolute"} top={5}>
                        <ClorfulLocationIcon />
                      </Box>
                      <VStack align={"start"} spacing={0} maxW={220} pl={6}>
                        <Text color="#484646">
                          {job?.client?.addressLine1 ?? "N/A"}
                        </Text>
                        <Text color="#484646">
                          {job?.client?.addressLine2 ?? "N/A"}
                        </Text>
                      </VStack>
                    </HStack>
                  </Box>
                  {/* Second column */}
                  <Box flex={1}>
                    <Text fontSize="lg" fontWeight="bold">
                      Client Contact
                    </Text>
                    <HStack pt={2} position={"relative"}>
                      <Box top={5} position={"absolute"}>
                        <ColorfulEmailIcon />
                      </Box>
                      <Text color="#484646" pl={6} maxW={150}>
                        {job?.client?.primaryContactEmail ?? "N/A"}
                      </Text>
                    </HStack>

                    <HStack pt={2} position={"relative"}>
                      <Box top={5} position={"absolute"}>
                        <ColorfulPhoneIcon />
                      </Box>
                      <Text color="#484646" pl={6} maxW={150}>
                        {job?.client?.primaryContactPhone ?? "N/A"}
                      </Text>
                    </HStack>
                  </Box>
                </Flex>
              </GridItem>

              <GridItem
                bg="white"
                p={5}
                w="max-content"
                minW="300px"
                maxW="400px"
                minH="180px"
                h="auto"
                mt={4}
                mb={4}
                mr={4}
                border="1px solid lightgray"
                borderRadius="6px"
              >
                <Text fontWeight="bold" fontSize="lg" mb={3}>
                  Job Details
                </Text>

                <HStack justify="space-between" align="start" spacing={4}>
                  <Text fontWeight="bold" flexShrink={0}>
                    Job ID
                  </Text>

                  <Text
                    color="#484646"
                    fontWeight="500"
                    textAlign="right"
                    minW={0}
                    overflowWrap="anywhere"
                  >
                    {job?.externalId}
                  </Text>
                </HStack>

                <Divider my={3} />

                <HStack justify="space-between" align="start" spacing={4}>
                  <Text fontWeight="bold" flexShrink={0}>
                    Job Type
                  </Text>

                  <Text
                    color="#484646"
                    fontWeight="500"
                    textAlign="right"
                    minW={0}
                    whiteSpace="normal"
                    overflowWrap="anywhere"
                  >
                    {job?.jobType?.name ?? "N/A"}
                  </Text>
                </HStack>

                <Divider my={3} />

                <HStack justify="space-between" align="start" spacing={4}>
                  <Text fontWeight="bold" flexShrink={0}>
                    Job Subtype
                  </Text>

                  <Text
                    color="#484646"
                    fontWeight="500"
                    textAlign="right"
                    minW={0}
                    whiteSpace="normal"
                    overflowWrap="anywhere"
                  >
                    {job?.jobSubType?.name ?? "N/A"}
                  </Text>
                </HStack>
                <Divider my={3} />
                <HStack justify="space-between" align="start" spacing={4}>
                  <Text fontWeight="bold" flexShrink={0}>
                    Customer PO
                  </Text>

                  <Text
                    color="#484646"
                    fontWeight="500"
                    textAlign="right"
                    minW={0}
                    whiteSpace="normal"
                    overflowWrap="anywhere"
                  >
                    {job?.customerPO ?? "N/A"}
                  </Text>
                </HStack>
              </GridItem>
            </Grid>
          </Box>
          <Box>
            <Text
              pl={6}
              fontWeight={"bold"}
              background={"#E8F9FB"}
              h={35}
              borderTop={"1px solid #00ABB6"}
              borderBottom={"1px solid #00ABB6"}
            >
              ISSUES
            </Text>
            <Table
              variant="simple"
              border={"1px solid #E8F9FB"}
              mt={-2}
              // I want border top and button to be teal
            >
              <Thead>
                <Tr>
                  <Th
                    textTransform={"capitalize"}
                    fontWeight={"bold"}
                    fontSize={"md"}
                    color={"black"}
                    width={"50%"}
                  >
                    Description
                  </Th>
                  <Th
                    textTransform={"capitalize"}
                    fontWeight={"bold"}
                    fontSize={"md"}
                    color={"black"}
                    width={"50%"}
                  >
                    Resolution
                  </Th>
                </Tr>
              </Thead>

              <Tbody color={"#484646"}>
                {job?.jobIssues
                  ?.filter((a) => a.isActive)
                  .map((issue) => (
                    <Tr key={issue.id}>
                      <Td
                        pt={0}
                        lineHeight={1.5}
                        style={{
                          maxWidth: 500,
                        }}
                      >
                        {issue?.description ?? "N/A"}
                      </Td>

                      <Td
                        pt={0}
                        lineHeight={1.5}
                        style={{
                          maxWidth: 500,
                        }}
                      >
                        {issue?.resolution ?? "N/A"}
                      </Td>
                    </Tr>
                  ))}
              </Tbody>
            </Table>

            <Text
              background={"#E8F9FB"}
              h={35}
              pl={6}
              fontWeight={"bold"}
              borderTop={"1px solid #00ABB6"}
              borderBottom={"1px solid #00ABB6"}
            >
              SESSIONS
            </Text>

            <Table variant="simple" border={"1px solid #E8F9FB"} mt={-2}>
              <Thead>
                <Tr borderBottom={"2px solid black"}>
                  <Th
                    textTransform={"capitalize"}
                    fontWeight={"bold"}
                    fontSize={"md"}
                    color={"black"}
                  >
                    #
                  </Th>

                  <Th
                    textTransform={"capitalize"}
                    fontWeight={"bold"}
                    fontSize={"md"}
                    color={"black"}
                  >
                    Travel Start
                  </Th>

                  <Th
                    textTransform={"capitalize"}
                    fontWeight={"bold"}
                    fontSize={"md"}
                    color={"black"}
                  >
                    Work Start
                  </Th>
                  <Th
                    textTransform={"capitalize"}
                    fontWeight={"bold"}
                    fontSize={"md"}
                    color={"black"}
                  >
                    Work End
                  </Th>
                </Tr>
              </Thead>
              <Tbody color={"#484646"}>
                {job?.jobSessions
                  ?.filter((session) => session.includeInWorkDocket)
                  .map((session) => (
                    <Tr key={session.id}>
                      <Td pt={0}>
                        {job?.jobSessions
                          ?.filter((session) => session.includeInWorkDocket)
                          .indexOf(session) + 1}
                      </Td>
                      <Td pt={0}>
                        {session?.travelStart
                          ? formatDateToIrishDate(
                              session?.travelStart.toString(),
                            )
                          : "-"}
                      </Td>

                      <Td pt={0}>
                        {session?.workStart
                          ? formatDateToIrishDate(session?.workStart.toString())
                          : "-"}
                      </Td>
                      <Td pt={0}>
                        {session?.workEnd
                          ? formatDateToIrishDate(session?.workEnd.toString())
                          : "-"}
                      </Td>
                    </Tr>
                  ))}
              </Tbody>
            </Table>
            {/* Session Time Totals */}
            <Flex
              justifyContent="flex-end"
              alignItems="center"
              gap={4}
              px={6}
              py={4}
              background="white"
            >
              {/* Total Travel Time */}
              <HStack
                spacing={4}
                border="1px solid #D9E2E5"
                borderRadius="6px"
                px={4}
                py={3}
                background="white"
              >
                <Text fontSize="12px" fontWeight="bold" color="#484646">
                  TOTAL TRAVEL TIME
                </Text>

                <Text fontSize="16px" fontWeight="bold" color="black">
                  {formatDuration(totalTravelMinutes)}
                </Text>
              </HStack>

              {/* Total Work Time */}
              <HStack
                spacing={4}
                border="1px solid #00ABB6"
                borderRadius="6px"
                px={4}
                py={3}
                background="#E8F9FB"
              >
                <Text fontSize="12px" fontWeight="bold" color="#484646">
                  TOTAL WORK TIME
                </Text>

                <Text fontSize="16px" fontWeight="bold" color="black">
                  {formatDuration(totalWorkMinutes)}
                </Text>
              </HStack>
            </Flex>
            {job?.jobParts?.length > 0 && (
              <>
                <Text
                  pl={6}
                  fontWeight={"bold"}
                  background={"#E8F9FB"}
                  h={35}
                  borderTop={"1px solid #00ABB6"}
                  borderBottom={"1px solid #00ABB6"}
                >
                  LINE ITEMS
                </Text>
                <Table variant="simple" border={"1px solid #E8F9FB"} mt={-2}>
                  <Thead>
                    <Tr borderBottom={"2px solid black"}>
                      <Th
                        textTransform={"capitalize"}
                        fontWeight={"bold"}
                        fontSize={"md"}
                        color={"black"}
                      >
                        Description
                      </Th>
                      <Th
                        textTransform={"capitalize"}
                        fontWeight={"bold"}
                        fontSize={"md"}
                        color={"black"}
                      >
                        Quantity
                      </Th>
                      <Th
                        textTransform={"capitalize"}
                        fontWeight={"bold"}
                        fontSize={"md"}
                        color={"black"}
                      >
                        Unit Cost
                      </Th>
                      <Th
                        textTransform={"capitalize"}
                        fontWeight={"bold"}
                        fontSize={"md"}
                        color={"black"}
                        pb={5}
                      >
                        Total Cost
                      </Th>
                    </Tr>
                  </Thead>

                  <Tbody color={"#484646"}>
                    {job?.jobParts?.map((part) => (
                      <>
                        <Tr>
                          <Td>{part?.product.description ?? "N/A"}</Td>
                          <Td>{part?.quantity ?? "N/A"}</Td>
                          <Td>{part?.product.jobPrice ?? "N/A"}</Td>
                          <Td>{part?.quantity * part?.product?.jobPrice}</Td>
                        </Tr>
                      </>
                    ))}
                  </Tbody>
                </Table>
              </>
            )}
          </Box>
        </Box>
        {/* <Box w={"100%"}>
          <Flex h={"200px"} pl={6} bgColor={"#E8F9FB"} pt={10}>
            <Box w={"30%"}>
              <Text fontSize="lg" fontWeight="bold">
                Engineer Signature
              </Text>
              <Image
                // src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Arthur_Miller_signature.svg"
                src={engineerSignature}
                height="100px"
                objectFit="contain"
              />
              <Text fontWeight={"bold"}>Name: Ahmed Engineer</Text>
            </Box>
            <Box w={"30%"}>
              <Text fontSize="lg" fontWeight="bold">
                Client Signature
              </Text>
              <Image
                // src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Arthur_Miller_signature.svg"
                src={clientSignature}
                height="100px"
                objectFit="contain"
              />
              <Text fontWeight={"bold"}>Name: Ahmed Client</Text>
            </Box>
          </Flex>
          <Box bgColor={"#03BAC6"} w={"100%"} height={"50px"}>
            <Center>
              <HStack spacing={0}>
                <Text color={"#FCFCFC"} fontWeight={400} pr={2}>
                  Powered by
                </Text>
                <Box pt={4}>
                  <Image as={whiteLogo} />
                </Box>
                <Text color={"white"}>{brandCompactName}</Text>
              </HStack>
            </Center>
          </Box>
        </Box> */}
      </div>
      <Button
        variant={"outline"}
        leftIcon={
          <FaFilePdf
            // icon size to be bigger
            size={20}
          />
        }
        onClick={OpenPDF}
      >
        PDF
      </Button>

      <Button
        isLoading={isLoading}
        loadingText="Sending..."
        variant={"outline"}
        onClick={sendPDFToBackend}
      >
        Send To Client
      </Button>
    </>
  );
};

export default WorkDocketPDF;
