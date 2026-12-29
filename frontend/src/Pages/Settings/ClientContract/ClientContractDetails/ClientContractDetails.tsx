import {
  Badge,
  Button,
  Card,
  Divider,
  Drawer,
  Grid,
  Heading,
  HStack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";

import { ArrowBackIcon, EditIcon } from "@chakra-ui/icons";

import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";

import { IClientContract } from "../../../../interfaces/IClientContract";

import { useClientContractById } from "../../../../hooks/Settings/ClientContract/useClientContract";

import useClientContractMutation from "../../../../hooks/Settings/ClientContract/useClientContractMutation";
import usePageTitleStore from "../../../../store/NavPageTitleStore";

import IsLoading from "../../../GeneralComponents/IsLoading";
import IsError from "../../../GeneralComponents/IsError";

import UpdateClientContract from "../UpdateClientContract";
import PMLineMain from "./PMLine/PMLineMain";

import { formatPMDate } from "../../PPMShared/ppmUtils";

interface DetailItemProps {
  label: string;
  value?: string | number | null;
}

const DetailItem = ({ label, value }: DetailItemProps) => (
  <VStack align="start" spacing={1}>
    <Text fontSize="sm" color="Neutral.500">
      {label}
    </Text>

    <Text fontWeight="medium" whiteSpace="pre-wrap">
      {value ?? "-"}
    </Text>
  </VStack>
);

const ClientContractDetails = () => {
  const { id } = useParams();

  const contractId = Number(id);

  const pageTitleStore = usePageTitleStore();

  const {
    data: contract,
    isLoading,
    isError,
  } = useClientContractById(contractId);

  const updateModal = useDisclosure();

  const updateMutation = useClientContractMutation(updateModal.onClose);

  useEffect(() => {
    pageTitleStore.setPageTitle("Client Contract Details");
  }, []);

  const handleUpdate = (data: IClientContract) => {
    updateMutation.mutate({
      type: "update",
      id: contractId,
      data,
    });
  };

  if (!Number.isInteger(contractId) || contractId <= 0) {
    return <IsError />;
  }

  if (isLoading) {
    return <IsLoading />;
  }

  if (isError || !contract) {
    return <IsError />;
  }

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
      boxShadow="none"
      borderRadius={8}
    >
      <HStack
        color="gray.500"
        fontSize="sm"
        mb={6}
        as={Link}
        to="/globalSettings/clientContracts"
        alignSelf="flex-start"
      >
        <ArrowBackIcon />

        <Text>Back to Client Contracts</Text>
      </HStack>

      <HStack justify="space-between" align="center" mb={6} wrap="wrap">
        <HStack spacing={3}>
          <Heading size="md">{contract.contractRef}</Heading>

          <Badge
            colorScheme={contract.isActive ? "green" : "gray"}
            textTransform="none"
            px={2}
            py={1}
          >
            {contract.isActive ? "Active" : "Inactive"}
          </Badge>
        </HStack>

        <Button
          leftIcon={<EditIcon />}
          variant="outline"
          onClick={updateModal.onOpen}
        >
          Update
        </Button>
      </HStack>

      <Grid
        templateColumns={{
          base: "1fr",
          md: "repeat(2, 1fr)",
          xl: "repeat(4, 1fr)",
        }}
        gap={6}
        mb={6}
      >
        <DetailItem label="Client" value={contract.clientName} />

        <DetailItem label="PO Number" value={contract.poNumber} />

        <DetailItem
          label="Start Date"
          value={formatPMDate(contract.startDate)}
        />

        <DetailItem
          label="Expiry Date"
          value={formatPMDate(contract.expiryDate, "No expiry")}
        />
      </Grid>

      <Divider mb={4} />

      <Tabs
        key={contract.id}
        w="full"
        colorScheme="teal"
        isLazy
        lazyBehavior="keepMounted"
      >
        <TabList>
          <Tab>General Details</Tab>

          <Tab>PM Lines</Tab>
        </TabList>

        <TabPanels>
          <TabPanel px={0} py={6}>
            <VStack align="stretch" spacing={6}>
              <DetailItem label="Description" value={contract.description} />

              <DetailItem
                label="Additional Information"
                value={contract.additionalInformation}
              />
            </VStack>
          </TabPanel>

          <TabPanel px={0} py={6}>
            <PMLineMain key={contract.id} contract={contract} />
          </TabPanel>
        </TabPanels>
      </Tabs>

      <Drawer
        size={{
          base: "sm",
          lg: "lg",
        }}
        isOpen={updateModal.isOpen}
        onClose={updateModal.onClose}
        closeOnOverlayClick={!updateMutation.isLoading}
        closeOnEsc={!updateMutation.isLoading}
      >
        {updateModal.isOpen && (
          <UpdateClientContract
            defaultValue={contract}
            onSubmit={handleUpdate}
            isSubmitting={updateMutation.isLoading}
          />
        )}
      </Drawer>
    </Card>
  );
};

export default ClientContractDetails;
