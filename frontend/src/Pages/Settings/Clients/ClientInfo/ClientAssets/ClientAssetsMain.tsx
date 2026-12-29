import {
  Button,
  Card,
  Drawer,
  HStack,
  Heading,
  Spacer,
  TabPanel,
  TabPanels,
  Tabs,
  useDisclosure,
} from "@chakra-ui/react";
import { useState } from "react";
import { useParams } from "react-router-dom";
import useGetClientById from "../../../../../hooks/Settings/Client/useGetClientById";
import IsLoading from "../../../../GeneralComponents/IsLoading";
import IsError from "../../../../GeneralComponents/IsError";
import ClientAssetsList from "./ClientAssetsList";
import { IAsset } from "../../../../../interfaces/IAsset";
import useAssetMutation from "../../../../../hooks/Settings/Assets/MainAsset/useAssetMutation";
import { AddIcon } from "@chakra-ui/icons";
import useCreateAsset from "../../../../../hooks/Settings/Assets/MainAsset/useCreateAsset";
import CreateAsset, {
  CreateAssetValidation,
} from "../../../Asset/MainAsset/CreateAsset";
import UpdateAsset, {
  UpdateAssetValidation,
} from "../../../Asset/MainAsset/UpdateAsset";
import DeleteAsset from "../../../Asset/MainAsset/DeleteAsset";
import useAssetCreationData from "../../../../../hooks/DataCreation/useAssetCreationData";
import { IAssetCreationData } from "../../../../../interfaces/IAssetCreationData";
import useAuthStore from "../../../../../store/AuthStore";
import ExportToExcel from "../../../../GeneralComponents/ExportToExcel";

const ClientAssetsMain = () => {
  const { user } = useAuthStore();

  const { id } = useParams();
  const { data: client, isLoading, isError } = useGetClientById(parseInt(id));

  //create
  const createModal = useDisclosure();
  const createAssetQuery = useCreateAsset(() => {
    createModal.onClose();
  });
  const handleCreateForm = (data: CreateAssetValidation) => {
    const newAsset: IAsset = {
      serialNo: data.serialNo,
      tagNo: data.tagNo,
      description: data.description,
      location: data.location ?? "",
      areaServing: data.areaServing ?? "",
      companyId: user?.companyId || 0,
      clientId: client?.id,
      assetTypeId: parseInt(data.assetTypeId),
      assetModelId: parseInt(data.assetModelId),
      assetManufacturerId: parseInt(data.assetManufacturerId),
    };
    createAssetQuery.mutate(newAsset);
  };

  //update
  const editModal = useDisclosure();
  const [editAsset, setEditAsset] = useState<IAsset>();

  const AssetMutation = useAssetMutation(() => {
    editModal.onClose();
  }, true);

  const handleUpdateForm = (data: UpdateAssetValidation) => {
    const updatedAsset: IAsset = {
      id: editAsset?.id,
      serialNo: data.serialNo,
      companyId: user?.companyId,
      clientId: client?.id,
      tagNo: data.tagNo ?? "",
      description: data.description ?? "",
      location: data.location ?? "",
      areaServing: data.areaServing ?? "",
      assetTypeId: data?.assetTypeId ? parseInt(data.assetTypeId) : null,
      assetModelId: data?.assetModelId ? parseInt(data.assetModelId) : null,
      assetManufacturerId: data?.assetManufacturerId
        ? parseInt(data.assetManufacturerId)
        : null,
    };
    AssetMutation.mutate(updatedAsset);
  };

  //delete
  const [deleteAssetId, setDeleteAssetId] = useState(0);

  const deleteModal = useDisclosure();
  // asset creation data
  const { data: assetCreationData } = useAssetCreationData() as {
    data: IAssetCreationData;
  };

  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;

  const headers = ["Serial No", "Tag No", "Quantity", "Description"];
  const keys = ["serialNo", "tagNo", "quantity", "description"];

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <HStack w={"full"}>
              <Heading size={"md"}>{client?.name} Assets</Heading>
              <Spacer />

              <ExportToExcel
                data={client?.assets || []}
                headers={headers || []}
                keys={keys || []}
                sheetName={"Clients_List"}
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
            <ClientAssetsList
              data={client?.assets?.filter((a) => a.isActive) || []}
              setDeleteAssetId={setDeleteAssetId}
              deleteModal={deleteModal}
              setEditAsset={setEditAsset}
              editModal={editModal}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Create Modal */}
      <Drawer
        onClose={() => {
          createModal.onClose();
        }}
        isOpen={createModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <CreateAsset
          assetCreationData={assetCreationData}
          onSubmit={handleCreateForm}
          isAccessFromClientPage={true}
        />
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
        <UpdateAsset
          onSubmit={handleUpdateForm}
          defaultValue={editAsset}
          assetCreationData={assetCreationData}
          isAccessFromClientPage={true}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteAsset
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        AssetId={deleteAssetId}
      />
    </Card>
  );
};

export default ClientAssetsMain;
