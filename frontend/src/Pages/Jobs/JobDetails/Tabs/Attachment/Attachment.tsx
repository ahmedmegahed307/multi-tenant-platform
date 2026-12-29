import { useCallback, useState } from "react";
import {
  Box,
  Button,
  Center,
  Flex,
  Grid,
  GridItem,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  VStack,
  useToast,
} from "@chakra-ui/react";
import { CloseIcon, DownloadIcon, AttachmentIcon } from "@chakra-ui/icons";
import { useDropzone } from "react-dropzone";
import ImageViewer from "react-simple-image-viewer";
import JSZip from "jszip";

import UploadIcon from "../../../../../assets/icons/jobs/UploadIcon";
import NoResultFound from "../../../../GeneralComponents/NoResultFound";
import useAuthStore from "../../../../../store/AuthStore";
import useGetJobAttachments from "../../../../../hooks/Jobs/useGetJobAttachments";
import useCreateJobAttachment from "../../../../../hooks/Jobs/useCreateJobAttachment";
import DeleteAttachment from "./DeleteAttachment";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import { IJobAttachment } from "../../../../../interfaces/IJobAttachment";

interface Props {
  jobId: number;
}

const MAX_IMAGE_SIZE = 20 * 1024 * 1024;
const MAX_PDF_SIZE = 30 * 1024 * 1024;
const MAX_VIDEO_SIZE = 100 * 1024 * 1024;
const MAX_TOTAL_SIZE = 100 * 1024 * 1024;

const isPdfFile = (fileName: string) => /\.pdf$/i.test(fileName);
const isVideoFile = (fileName: string) => /\.(mp4|webm|mov)$/i.test(fileName);
const isImageFile = (fileName: string) =>
  /\.(jpe?g|png|svg|gif|webp|bmp|avif|ico|heic|heif|tiff?)$/i.test(fileName);

const Attachment = ({ jobId }: Props) => {
  const { data, isLoading, isError } = useGetJobAttachments(jobId);
  const { user } = useAuthStore();
  const createJobAttachment = useCreateJobAttachment(jobId);
  const toast = useToast();

  const [attachments, setAttachments] = useState<File[]>([]);
  const [currentImage, setCurrentImage] = useState(0);
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<{
    fileName: string;
    fileURL: string;
  } | null>(null);
  const [videoPlaybackError, setVideoPlaybackError] = useState(false);

  // Delete modal state
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [attachmentToDelete, setAttachmentToDelete] = useState<number | null>(
    null,
  );

  // Only images should be passed to the image viewer.
  const imageAttachments =
    data?.filter((attachment) => isImageFile(attachment.fileName)) || [];

  // File selection
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (!acceptedFiles.length) return;

      const currentSize = attachments.reduce(
        (total, file) => total + file.size,
        0,
      );

      const newSize = acceptedFiles.reduce(
        (total, file) => total + file.size,
        0,
      );

      if (currentSize + newSize > MAX_TOTAL_SIZE) {
        toast({
          title: "Upload limit exceeded",
          description: "The combined file size cannot exceed 100MB.",
          status: "warning",
          duration: 4000,
          isClosable: true,
          position: "top",
        });

        return;
      }

      setAttachments((prev) => [...prev, ...acceptedFiles]);
    },
    [attachments, toast],
  );

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "image/svg+xml": [".svg"],
      "application/pdf": [".pdf"],
      "video/mp4": [".mp4"],
      "video/webm": [".webm"],
      "video/quicktime": [".mov"],
    },

    validator: (file) => {
      if (!/\.(jpe?g|png|svg|pdf|mp4|webm|mov)$/i.test(file.name)) {
        return {
          code: "file-invalid-type",
          message: `${file.name}: Unsupported file extension.`,
        };
      }

      const maxSize = isVideoFile(file.name)
        ? MAX_VIDEO_SIZE
        : isPdfFile(file.name)
          ? MAX_PDF_SIZE
          : MAX_IMAGE_SIZE;

      if (file.size > maxSize) {
        return {
          code: "file-too-large",
          message: `${file.name} exceeds the ${
            maxSize / (1024 * 1024)
          }MB file size limit.`,
        };
      }

      return null;
    },

    onDrop,

    onDropRejected: (rejectedFiles) => {
      const errorMessage = rejectedFiles
        .map(({ file, errors }) =>
          errors
            .map((error) =>
              error.code === "file-invalid-type"
                ? `${file.name}: Unsupported file type.`
                : error.message,
            )
            .join(", "),
        )
        .join("\n");

      toast({
        title: "Invalid file",
        description: <Text whiteSpace="pre-line">{errorMessage}</Text>,
        status: "warning",
        duration: 5000,
        isClosable: true,
        position: "top",
      });
    },

    disabled: createJobAttachment.isLoading,
  });

  // Image viewer
  const openImageViewer = useCallback((index: number) => {
    if (index < 0) return;

    setCurrentImage(index);
    setIsViewerOpen(true);
  }, []);

  const closeImageViewer = () => {
    setCurrentImage(0);
    setIsViewerOpen(false);
  };

  // Open a document or other attachment in a new browser tab.
  const openAttachment = (fileURL: string) => {
    window.open(fileURL, "_blank", "noopener,noreferrer");
  };

  const openVideo = (attachment: IJobAttachment) => {
    if (!attachment.fileURL) {
      toast({
        title: "Video unavailable",
        description: "The video URL is missing.",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });

      return;
    }

    setSelectedVideo({
      fileName: attachment.fileName || "Video",
      fileURL: attachment.fileURL,
    });
  };

  const closeVideo = () => {
    setSelectedVideo(null);
    setVideoPlaybackError(false);
  };

  // Upload attachments
  const handleUpload = async () => {
    if (!attachments.length) {
      toast({
        title: "No files selected",
        description: "Please select files to upload.",
        status: "warning",
        duration: 3000,
        position: "top",
        isClosable: true,
      });

      return;
    }

    const totalSize = attachments.reduce((total, file) => total + file.size, 0);

    if (totalSize > MAX_TOTAL_SIZE) {
      toast({
        title: "Upload limit exceeded",
        description: "The combined file size cannot exceed 100MB.",
        status: "warning",
        duration: 4000,
        position: "top",
        isClosable: true,
      });

      return;
    }

    try {
      await createJobAttachment.mutateAsync({
        jobId,
        userId: user.id,
        files: attachments,
      });

      setAttachments([]);
    } catch (error) {
      toast({
        title: "Upload failed",
        description: "Unable to upload attachments.",
        status: "error",
        position: "top",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  // Remove selected file before upload
  const removeSelectedFile = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Bulk download attachments as ZIP
  const handleBulkDownload = async () => {
    if (!data?.length || isDownloading) return;

    setIsDownloading(true);

    try {
      const zip = new JSZip();
      const usedNames = new Set<string>();

      const results = await Promise.allSettled(
        data.map(async (attachment, index) => {
          const response = await fetch(attachment.fileURL);

          if (!response.ok) {
            throw new Error(`Failed to download ${attachment.fileName}`);
          }

          const blob = await response.blob();

          // Prevent duplicate filenames in the ZIP
          const originalName = attachment.fileName || `attachment-${index + 1}`;

          const dotIndex = originalName.lastIndexOf(".");

          const baseName =
            dotIndex > 0 ? originalName.slice(0, dotIndex) : originalName;

          const extension = dotIndex > 0 ? originalName.slice(dotIndex) : "";

          let fileName = originalName;
          let counter = 1;

          while (usedNames.has(fileName.toLowerCase())) {
            fileName = `${baseName} (${counter++})${extension}`;
          }

          usedNames.add(fileName.toLowerCase());

          return { fileName, blob };
        }),
      );

      let successCount = 0;

      results.forEach((result) => {
        if (result.status === "fulfilled") {
          zip.file(result.value.fileName, result.value.blob, {
            // Videos are already compressed; avoid recompressing them.
            compression: isVideoFile(result.value.fileName)
              ? "STORE"
              : "DEFLATE",
          });
          successCount++;
        }
      });

      if (successCount === 0) {
        throw new Error("No attachments could be downloaded.");
      }

      const zipBlob = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });

      const url = URL.createObjectURL(zipBlob);
      const link = document.createElement("a");

      link.href = url;
      link.download = `Job-${jobId}-Attachments.zip`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      setTimeout(() => URL.revokeObjectURL(url), 1000);

      toast({
        title:
          successCount === data.length
            ? "Download complete"
            : "Partial download",
        description: `${successCount} of ${data.length} attachments downloaded.`,
        status: successCount === data.length ? "success" : "warning",
        duration: 3000,
        position: "top",
        isClosable: true,
      });
    } catch (error) {
      console.error("Bulk download failed:", error);

      toast({
        title: "Download failed",
        description: "Unable to download attachments. Please try again.",
        status: "error",
        duration: 4000,
        position: "top",
        isClosable: true,
      });
    } finally {
      setIsDownloading(false);
    }
  };

  // Delete modal handlers
  const handleOpenDeleteModal = (attachmentId: number) => {
    setAttachmentToDelete(attachmentId);
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setAttachmentToDelete(null);
    setIsDeleteModalOpen(false);
  };

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  return (
    <>
      <VStack spacing={6} align="stretch" mt={5}>
        {/* Upload section */}
        <Box
          w={{ base: "100%", lg: "60%" }}
          p={10}
          border="2px dashed"
          borderColor="#80D5DB"
          borderRadius="md"
          textAlign="center"
          cursor={createJobAttachment.isLoading ? "not-allowed" : "pointer"}
          _hover={{ bg: "gray.50" }}
          {...getRootProps()}
        >
          <input {...getInputProps()} />

          <Center mb={2}>
            <Image as={UploadIcon} alt="upload icon" />
          </Center>

          <Text fontWeight="bold">Select a file or drag and drop here</Text>

          <Text color="#878787" fontSize="sm" mt={1}>
            PNG, JPEG, SVG (Max 20MB per file)
          </Text>

          <Text color="#878787" fontSize="sm">
            PDF (Max 30MB per file)
          </Text>

          <Text color="#878787" fontSize="sm">
            MP4, WebM, MOV (Max 100MB per file)
          </Text>

          <Text color="#878787" fontSize="xs" mt={1}>
            Maximum combined upload size: 100MB
          </Text>

          <Button
            fontWeight="normal"
            mt={5}
            variant="outline"
            color="Primary.700"
            pointerEvents="none"
            isDisabled={createJobAttachment.isLoading}
          >
            Browse File
          </Button>
        </Box>

        {/* Selected files */}
        {attachments.length > 0 && (
          <Box>
            <Flex justify="space-between" align="center" maxW="600px" mb={3}>
              <Text fontWeight="bold">
                Selected Files ({attachments.length})
              </Text>

              <Text fontSize="sm" color="gray.500">
                {formatFileSize(
                  attachments.reduce((total, file) => total + file.size, 0),
                )}{" "}
                / 100 MB
              </Text>
            </Flex>

            <VStack align="stretch" spacing={2}>
              {attachments.map((file, index) => (
                <Flex
                  key={index}
                  align="center"
                  justify="space-between"
                  bg="gray.50"
                  p={3}
                  borderRadius="md"
                  maxW="600px"
                  gap={3}
                >
                  <Flex align="center" gap={3} minW={0}>
                    <AttachmentIcon
                      color={
                        isVideoFile(file.name)
                          ? "purple.500"
                          : isPdfFile(file.name)
                            ? "red.500"
                            : "blue.500"
                      }
                      boxSize={5}
                      flexShrink={0}
                    />

                    <Box minW={0}>
                      <Text fontSize="sm" isTruncated title={file.name}>
                        {file.name}
                      </Text>

                      <Text fontSize="xs" color="gray.500">
                        {formatFileSize(file.size)}
                      </Text>
                    </Box>
                  </Flex>

                  <IconButton
                    aria-label="Remove selected file"
                    icon={<CloseIcon />}
                    size="xs"
                    variant="ghost"
                    colorScheme="red"
                    flexShrink={0}
                    isDisabled={createJobAttachment.isLoading}
                    onClick={() => removeSelectedFile(index)}
                  />
                </Flex>
              ))}
            </VStack>

            <Button
              mt={4}
              colorScheme="blue"
              onClick={handleUpload}
              isLoading={createJobAttachment.isLoading}
              loadingText="Uploading..."
            >
              Upload Files
            </Button>
          </Box>
        )}

        {/* Attachments section */}
        <Box>
          {/* Header with download button */}
          <Flex
            justify="space-between"
            align="center"
            mb={4}
            gap={3}
            wrap="wrap"
          >
            <Text fontSize="lg" fontWeight="bold">
              Attachments ({data?.length || 0})
            </Text>

            {data && data.length > 0 && (
              <Button
                leftIcon={<DownloadIcon />}
                colorScheme="blue"
                variant="outline"
                onClick={handleBulkDownload}
                isLoading={isDownloading}
                loadingText="Downloading..."
              >
                Download All
              </Button>
            )}
          </Flex>

          {!data?.length ? (
            <NoResultFound title="attachment" />
          ) : (
            <Grid
              templateColumns={{
                base: "repeat(2, minmax(0, 1fr))",
                md: "repeat(3, minmax(0, 1fr))",
                lg: "repeat(4, minmax(0, 1fr))",
                xl: "repeat(5, minmax(0, 1fr))",
              }}
              gap={5}
            >
              {data.map((attachment) => {
                const isPdf = isPdfFile(attachment.fileName);
                const isVideo = isVideoFile(attachment.fileName);
                const isImage = isImageFile(attachment.fileName);

                return (
                  <GridItem key={attachment.id} minW={0}>
                    <Box
                      border="1px solid"
                      borderColor="gray.200"
                      borderRadius="lg"
                      overflow="hidden"
                      _hover={{
                        boxShadow: "md",
                      }}
                      transition="all 0.2s"
                    >
                      {/* Attachment preview */}
                      <Box position="relative" w="100%" h="150px">
                        {isVideo ? (
                          /* Video preview - load the actual video only when opened */
                          <Flex
                            as="button"
                            type="button"
                            w="100%"
                            h="100%"
                            bg="purple.50"
                            direction="column"
                            align="center"
                            justify="center"
                            cursor="pointer"
                            gap={2}
                            _hover={{ bg: "purple.100" }}
                            aria-label={`Play ${attachment.fileName}`}
                            onClick={() => openVideo(attachment)}
                          >
                            <Center
                              w={12}
                              h={12}
                              borderRadius="full"
                              bg="purple.500"
                              color="white"
                            >
                              <Text fontSize="xl" aria-hidden="true">
                                ▶
                              </Text>
                            </Center>

                            <Text
                              fontSize="sm"
                              fontWeight="bold"
                              color="purple.600"
                            >
                              Video
                            </Text>

                            <Text fontSize="xs" color="gray.500">
                              Click to play
                            </Text>
                          </Flex>
                        ) : isPdf ? (
                          /* PDF preview */
                          <Flex
                            as="button"
                            type="button"
                            w="100%"
                            h="100%"
                            bg="red.50"
                            direction="column"
                            align="center"
                            justify="center"
                            cursor="pointer"
                            gap={2}
                            transition="background 0.2s"
                            _hover={{ bg: "red.100" }}
                            aria-label={`Open ${attachment.fileName}`}
                            onClick={() => openAttachment(attachment.fileURL)}
                          >
                            <AttachmentIcon boxSize={10} color="red.500" />

                            <Text
                              fontSize="sm"
                              fontWeight="bold"
                              color="red.600"
                            >
                              PDF Document
                            </Text>

                            <Text fontSize="xs" color="gray.500">
                              Click to download
                            </Text>
                          </Flex>
                        ) : isImage ? (
                          /* Image preview */
                          <Image
                            src={attachment.fileURL}
                            alt={attachment.fileName}
                            w="100%"
                            h="100%"
                            objectFit="cover"
                            cursor="pointer"
                            onClick={() =>
                              openImageViewer(
                                imageAttachments.findIndex(
                                  (image) => image.id === attachment.id,
                                ),
                              )
                            }
                          />
                        ) : (
                          /* Fallback for other existing attachments */
                          <Flex
                            as="button"
                            type="button"
                            w="100%"
                            h="100%"
                            bg="gray.50"
                            direction="column"
                            align="center"
                            justify="center"
                            gap={2}
                            cursor="pointer"
                            _hover={{ bg: "gray.100" }}
                            aria-label={`Open ${attachment.fileName}`}
                            onClick={() => openAttachment(attachment.fileURL)}
                          >
                            <AttachmentIcon boxSize={10} color="gray.500" />
                            <Text fontSize="sm" fontWeight="bold">
                              Attachment
                            </Text>
                            <Text fontSize="xs" color="gray.500">
                              Click to open
                            </Text>
                          </Flex>
                        )}

                        {/* Delete button */}
                        <IconButton
                          aria-label="Delete attachment"
                          icon={<CloseIcon />}
                          position="absolute"
                          top="8px"
                          right="8px"
                          zIndex={2}
                          display={isViewerOpen ? "none" : "flex"}
                          size="xs"
                          colorScheme="red"
                          borderRadius="full"
                          boxShadow="md"
                          onClick={() => handleOpenDeleteModal(attachment.id)}
                        />
                      </Box>

                      {/* Attachment details */}
                      <Box p={3}>
                        <Text
                          fontWeight="semibold"
                          fontSize="sm"
                          isTruncated
                          title={attachment.fileName}
                        >
                          {attachment.fileName}
                        </Text>

                        <Text fontSize="xs" color="gray.500" mt={1}>
                          {new Date(attachment.createdAt).toLocaleDateString()}
                        </Text>

                        <Text fontSize="xs" color="gray.500" mt={1} isTruncated>
                          Added by{" "}
                          {attachment.createdByUser?.fullName || "Unknown"}
                        </Text>
                      </Box>
                    </Box>
                  </GridItem>
                );
              })}
            </Grid>
          )}
        </Box>

        {/* Image viewer - images only */}
        {isViewerOpen && imageAttachments.length > 0 && (
          <ImageViewer
            src={imageAttachments.map((attachment) => attachment.fileURL)}
            currentIndex={currentImage}
            onClose={closeImageViewer}
            disableScroll={true}
            backgroundStyle={{
              backgroundColor: "rgba(0,0,0,0.9)",
            }}
            closeOnClickOutside={true}
          />
        )}
      </VStack>

      {/* Video player - mounted only when a video is selected */}
      <Modal
        isOpen={selectedVideo !== null}
        onClose={closeVideo}
        size="4xl"
        isCentered
      >
        <ModalOverlay />
        <ModalContent mx={3}>
          <ModalHeader pr={12} overflowWrap="anywhere">
            {selectedVideo?.fileName}
          </ModalHeader>
          <ModalCloseButton />

          <ModalBody>
            {selectedVideo && (
              <>
                {!videoPlaybackError ? (
                  <Box
                    as="video"
                    key={selectedVideo.fileURL}
                    src={selectedVideo.fileURL}
                    controls
                    playsInline
                    preload="metadata"
                    w="100%"
                    maxH="70vh"
                    bg="black"
                    borderRadius="md"
                    onError={() => setVideoPlaybackError(true)}
                  />
                ) : (
                  <Text color="gray.600" textAlign="center" py={6}>
                    This video could not be played in your browser. You can open
                    the original file using the button below.
                  </Text>
                )}
              </>
            )}
          </ModalBody>

          <ModalFooter gap={3}>
            <Button
              variant="outline"
              colorScheme="blue"
              onClick={() => {
                if (selectedVideo) openAttachment(selectedVideo.fileURL);
              }}
            >
              Download
            </Button>

            <Button onClick={closeVideo}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Delete confirmation modal */}
      <DeleteAttachment
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        attachmentId={attachmentToDelete}
      />
    </>
  );
};

export default Attachment;
