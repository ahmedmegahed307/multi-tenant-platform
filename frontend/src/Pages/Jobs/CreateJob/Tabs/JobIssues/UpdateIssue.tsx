import { useEffect, useState } from "react";
import {
  AbsoluteCenter,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  Text,
  DrawerOverlay,
  FormControl,
  FormLabel,
  Select,
  Textarea,
} from "@chakra-ui/react";
import { Select as AssetSelect } from "chakra-react-select";
import { IJobIssue } from "../../../../../interfaces/IJobIssue";
import { v4 as uuidv4 } from "uuid";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import { IAsset } from "../../../../../interfaces/IAsset";

interface UpdateIssueProps {
  isOpen: boolean;
  onClose: () => void;
  updateIssue: IJobIssue | undefined;
  onUpdate: (updatedIssue: IJobIssue) => void;
  clientAssets: IAsset[];
}

interface AssetOption {
  value: number;
  label: string;
  asset: IAsset;
}

const UpdateIssue = ({
  isOpen,
  clientAssets,
  onClose,
  updateIssue,
  onUpdate,
}: UpdateIssueProps) => {
  const [updatedIssue, setUpdatedIssue] = useState<IJobIssue | undefined>(
    updateIssue,
  );

  const [issueValidation, setIssueValidation] = useState(false);

  useEffect(() => {
    if (isOpen && updateIssue) {
      setUpdatedIssue(updateIssue);
      setIssueValidation(false);
    }
  }, [updateIssue, isOpen]);

  const handleIssueUpdate = () => {
    if (!updatedIssue?.issue) {
      setIssueValidation(true);
      return;
    }

    if (updatedIssue) {
      // Send updated issue back to parent
      onUpdate(updatedIssue);
    }

    onClose();

    setUpdatedIssue(undefined);
    setIssueValidation(false);
  };

  const assetOptions: AssetOption[] = (clientAssets ?? [])
    .filter((asset) => asset.isActive && Number(asset.id) > 0)
    .map((asset) => ({
      value: Number(asset.id),
      label: `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`,
      asset,
    }));

  const selectedAssetIds =
    updatedIssue?.assetIds ??
    (updatedIssue?.assetId && updatedIssue.assetId > 0
      ? [updatedIssue.assetId]
      : []);

  // Preserve selected assets even if the available asset
  // options have not finished loading.
  const selectedOptions: AssetOption[] = selectedAssetIds.map((id) => {
    const option = assetOptions.find((item) => item.value === id);

    if (option) return option;

    const asset =
      updatedIssue?.assets?.find((item) => Number(item.id) === id) ??
      (Number(updatedIssue?.asset?.id) === id
        ? updatedIssue?.asset
        : undefined);

    return {
      value: id,

      label: asset
        ? `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`
        : updatedIssue?.assetId === id && updatedIssue.assetName
          ? updatedIssue.assetName
          : `Asset #${id}`,

      asset: asset ?? { id },
    };
  });

  const handleAssetSelection = (selectedOptions: readonly AssetOption[]) => {
    const assetIds = selectedOptions.map((option) => option.value);

    const assets = selectedOptions.map((option) => option.asset);

    setUpdatedIssue((prevIssue) => {
      if (!prevIssue) return prevIssue;

      return {
        ...prevIssue,

        // New multiple asset properties
        assetIds,
        assets,

        // Temporary backward compatibility
        assetId: assetIds.length === 1 ? assetIds[0] : null,
        asset: assets.length === 1 ? assets[0] : null,

        assetName: selectedOptions.map((option) => option.label).join(", "),
      };
    });
  };

  return (
    <Drawer
      onClose={onClose}
      isOpen={isOpen}
      size={{
        base: "sm",
        lg: "lg",
      }}
    >
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <RequiredFormLabel label={"Issue"} />

                <Textarea
                  size={"md"}
                  variant="outline"
                  placeholder="Issue"
                  value={updatedIssue?.issue ?? ""}
                  onChange={(e) =>
                    setUpdatedIssue({
                      ...updatedIssue!,
                      issue: e.target.value,
                    })
                  }
                />

                {issueValidation && (
                  <Text color={"red.500"} ml={1}>
                    Issue is required.
                  </Text>
                )}
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <RequiredFormLabel label={"Priority"} />

                <Select
                  size={"md"}
                  variant="outline"
                  placeholder="Select Priority"
                  value={updatedIssue?.priority ?? ""}
                  onChange={(e) =>
                    setUpdatedIssue({
                      ...updatedIssue!,
                      priority: e.target.value,
                    })
                  }
                >
                  <option value={"Low"} key={1}>
                    Low
                  </option>

                  <option value={"Medium"} key={2}>
                    Medium
                  </option>

                  <option value={"High"} key={3}>
                    High
                  </option>

                  <option value={"None"} key={4}>
                    None
                  </option>
                </Select>
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Assets</FormLabel>

                <AssetSelect<AssetOption, true>
                  isMulti
                  isClearable
                  isSearchable
                  closeMenuOnSelect={false}
                  size="md"
                  placeholder="Select assets (optional)"
                  options={assetOptions}
                  getOptionValue={(option) => option.value.toString()}
                  value={selectedOptions}
                  onChange={handleAssetSelection}
                />
              </FormControl>

              <Button onClick={handleIssueUpdate} w={"full"} my={10}>
                Save
              </Button>
            </>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default UpdateIssue;
