import { Box, Button, useToast } from "@chakra-ui/react";
import { useRef, useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import moment from "moment";

import whiteLogo from "../../../../../../assets/icons/shared/whitelogo.png";
import { FaFilePdf } from "react-icons/fa";

import { SendServiceReportToClient } from "../../../../../../services/pdfService";
import { IJob } from "../../../../../../interfaces/IJob";

import ServiceReportCover from "./ServiceReportCover";
import ServiceReportTablsOfContent from "./ServiceReportTablsOfContent";
import ServiceReportDocket from "./ServiceReportDocket";
import ServiceReportMS from "./ServiceReportMS";
import ServiceReportPhotos from "./ServiceReportPhotos";
import ServiceReportTermsAndConditions from "./ServiceReportTermsAndConditions";
import { brandCompactName } from "../../../../../../statics/brand";

interface Props {
  job: IJob;
  logo: any;
}

interface AddSectionOptions {
  /**
   * Cover and Table Of Contents should always stay
   * on one PDF page.
   */
  fitToSinglePage?: boolean;

  /**
   * Used for the first Work Docket page.
   * Reserves space at the bottom for signatures.
   */
  signatureOnFirstPage?: boolean;
}

/**
 * A4 size.
 */
const PDF_WIDTH_MM = 210;
const PDF_HEIGHT_MM = 297;

/**
 * Reserved PDF areas.
 */
const TOP_BAR_HEIGHT_MM = 5;
const FOOTER_HEIGHT_MM = 14;
const SIGNATURE_HEIGHT_MM = 40;

/**
 * Pages must be filled at least this much (30%) before we accept
 * a break point. Prevents nearly-empty pages.
 */
const MIN_PAGE_FILL_RATIO = 0.3;

const ServiceReportPDF = ({ job, logo }: Props) => {
  const toast = useToast();

  const [isLoading, setIsLoading] = useState(false);
  const [isSendingLoading, setIsSendingLoading] = useState(false);

  const pdfRef = useRef<HTMLDivElement | null>(null);

  /**
   * ------------------------------------------------------------
   * WAIT FOR IMAGES
   * ------------------------------------------------------------
   */
  const waitForImages = async (element: HTMLElement) => {
    const images = Array.from(element.querySelectorAll("img"));

    await Promise.all(
      images.map(
        (image) =>
          new Promise<void>((resolve) => {
            if (image.complete) {
              resolve();
              return;
            }

            const finish = () => {
              resolve();
            };

            image.addEventListener("load", finish, { once: true });
            image.addEventListener("error", finish, { once: true });
          }),
      ),
    );

    /**
     * Also wait for web fonts.
     */
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
  };

  /**
   * ------------------------------------------------------------
   * TOP BAR
   * ------------------------------------------------------------
   */
  const addTopBar = (pdf: jsPDF) => {
    pdf.setFillColor("#00ABB6");

    pdf.rect(0, 0, PDF_WIDTH_MM, TOP_BAR_HEIGHT_MM, "F");
  };

  /**
   * ------------------------------------------------------------
   * FOOTER
   * ------------------------------------------------------------
   */
  const addFooter = (pdf: jsPDF) => {
    const pageHeight = pdf.internal.pageSize.height;

    const footerY = pageHeight - FOOTER_HEIGHT_MM;

    pdf.setFillColor("#03BAC6");

    pdf.rect(0, footerY, PDF_WIDTH_MM, FOOTER_HEIGHT_MM, "F");

    pdf.setTextColor("#000000");
    pdf.setFontSize(10);

    pdf.text("Powered by", PDF_WIDTH_MM / 2 - 20, pageHeight - 7, {
      align: "center",
    });

    pdf.addImage(
      whiteLogo,
      "PNG",
      PDF_WIDTH_MM / 2 - 10,
      pageHeight - 10.5,
      8,
      4,
      undefined,
      "FAST",
    );

    pdf.setTextColor("#FCFCFC");

    pdf.text(brandCompactName, PDF_WIDTH_MM / 2 + 11, pageHeight - 7, {
      align: "center",
    });
  };

  /**
   * ------------------------------------------------------------
   * SIGNATURE BOX
   * ------------------------------------------------------------
   * Rendered ABOVE the footer. The paginator reserves this area.
   */
  const addSignatureBox = (pdf: jsPDF) => {
    const pageHeight = pdf.internal.pageSize.height;

    const signatureY = pageHeight - FOOTER_HEIGHT_MM - SIGNATURE_HEIGHT_MM;

    pdf.setFillColor("#ffffff");

    pdf.rect(0, signatureY, PDF_WIDTH_MM, SIGNATURE_HEIGHT_MM, "F");

    /**
     * Engineer Signature
     */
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

    /**
     * Client Signature
     */
    pdf.setFontSize(10);

    pdf.text("Client Signature", 110, signatureY + 5);

    const clientSignature = job?.clientSignature;

    if (clientSignature) {
      pdf.addImage(
        clientSignature,
        "JPEG",
        110, // Align with heading, divider and name
        signatureY + 8,
        60,
        18, // Prevent overlapping divider
        undefined,
        "FAST",
      );
    }

    pdf.setFontSize(10);
    // Divider above Client Name
    pdf.setDrawColor("#999999");
    pdf.setLineWidth(0.3);
    pdf.line(110, signatureY + 27, 200, signatureY + 27);
    pdf.text(
      `Client Name: ${job?.clientNameOnSignature ?? "-"}`,
      110,
      signatureY + 33,
    );
  };

  /**
   * ------------------------------------------------------------
   * CREATE A CROPPED CANVAS
   * ------------------------------------------------------------
   */
  const cropCanvas = (
    sourceCanvas: HTMLCanvasElement,
    sourceY: number,
    sourceHeight: number,
  ) => {
    const croppedCanvas = document.createElement("canvas");

    croppedCanvas.width = sourceCanvas.width;
    croppedCanvas.height = sourceHeight;

    const context = croppedCanvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to create PDF canvas context.");
    }

    /**
     * White background so JPEG doesn't turn transparency black.
     */
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, croppedCanvas.width, croppedCanvas.height);

    context.drawImage(
      sourceCanvas,

      // Source
      0,
      sourceY,
      sourceCanvas.width,
      sourceHeight,

      // Destination
      0,
      0,
      sourceCanvas.width,
      sourceHeight,
    );

    return croppedCanvas;
  };

  /**
   * ------------------------------------------------------------
   * CAPTURE DOM ELEMENT
   * ------------------------------------------------------------
   */
  const captureElement = async (element: HTMLElement) => {
    await waitForImages(element);

    return await html2canvas(element, {
      scale: 1.5,
      allowTaint: true,
      useCORS: true,
      backgroundColor: "#FFFFFF",
      logging: false,
    });
  };

  /**
   * ------------------------------------------------------------
   * AUTOMATIC ROW DETECTION
   * ------------------------------------------------------------
   *
   * No markup needed. We measure every small element inside the
   * section (rows, text, checkboxes...) in canvas pixels.
   *
   * When a page is cut, any small element that the cut line passes
   * through is "straddling". We move the cut up to the top of the
   * outermost straddling element, i.e. the whole row moves to the
   * next page.
   */
  interface Box {
    top: number;
    bottom: number;
    /**
     * Must never be split, whatever its size
     * (photos, or anything marked data-pdf-block / data-pdf-row).
     */
    block: boolean;
  }

  const measureBoxes = (
    element: HTMLElement,
    canvas: HTMLCanvasElement,
  ): Box[] => {
    const scale = canvas.width / element.offsetWidth;
    const elementTop = element.getBoundingClientRect().top;

    const boxes: Box[] = [];

    element.querySelectorAll<HTMLElement>("*").forEach((el) => {
      const rect = el.getBoundingClientRect();

      // ignore invisible / zero-height elements
      if (rect.height < 2) return;

      boxes.push({
        top: (rect.top - elementTop) * scale,
        bottom: (rect.bottom - elementTop) * scale,
        block:
          el.tagName === "IMG" ||
          el.hasAttribute("data-pdf-block") ||
          el.hasAttribute("data-pdf-row"),
      });
    });

    return boxes;
  };

  /**
   * Decides where the current page ends.
   */
  const findSliceEnd = (
    sourceY: number,
    maxHeight: number,
    totalHeight: number,
    boxes: Box[],
  ): number => {
    // Everything that's left fits on this page.
    if (totalHeight - sourceY <= maxHeight) {
      return totalHeight;
    }

    /**
     * Only elements smaller than this are treated as "rows"
     * that must not be split. Bigger wrappers (whole sections,
     * page containers) are ignored, otherwise we'd move huge
     * blocks and leave big empty gaps.
     */
    const maxRowHeight = maxHeight * 0.15;

    const minimum = sourceY + maxHeight * MIN_PAGE_FILL_RATIO;

    let cut = sourceY + maxHeight;
    let movedForBlock = false;

    // Moving the cut can reveal another straddling element, so repeat.
    for (let i = 0; i < 20; i++) {
      let newCut = cut;
      let blockCausedMove = false;

      for (const box of boxes) {
        const height = box.bottom - box.top;

        /**
         * Photos / marked blocks are never split, as long as they
         * fit on one page. Other elements only count if small.
         */
        const unbreakable = box.block
          ? height <= maxHeight
          : height <= maxRowHeight;

        if (!unbreakable) continue;

        // The cut line passes through this element.
        if (box.top < cut - 1 && box.bottom > cut + 1) {
          if (box.top < newCut) {
            newCut = box.top;
            blockCausedMove = box.block;
          }
        }
      }

      if (newCut === cut) break;

      cut = newCut;
      if (blockCausedMove) movedForBlock = true;
    }

    /**
     * Safety: avoid nearly-empty pages caused by small rows.
     * Not applied when a photo/block pushed the cut: moving a whole
     * photo to the next page is correct even if this page is short.
     */
    if (cut <= sourceY || (!movedForBlock && cut <= minimum)) {
      return sourceY + maxHeight;
    }

    return Math.floor(cut);
  };

  /**
   * ------------------------------------------------------------
   * ADD A SECTION TO PDF
   * ------------------------------------------------------------
   *
   * ┌────────────────────────────────────┐
   * │ 5mm TOP BAR                        │
   * ├────────────────────────────────────┤
   * │            CONTENT                 │
   * ├────────────────────────────────────┤
   * │ (40mm SIGNATURES - first docket)   │
   * ├────────────────────────────────────┤
   * │ 14mm FOOTER                        │
   * └────────────────────────────────────┘
   */
  const addSectionToPDF = async (
    pdf: jsPDF,
    element: HTMLElement,
    currentPageCount: number,
    options: AddSectionOptions = {},
  ): Promise<number> => {
    const canvas = await captureElement(element);

    /**
     * Source pixels per 1mm at full A4 width.
     */
    const pixelsPerMM = canvas.width / PDF_WIDTH_MM;

    /**
     * --------------------------------------------------------
     * SINGLE PAGE MODE (Cover, Table of Contents)
     * --------------------------------------------------------
     */
    if (options.fitToSinglePage) {
      if (currentPageCount > 0) {
        pdf.addPage([PDF_WIDTH_MM, PDF_HEIGHT_MM], "p");
      }

      currentPageCount++;

      const availableHeightMM =
        PDF_HEIGHT_MM - TOP_BAR_HEIGHT_MM - FOOTER_HEIGHT_MM;

      const naturalHeightMM = canvas.height / pixelsPerMM;

      const scaleFactor = Math.min(1, availableHeightMM / naturalHeightMM);

      const renderWidth = PDF_WIDTH_MM * scaleFactor;
      const renderHeight = naturalHeightMM * scaleFactor;

      const x = (PDF_WIDTH_MM - renderWidth) / 2;

      const imageData = canvas.toDataURL("image/jpeg", 0.95);

      pdf.addImage(
        imageData,
        "JPEG",
        x,
        TOP_BAR_HEIGHT_MM,
        renderWidth,
        renderHeight,
        undefined,
        "FAST",
      );

      addTopBar(pdf);
      addFooter(pdf);

      return currentPageCount;
    }

    /**
     * --------------------------------------------------------
     * MULTI PAGE MODE
     * --------------------------------------------------------
     */
    let sourceY = 0;
    let sectionPageIndex = 0;

    /**
     * Measured once per section; used to avoid cutting rows in half.
     */
    const boxes = measureBoxes(element, canvas);

    while (sourceY < canvas.height) {
      const signatureOnThisPage =
        options.signatureOnFirstPage === true && sectionPageIndex === 0;

      const reservedBottomMM =
        FOOTER_HEIGHT_MM + (signatureOnThisPage ? SIGNATURE_HEIGHT_MM : 0);

      const availableHeightMM =
        PDF_HEIGHT_MM - TOP_BAR_HEIGHT_MM - reservedBottomMM;

      const maximumSourceHeight = Math.floor(availableHeightMM * pixelsPerMM);

      /**
       * End this page at the last row boundary that fits,
       * instead of cutting through the middle of a row.
       */
      const sliceEnd = findSliceEnd(
        sourceY,
        maximumSourceHeight,
        canvas.height,
        boxes,
      );

      const sliceHeight = sliceEnd - sourceY;

      if (sliceHeight <= 0) {
        break;
      }

      const pageCanvas = cropCanvas(canvas, sourceY, sliceHeight);

      if (currentPageCount > 0) {
        pdf.addPage([PDF_WIDTH_MM, PDF_HEIGHT_MM], "p");
      }

      currentPageCount++;

      const pageImage = pageCanvas.toDataURL("image/jpeg", 0.95);

      const renderedHeightMM = sliceHeight / pixelsPerMM;

      pdf.addImage(
        pageImage,
        "JPEG",
        0,
        TOP_BAR_HEIGHT_MM,
        PDF_WIDTH_MM,
        renderedHeightMM,
        undefined,
        "FAST",
      );

      addTopBar(pdf);

      if (signatureOnThisPage) {
        addSignatureBox(pdf);
      }

      addFooter(pdf);

      /**
       * Continue exactly where this page ended.
       */
      sourceY += sliceHeight;
      sectionPageIndex++;
    }

    return currentPageCount;
  };

  /**
   * ------------------------------------------------------------
   * GENERATE COMPLETE PDF
   * ------------------------------------------------------------
   * Used by BOTH the PDF button and Send To Client.
   */
  const generatePDF = async (): Promise<jsPDF> => {
    const container = pdfRef.current;

    if (!container) {
      throw new Error("PDF content could not be found.");
    }

    await waitForImages(container);

    const cover = container.querySelector<HTMLElement>("#pdf-cover");

    const tableOfContents = container.querySelector<HTMLElement>(
      "#pdf-table-of-contents",
    );

    const docket = container.querySelector<HTMLElement>("#pdf-docket");

    const maintenanceSheets = container.querySelector<HTMLElement>(
      "#pdf-maintenance-sheets",
    );

    const photos = container.querySelector<HTMLElement>("#pdf-photos");

    const terms = container.querySelector<HTMLElement>("#pdf-terms");

    if (
      !cover ||
      !tableOfContents ||
      !docket ||
      !maintenanceSheets ||
      !photos ||
      !terms
    ) {
      throw new Error("One or more PDF sections could not be found.");
    }

    const pdf = new jsPDF("p", "mm", [PDF_WIDTH_MM, PDF_HEIGHT_MM]);

    let pageCount = 0;

    // PAGE 1: Cover
    pageCount = await addSectionToPDF(pdf, cover, pageCount, {
      fitToSinglePage: true,
    });

    // PAGE 2: Table of contents
    pageCount = await addSectionToPDF(pdf, tableOfContents, pageCount, {
      fitToSinglePage: true,
    });

    // PAGE 3+: Work docket (first page reserves space for signatures)
    pageCount = await addSectionToPDF(pdf, docket, pageCount, {
      signatureOnFirstPage: true,
    });

    // Maintenance sheets
    pageCount = await addSectionToPDF(pdf, maintenanceSheets, pageCount);

    // Photos
    pageCount = await addSectionToPDF(pdf, photos, pageCount);

    // Terms
    pageCount = await addSectionToPDF(pdf, terms, pageCount);

    return pdf;
  };

  /**
   * ------------------------------------------------------------
   * OPEN PDF
   * ------------------------------------------------------------
   */
  const openPDFInNewWindow = (pdf: jsPDF) => {
    const pdfBlob = pdf.output("blob");

    const pdfUrl = URL.createObjectURL(pdfBlob);

    window.open(pdfUrl, "_blank");
  };

  /**
   * ------------------------------------------------------------
   * DOWNLOAD / VIEW PDF
   * ------------------------------------------------------------
   */
  const OpenPDF = async () => {
    try {
      setIsLoading(true);

      const pdf = await generatePDF();

      const todayDate = moment().format("YYYY-MM-DD");

      const pdfFileName = `ServiceReport_JobId:${job?.externalId}_${todayDate}.pdf`;

      pdf.save(pdfFileName);

      openPDFInNewWindow(pdf);
    } catch (error: any) {
      console.error("PDF generation failed:", error);

      toast({
        title: "PDF Error",
        description: error?.message || "Unable to generate PDF.",
        status: "error",
        duration: 5000,
        position: "top",
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * ------------------------------------------------------------
   * SEND PDF
   * ------------------------------------------------------------
   */
  const sendPDFToBackend = async () => {
    try {
      setIsSendingLoading(true);

      const pdf = await generatePDF();

      const todayDate = moment().format("YYYY-MM-DD");

      const pdfFileName = `ServiceReport_JobId:${job?.externalId}_${todayDate}.pdf`;

      const pdfFile = new File([pdf.output("blob")], pdfFileName, {
        type: "application/pdf",
      });

      const formData = new FormData();

      if (job?.client?.id) {
        formData.append("clientId", job.client.id.toString());
      }

      formData.append("PDF", pdfFile);

      await SendServiceReportToClient(formData);

      toast({
        title: "Success",
        description: "PDF sent to client successfully",
        status: "success",
        duration: 5000,
        position: "top",
        isClosable: true,
      });
    } catch (error: any) {
      console.error("Sending PDF failed:", error);

      toast({
        title: "Error",
        description:
          error?.response?.data?.Message ||
          error?.message ||
          "Unable to send PDF.",
        status: "error",
        duration: 5000,
        position: "top",
        isClosable: true,
      });
    } finally {
      setIsSendingLoading(false);
    }
  };

  return (
    <>
      {/* ======================================================
          HIDDEN PDF CONTENT

          Each section is captured individually and paginated
          at row boundaries detected automatically.
      ====================================================== */}
      <div
        ref={pdfRef}
        style={{
          position: "absolute",
          width: "794px",

          left: "-9999px",
          top: "0",

          color: "black",
          backgroundColor: "white",

          pointerEvents: "none",
        }}
      >
        {/* COVER */}
        <Box
          id="pdf-cover"
          position="relative"
          width="794px"
          backgroundColor="white"
        >
          <ServiceReportCover logo={logo} />
        </Box>

        {/* TABLE OF CONTENTS */}
        <Box
          id="pdf-table-of-contents"
          position="relative"
          width="794px"
          backgroundColor="white"
        >
          <ServiceReportTablsOfContent />
        </Box>

        {/* WORK DOCKET */}
        <Box
          id="pdf-docket"
          position="relative"
          width="794px"
          backgroundColor="white"
          border="1px solid #F0F0F0"
        >
          <ServiceReportDocket job={job} logo={logo} />
        </Box>

        {/* MAINTENANCE SHEETS */}
        <Box
          id="pdf-maintenance-sheets"
          position="relative"
          width="794px"
          backgroundColor="white"
          border="1px solid #F0F0F0"
        >
          <ServiceReportMS jobMS={job?.jobMSs ?? []} job={job} logo={logo} />
        </Box>

        {/* PHOTOS */}
        <Box
          id="pdf-photos"
          position="relative"
          width="794px"
          backgroundColor="white"
          border="1px solid #F0F0F0"
        >
          <ServiceReportPhotos photos={job?.jobAttachments ?? []} logo={logo} />
        </Box>

        {/* TERMS & CONDITIONS */}
        <Box
          id="pdf-terms"
          position="relative"
          width="794px"
          backgroundColor="white"
          border="1px solid #F0F0F0"
        >
          <ServiceReportTermsAndConditions
            logo={logo}
            terms={job?.companyTermsAndConditions || ""}
          />
        </Box>
      </div>

      {/* BUTTONS */}
      <Button
        isLoading={isLoading}
        loadingText="Processing PDF..."
        variant="outline"
        leftIcon={<FaFilePdf size={20} />}
        onClick={OpenPDF}
      >
        PDF
      </Button>

      <Button
        variant="outline"
        isLoading={isSendingLoading}
        loadingText="Sending..."
        onClick={sendPDFToBackend}
      >
        Send To Client
      </Button>
    </>
  );
};

export default ServiceReportPDF;
