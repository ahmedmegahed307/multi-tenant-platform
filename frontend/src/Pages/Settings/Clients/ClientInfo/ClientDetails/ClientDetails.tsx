import {
  Flex,
  Heading,
  VStack,
  Box,
  Button,
  Text,
  HStack,
  Spacer,
  useDisclosure,
  Drawer,
} from "@chakra-ui/react";
import { EditIcon } from "@chakra-ui/icons";
import UpdateClientDetails, {
  FormUpdateValidation,
} from "./UpdateClientDetails";
import { IClient } from "../../../../../interfaces/IClient";
import UserRowSetting from "../../../Users/UserInfo/UserRowSetting";
import useClientMutation from "../../../../../hooks/Settings/Client/useClientMutation";
import { Link } from "react-router-dom";
import { FaBuilding, FaSitemap, FaMapMarkerAlt } from "react-icons/fa";

export interface clientProps {
  client: IClient | undefined;
  isPortalAccess?: boolean;
}
const ClientDetails = ({ client, isPortalAccess }: clientProps) => {
  //update user
  const editModal = useDisclosure();

  const updateClientMutation = useClientMutation(() => {
    const id = client?.id ?? "";
  }, true);
  const handleUpdateForm = async (data: FormUpdateValidation) => {
    try {
      const { parentClient, childClients, contacts, assets, ...cleanClient } =
        client;

      const updatedClient: IClient = {
        ...cleanClient,
        code: data.code,
        name: data.clientName,
        primaryContactEmail: data.primaryContactEmail,
        primaryContactPhone: data.primaryContactPhone,
        addressLine1: data.address1,
        addressLine2: data.address2,
        city: data.city,
        postCode: data.postcode,
        latitude: data.latitude,
        longitude: data.longitude,
        parentClientId: data.parentClientId,
      };

      await updateClientMutation.mutateAsync(updatedClient);
      editModal.onClose();
    } catch (error) {
      console.error("Error updating client:", error);
    }
  };

  return (
    <>
      <Flex direction="column">
        {!isPortalAccess && (
          <HStack mb={8}>
            <Spacer />
            <Button
              leftIcon={<EditIcon />}
              variant={"link"}
              onClick={() => {
                editModal.onOpen();
              }}
            >
              Edit Client Details
            </Button>
          </HStack>
        )}

        <VStack justify={"center"}>
          <HStack spacing={10} w={"full"}>
            <HStack w={"full"}>
              {" "}
              <Text w={"full"} textAlign={"start"} color={"#8D8D8D"}>
                Client Name
              </Text>
            </HStack>
            <Text w="full" align="start" color="#4B4B4B" fontWeight="bold">
              {client?.name}{" "}
              {client?.parentClientId ? (
                <>
                  (
                  <FaMapMarkerAlt
                    style={{
                      display: "inline",
                      color: "teal",
                    }}
                  />{" "}
                  Site of:{" "}
                  <Link
                    to={`/globalSettings/clients/${client.parentClientId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Text as="span" color="teal" fontWeight="bold">
                      {client?.parentClient?.name}
                    </Text>
                  </Link>
                  )
                </>
              ) : client?.childClients?.length ? (
                <>
                  ({" "}
                  <FaSitemap
                    style={{
                      display: "inline",
                      color: "teal",
                    }}
                  />{" "}
                  Parent)
                </>
              ) : (
                <>
                  ({" "}
                  <FaBuilding
                    style={{
                      display: "inline",
                      color: "teal",
                    }}
                  />{" "}
                  Stand Alone)
                </>
              )}
            </Text>
          </HStack>
          <UserRowSetting label="Client Code" value={client?.code || ""} />

          <UserRowSetting
            label="Primary Contact Email"
            value={client?.primaryContactEmail || ""}
          />
          <UserRowSetting
            label="Primary Contact Phone"
            value={client?.primaryContactPhone || ""}
          />
          <UserRowSetting
            label="Address Line 1"
            value={client?.addressLine1 || ""}
          />
          <UserRowSetting
            label="Address Line 2"
            value={client?.addressLine2 || ""}
          />
          <UserRowSetting label="City" value={client?.city || ""} />
          <UserRowSetting label="Post Code" value={client?.postCode || ""} />
        </VStack>
      </Flex>
      {/* Update */}
      <Drawer onClose={editModal.onClose} isOpen={editModal.isOpen} size={"lg"}>
        <UpdateClientDetails
          onSubmit={handleUpdateForm}
          initialOriginal={client ?? undefined}
        />
      </Drawer>
    </>
  );
};

export default ClientDetails;
