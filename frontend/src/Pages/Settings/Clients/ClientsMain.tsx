import {
  Card,
  useDisclosure,
  Drawer,
  Heading,
  Flex,
  Spacer,
  Button,
} from "@chakra-ui/react";
import { useState } from "react";

import DeleteClient from "./DeleteClient";
import useAuthStore from "../../../store/AuthStore";
import useClient from "../../../hooks/Settings/Client/useClient";
import { useClientStore } from "../../../store/ClientCreationStore";
import useClientMutation from "../../../hooks/Settings/Client/useClientMutation";
import ExportToExcel from "../../GeneralComponents/ExportToExcel";
import { AddIcon } from "@chakra-ui/icons";
import CreateClient from "./CreateClient";
import ClientList from "./ClientList";
import IsLoading from "../../GeneralComponents/IsLoading";
import IsError from "../../GeneralComponents/IsError";
import useCreateClient from "../../../hooks/Settings/Client/useCreateClient";

const ClientsMain = () => {
  const { isClientCreateModalOpen, setIsClientCreateModalOpen } =
    useClientStore();

  const { user } = useAuthStore();
  const { data, isLoading, isError } = useClient();

  //create
  const createModal = useDisclosure();

  //delete
  const handleDelete = () => {
    deleteClient.mutate(deleteClientId);
  };
  const deleteModal = useDisclosure();
  const deleteClient = useClientMutation(() => {
    deleteModal.onClose();
  }, false);
  const [deleteClientId, setDeleteClientId] = useState(0);

  const headers = [
    "Code",
    "Name",
    "Primary Email",
    "Primary Phone",
    "Site Type",
  ];
  const keys = [
    "code",
    "name",
    "primaryContactEmail",
    "primaryContactPhone",
    "siteType",
  ];

  const createClientQuery = useCreateClient(() => {
    createModal.onClose();
  });
  const handleCreateForm = (data: any) => {
    createClientQuery.mutate({
      ...data,
      companyId: user?.companyId,
      createdByUserId: user?.id,
      addressLine1: data.address1,
      addressLine2: data.address2,
      city: data.city,
      postCode: data.postcode,
      latitude: data.latitude,
      longitude: data.longitude,
    });
  };

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  return (
    <Card mr={12} mb={5} p={10} boxShadow={"none"}>
      <Flex direction={"column"} alignItems="center" w={"full"}>
        <Flex w={"full"} direction={"row"}>
          <Heading size={"md"} mt={8}>
            Clients
          </Heading>
          <Spacer />

          <ExportToExcel
            data={data || []}
            headers={headers}
            keys={keys}
            sheetName={"Clients_List"}
          />

          <Button
            leftIcon={<AddIcon />}
            my={4}
            variant="outline"
            size="md"
            onClick={() => {
              createModal.onOpen();
            }}
          >
            Add
          </Button>
        </Flex>
        <ClientList
          clients={data || []}
          setDeleteClientId={setDeleteClientId}
          deleteModal={deleteModal}
        />
      </Flex>
      {/* create Modal */}
      <Drawer
        onClose={() => {
          setIsClientCreateModalOpen(false);
          createModal.onClose();
        }}
        isOpen={createModal.isOpen || isClientCreateModalOpen}
        size={{
          base: "sm",
          md: "lg",
        }}
      >
        <CreateClient onSubmit={handleCreateForm} />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteClient
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        onDelete={handleDelete}
      />
    </Card>
  );
};

export default ClientsMain;
