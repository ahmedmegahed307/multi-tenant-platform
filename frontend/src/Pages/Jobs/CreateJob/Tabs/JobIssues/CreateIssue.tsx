import {
  AbsoluteCenter,
  Alert,
  AlertDescription,
  AlertIcon,
  AlertTitle,
  Button,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  Text,
  FormLabel,
  Input,
  Select,
  Textarea,
  Heading,
} from "@chakra-ui/react";
import { Select as AssetSelect } from "chakra-react-select";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import Swal, { SweetAlertIcon } from "sweetalert2";
import { IJobIssue } from "../../../../../interfaces/IJobIssue";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import useAsset from "../../../../../hooks/Settings/Assets/MainAsset/useAsset";
import { IAsset } from "../../../../../interfaces/IAsset";
import { Form } from "react-router-dom";

interface JobIssuesProps {
  createIssueModal: any;
  addNewIssue: (newIssue: any) => void;
  clientAssets: IAsset[];
  selectedClientId: string;
}

interface AssetOption {
  value: number;
  label: string;
  asset: IAsset;
}

const CreateIssue = ({
  createIssueModal,
  addNewIssue,
  clientAssets,
  selectedClientId,
}: JobIssuesProps) => {
  const [createIssue, setCreateIssue] = useState<IJobIssue>({
    issue: "",
    priority: "Low",
    assetIds: [],
    assets: [],
    assetId: null,
    assetName: "",
    id: uuidv4(),
  });

  const [issueValidation, setIssueValidation] = useState(false);

  const handleIssueCreate = () => {
    if (!createIssue?.issue || !createIssue?.priority) {
      setIssueValidation(true);
      return;
    }

    addNewIssue(createIssue);

    createIssueModal.onClose();

    setCreateIssue({
      issue: "",
      priority: "Low",
      assetIds: [],
      assets: [],
      assetId: null,
      assetName: "",
      id: uuidv4(),
    });

    setIssueValidation(false);
  };

  // Clear selected assets when the client changes.
  // Keep the issue description and priority unchanged.
  useEffect(() => {
    setCreateIssue((previousIssue) => ({
      ...previousIssue,
      assetIds: [],
      assets: [],
      assetId: null,
      asset: null,
      assetName: "",
    }));
  }, [selectedClientId]);

  const assetOptions: AssetOption[] = (clientAssets ?? [])
    .filter((asset) => asset.isActive && Number(asset.id) > 0)
    .map((asset) => ({
      value: Number(asset.id),
      label: `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`,
      asset,
    }));

  const handleAssetSelection = (selectedOptions: readonly AssetOption[]) => {
    const assetIds = selectedOptions.map((option) => option.value);

    const assets = selectedOptions.map((option) => option.asset);

    setCreateIssue((previousIssue) => ({
      ...previousIssue,

      // New multiple asset properties
      assetIds,
      assets,

      // Temporary backward compatibility
      assetId: assetIds.length === 1 ? assetIds[0] : null,
      asset: assets.length === 1 ? assets[0] : null,

      assetName: selectedOptions.map((option) => option.label).join(", "),

      id: uuidv4(),
    }));
  };

  return (
    <>
      <Drawer
        onClose={createIssueModal.onClose}
        isOpen={createIssueModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <DrawerOverlay />

        <DrawerContent>
          <DrawerCloseButton />

          <DrawerBody>
            <AbsoluteCenter ml={2}>
              <Heading fontSize={20} mb={10}>
                Add Issue
              </Heading>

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
                    placeholder="Describe the issue (eg.,'Leaking pipe', 'System error')"
                    value={createIssue?.issue}
                    onChange={(e) =>
                      setCreateIssue({
                        ...createIssue,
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
                    value={createIssue.priority ?? "Low"}
                    onChange={(e) =>
                      setCreateIssue({
                        ...createIssue,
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
                    value={assetOptions.filter((option) =>
                      (createIssue.assetIds ?? []).includes(option.value),
                    )}
                    onChange={handleAssetSelection}
                  />
                </FormControl>

                <Button onClick={handleIssueCreate} w={"full"} my={10}>
                  Save
                </Button>
              </>
            </AbsoluteCenter>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default CreateIssue;
