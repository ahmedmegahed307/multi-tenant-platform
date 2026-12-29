import {
  Flex,
  Spacer,
  Button,
  useDisclosure,
  Drawer,
  HStack,
  TabPanel,
  TabPanels,
  Tabs,
  Heading,
  Card,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AddIcon } from "@chakra-ui/icons";
import ContactsList from "./ContactsList";
import CreateContact, { CreateContactValidation } from "./CreateContact";
import DeleteContact from "./DeleteContact";

import UpdateContact, { UpdateContactValidation } from "./UpdateContact";
import useGetClientById from "../../../../../hooks/Settings/Client/useGetClientById";
import useCreateContact from "../../../../../hooks/Settings/Client/Contact/useCreateContact";
import usePageTitleStore from "../../../../../store/NavPageTitleStore";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import useContactMutation from "../../../../../hooks/Settings/Client/Contact/useContactMutation";
import ExportToExcel from "../../../../GeneralComponents/ExportToExcel";
import { IContact } from "../../../../../interfaces/IContact";

const ClientContactsMain = () => {
  // get contactsList
  const { id } = useParams();
  const { data: client, isLoading, isError } = useGetClientById(parseInt(id));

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
      isActive: true,
    });
  };

  //edit
  const editModal = useDisclosure();
  const [editContact, setEditContact] = useState<IContact>();

  const updateContactMutation = useContactMutation(() => {
    editModal.onClose();
  }, true);
  const handleUpdateForm = async (data: UpdateContactValidation) => {
    try {
      const updatedContact: IContact = {
        ...editContact,
        name: data?.name,
        email: data?.email,
        phone: data?.phoneNumber,
        clientId: client.id,
        isActive: true,
      };

      await updateContactMutation.mutateAsync(updatedContact);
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
  const transformedContacts = client?.contacts?.map((contact) => ({
    name: contact.name,
    email: contact.email,
    phone: contact.phone,
    contactType: contact.contactType || "N/A",
  }));

  const headers = ["Name", "Email", "Phone", "Site Name"];
  const keys = ["name", "email", "phone", "siteName"];
  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <HStack w={"full"} mb={2}>
              <Heading size={"md"}>{client?.name} Contacts</Heading>
              <Spacer />

              <ExportToExcel
                data={transformedContacts || []}
                headers={headers || []}
                keys={keys || []}
                sheetName={"Client_Contact_List"}
              />

              <Button
                leftIcon={<AddIcon />}
                variant="outline"
                size="md"
                onClick={() => {
                  createModal.onOpen();
                }}
              >
                Add
              </Button>
            </HStack>
            <ContactsList
              data={client?.contacts?.filter((c) => c.isActive) ?? []}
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
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <CreateContact onSubmit={handleCreateForm} />
      </Drawer>

      {/* Update modal  */}
      <Drawer
        onClose={editModal.onClose}
        isOpen={editModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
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

export default ClientContactsMain;
