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
  CloseButton,
  Divider,
  Drawer,
  Heading,
  HStack,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Text,
  useDisclosure,
} from "@chakra-ui/react";

import { RepeatIcon } from "@chakra-ui/icons";
import { useRef, useState } from "react";

import { IClientContract } from "../../../../../interfaces/IClientContract";
import { IPMLine } from "../../../../../interfaces/IPMLine";
import { IPMVisit } from "../../../../../interfaces/IPMVisit";
import { IPMGenerationRun } from "../../../../../interfaces/IPMGenerationRun";

import usePMVisit from "../../../../../hooks/Settings/PMVisit/usePMVisit";
import usePMVisitMutation from "../../../../../hooks/Settings/PMVisit/usePMVisitMutation";

import { usePMGeneratorMutation } from "../../../../../hooks/Settings/PMGenerator/usePMGenerator";

import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";

import PMVisitList, { canGenerateVisit } from "./PMVisitList";

import UpdatePMVisit from "./UpdatePMVisit";

import PMGeneratorResult from "../../../PMGenerator/PMGeneratorResult";

import { formatPMDate, getPMFrequencyLabel } from "../../../PPMShared/ppmUtils";

interface PMVisitMainProps {
  contract: IClientContract;
  pmLine: IPMLine;
  onClose: () => void;
}

const PMVisitMain = ({ contract, pmLine, onClose }: PMVisitMainProps) => {
  const pmLineId = pmLine.id ?? 0;

  const { data: visits, isLoading, isError } = usePMVisit(pmLineId);

  const [selectedVisit, setSelectedVisit] = useState<IPMVisit>();

  const [throughDate, setThroughDate] = useState("");

  const [generationResult, setGenerationResult] = useState<IPMGenerationRun>();

  const updateModal = useDisclosure();
  const generateModal = useDisclosure();
  const resultModal = useDisclosure();

  const cancelRef = useRef<HTMLButtonElement>(null);

  const visitMutation = usePMVisitMutation(updateModal.onClose);

  const generateMutation = usePMGeneratorMutation((result) => {
    setGenerationResult(result);
    generateModal.onClose();
    resultModal.onOpen();
  });

  const isBusy = visitMutation.isLoading || generateMutation.isLoading;

  const handleUpdate = (data: IPMVisit) => {
    if (!selectedVisit?.id) return;

    visitMutation.mutate({
      type: "update",
      id: selectedVisit.id,
      data,
    });
  };

  const handleGenerate = () => {
    if (
      !selectedVisit?.id ||
      !canGenerateVisit(selectedVisit, pmLine, contract)
    ) {
      return;
    }

    generateMutation.mutate(
      {
        type: "individual",
        pmVisitId: selectedVisit.id,
      },
      {
        onError: () => {
          generateModal.onClose();
        },
      },
    );
  };

  return (
    <Box
      mt={8}
      border="1px solid"
      borderColor="gray.200"
      borderRadius={8}
      p={{ base: 3, lg: 6 }}
    >
      <HStack justify="space-between" align="start" mb={3}>
        <Box>
          <Heading size="sm" mb={2}>
            Planned Visits — Line {pmLine.externalId}
          </Heading>

          <Text fontSize="sm" color="gray.600">
            {pmLine.description}
          </Text>

          <Text fontSize="sm" color="gray.500">
            {getPMFrequencyLabel(pmLine.visitsPerYear)}
            {" · "}
            {pmLine.visitsPerYear} visit(s) per year
          </Text>
        </Box>

        <CloseButton onClick={onClose} isDisabled={isBusy} />
      </HStack>

      <Divider my={4} />

      {(!contract.isActive || !pmLine.isActive) && (
        <Alert status="warning" borderRadius="md" mb={4}>
          <AlertIcon />
          This contract or PM Line is inactive. New jobs cannot be generated
          until it is activated.
        </Alert>
      )}

      <HStack justify="end" align="end" mb={5} wrap="wrap">
        <Box>
          <Text fontSize="sm" fontWeight="medium" mb={1}>
            Plan Through (Optional)
          </Text>

          <Input
            aria-label="Plan through date"
            type="date"
            value={throughDate}
            onChange={(event) => setThroughDate(event.target.value)}
            className="FormControl"
            isDisabled={isBusy}
            max={contract.expiryDate || undefined}
          />
        </Box>

        <Button
          leftIcon={<RepeatIcon />}
          variant="outline"
          isLoading={
            visitMutation.isLoading &&
            visitMutation.variables?.type === "recalculate"
          }
          isDisabled={isBusy}
          onClick={() =>
            visitMutation.mutate({
              type: "recalculate",
              pmLineId,
              throughDate: throughDate || undefined,
            })
          }
        >
          Recalculate Visits
        </Button>
      </HStack>

      {isLoading ? (
        <IsLoading />
      ) : isError ? (
        <IsError />
      ) : (
        <PMVisitList
          visits={visits ?? []}
          contract={contract}
          pmLine={pmLine}
          isBusy={isBusy}
          onUpdate={(visit) => {
            setSelectedVisit(visit);
            updateModal.onOpen();
          }}
          onGenerate={(visit) => {
            setSelectedVisit(visit);
            generateModal.onOpen();
          }}
        />
      )}

      {/* Update Visit */}

      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        isOpen={updateModal.isOpen}
        onClose={updateModal.onClose}
        closeOnOverlayClick={!visitMutation.isLoading}
        closeOnEsc={!visitMutation.isLoading}
      >
        {updateModal.isOpen && selectedVisit && (
          <UpdatePMVisit
            key={selectedVisit.id}
            contract={contract}
            defaultValue={selectedVisit}
            onSubmit={handleUpdate}
            isSubmitting={visitMutation.isLoading}
          />
        )}
      </Drawer>

      {/* Individual Generation Confirmation */}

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
          <AlertDialogHeader>Generate PM Job</AlertDialogHeader>

          <AlertDialogBody>
            <Text mb={3}>
              Are you sure you want to generate a job for this planned visit?
            </Text>

            <Text fontSize="sm">
              <strong>Contract:</strong> {contract.contractRef}
            </Text>

            <Text fontSize="sm">
              <strong>PM Line:</strong> {pmLine.description}
            </Text>

            <Text fontSize="sm">
              <strong>Visit Number:</strong> {selectedVisit?.externalId}
            </Text>

            <Text fontSize="sm">
              <strong>Planned Date:</strong>{" "}
              {formatPMDate(selectedVisit?.plannedDate)}
            </Text>

            <Alert status="info" mt={4} borderRadius="md">
              <AlertIcon />A visit can generate a job only once.
            </Alert>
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
              Generate
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Generation Result */}

      <Modal
        isOpen={resultModal.isOpen}
        onClose={resultModal.onClose}
        size="6xl"
        isCentered
        scrollBehavior="inside"
      >
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>PM Job Generation</ModalHeader>

          <ModalCloseButton />

          <ModalBody pb={6}>
            {generationResult && (
              <PMGeneratorResult result={generationResult} />
            )}
          </ModalBody>
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default PMVisitMain;
