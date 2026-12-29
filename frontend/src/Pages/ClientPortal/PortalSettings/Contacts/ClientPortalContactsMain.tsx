import {
  Spacer,
  Button,
  useDisclosure,
  Drawer,
  HStack,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  Card,
} from "@chakra-ui/react";
import { useState } from "react";
import { AddIcon } from "@chakra-ui/icons";

import useGetClientById from "../../../../hooks/Settings/Client/useGetClientById";
import useCreateContact from "../../../../hooks/Settings/Client/Contact/useCreateContact";
import { IContact } from "../../../../interfaces/IContact";
import useContactMutation from "../../../../hooks/Settings/Client/Contact/useContactMutation";
import IsLoading from "../../../GeneralComponents/IsLoading";
import IsError from "../../../GeneralComponents/IsError";
import CreateContact, {
  CreateContactValidation,
} from "../../../Settings/Clients/ClientInfo/ClientContacts/CreateContact";
import UpdateContact, {
  UpdateContactValidation,
} from "../../../Settings/Clients/ClientInfo/ClientContacts/UpdateContact";
import ContactsList from "../../../Settings/Clients/ClientInfo/ClientContacts/ContactsList";
import DeleteContact from "../../../Settings/Clients/ClientInfo/ClientContacts/DeleteContact";

const ClientPortalContactsMain = () => {
  const { data: client, isLoading, isError } = useGetClientById(12);

  //create
  const createModal = useDisclosure();
  const createContactQuery = useCreateContact(() => {
    createModal.onClose();
  });
  const handleCreateForm = (data: CreateContactValidation) => {
    createContactQuery.mutateAsync({
      name: data?.name,
      email: data?.email,
      phone: data?.phoneNumber,
      clientId: client.id,
    });
  };

  //edit
  const editModal = useDisclosure();
  const [editContact, setEditContact] = useState<IContact>();

  const updateContactMutation = useContactMutation(() => {
    editContact.id ?? "";
  }, true);
  const handleUpdateForm = async (data: UpdateContactValidation) => {
    try {
      const updatedContact: IContact = {
        ...editContact,
        name: data?.name,
        email: data?.email,
        phone: data?.phoneNumber,
        clientId: client.id,
      };
      await updateContactMutation.mutateAsync(updatedContact);
      editModal.onClose();
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteContactId, setDeleteContactId] = useState(0);

  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;
  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <HStack w={"full"} mb={2}>
              <Text fontSize={"xl"} fontWeight={"bold"}>
                Contacts
              </Text>
              <Spacer />
              <Button
                leftIcon={<AddIcon />}
                variant="solid"
                size="md"
                onClick={() => {
                  createModal.onOpen();
                }}
              >
                Add
              </Button>
            </HStack>
            <ContactsList
              data={client?.contacts ?? []}
              setDeleteContactId={setDeleteContactId}
              setEditContact={setEditContact}
              deleteModal={deleteModal}
              editModal={editModal}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Create Modal */}
      <Drawer
        onClose={createModal.onClose}
        isOpen={createModal.isOpen}
        size={"lg"}
      >
        <CreateContact onSubmit={handleCreateForm} />
      </Drawer>

      {/* Update modal  */}
      <Drawer onClose={editModal.onClose} isOpen={editModal.isOpen} size={"lg"}>
        <UpdateContact onSubmit={handleUpdateForm} defaultValue={editContact} />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteContact
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        contactId={deleteContactId}
      />
    </Card>
  );
};

export default ClientPortalContactsMain;
