import {
  useDisclosure,
  Drawer,
  Tabs,
  TabPanels,
  TabPanel,
  Heading,
  Card,
  useToast,
} from "@chakra-ui/react";
import { useState } from "react";
import useAuthStore from "../../../../store/AuthStore";
import AssetType from "../../../../interfaces/IAssetType";

import useAssetType from "../../../../hooks/Settings/Assets/AssetType/useAssetType";
import useCreateAssetType from "../../../../hooks/Settings/Assets/AssetType/useCreateAssetType";

import useAssetTypeMutation from "../../../../hooks/Settings/Assets/AssetType/useAssetTypeMutation";
import CreateAssetType, { CreateAssetTypeValidation } from "./CreateAssetType";
import UpdateAssetType, { UpdateAssetTypeValidation } from "./UpdateAssetType";
import AssetTypeList from "./AssetTypeList";
import DeleteAssetType from "./DeleteAssetType";
import IsLoading from "../../../GeneralComponents/IsLoading";
import IsError from "../../../GeneralComponents/IsError";

const AssetTypeMain = () => {
  const { data, isLoading, isError } = useAssetType();
  const { user } = useAuthStore();
  //create
  const createModal = useDisclosure();
  const createAssetTypeQuery = useCreateAssetType(() => {
    createModal.onClose();
  });
  const toast = useToast();

  const handleCreateForm = (formData: CreateAssetTypeValidation) => {
    const codeExists = data?.some(
      (assetType) =>
        assetType.code.trim().toLowerCase() ===
        formData.code.trim().toLowerCase(),
    );

    if (codeExists) {
      toast({
        title: "Code already exists",
        description: `Asset Type code "${formData.code}" is already in use.`,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });

      return;
    }

    const newAssetType: AssetType = {
      code: formData.code,
      name: formData.name,
      description: formData.description,
      companyId: user?.companyId || 0,
      maintenanceSheetsId: formData.maintenanceSheetsId,
      isMSIncluded: formData.isMSIncluded,
      createdByUserId: user?.id || 0,
    };

    createAssetTypeQuery.mutateAsync(newAssetType);
  };

  //update
  const updateModal = useDisclosure();
  const [updateAssetType, setUpdateAssetType] = useState<AssetType>();
  const AssetTypeMutation = useAssetTypeMutation(() => {
    updateModal.onClose();
  }, true);
  const handleUpdateForm = (formData: UpdateAssetTypeValidation) => {
    const codeExists = data?.some(
      (assetType) =>
        assetType.id !== updateAssetType?.id &&
        assetType.code.trim().toLowerCase() ===
          formData.code.trim().toLowerCase(),
    );

    if (codeExists) {
      toast({
        title: "Code already exists",
        description: `Asset Type code "${formData.code}" is already in use.`,
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });

      return;
    }

    const updatedAssetType: AssetType = {
      code: formData.code,
      name: formData.name,
      description: formData.description,
      companyId: user?.companyId || 0,
      id: updateAssetType?.id || 0,
      maintenanceSheetsId: formData.maintenanceSheetsId,
      isMSIncluded: formData.isMSIncluded,
    };

    AssetTypeMutation.mutateAsync(updatedAssetType);
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteAssetTypeId, setDeleteAssetTypeId] = useState(0);
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) return <IsError />;
  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} mb={4} ml={4}>
        Asset Types
      </Heading>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <AssetTypeList
              data={data || []}
              setDeleteAssetTypeId={setDeleteAssetTypeId}
              deleteModal={deleteModal}
              setUpdateAssetType={setUpdateAssetType}
              updateModal={updateModal}
              createModal={createModal}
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
        <CreateAssetType onSubmit={handleCreateForm} />
      </Drawer>

      {/* Update modal  */}

      <Drawer
        onClose={updateModal.onClose}
        isOpen={updateModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <UpdateAssetType
          onSubmit={handleUpdateForm}
          defaultValue={updateAssetType}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteAssetType
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        assetTypeId={deleteAssetTypeId}
      />
    </Card>
  );
};

export default AssetTypeMain;
