import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AbsoluteCenter,
  Button,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Select,
  Text,
  Textarea,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import { IAsset } from "../../../../interfaces/IAsset";
import { useEffect, useState } from "react";
import { IAssetCreationData } from "../../../../interfaces/IAssetCreationData";

const schema = z.object({
  serialNo: z
    .string()
    .min(3, { message: "SerialNo must be at least 1 character" }),
  tagNo: z.string().optional(),
  description: z.string().optional(),
  clientId: z.string().optional(),
  assetTypeId: z.string().nonempty({ message: "Asset Type is required" }),
  assetModelId: z.string().optional(),
  assetManufacturerId: z.string().optional(),
  location: z.string().optional(),
  areaServing: z.string().optional(),
});

export type UpdateAssetValidation = z.infer<typeof schema>;
type AssetTypeFormProps = {
  onSubmit: (data: UpdateAssetValidation) => void;
  defaultValue: IAsset;
  assetCreationData: IAssetCreationData;
  isAccessFromClientPage?: boolean;
};

const UpdateAsset = ({
  onSubmit,
  defaultValue,
  assetCreationData,
  isAccessFromClientPage,
}: AssetTypeFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateAssetValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      serialNo: defaultValue.serialNo,
      tagNo: defaultValue.tagNo,
      description: defaultValue.description,
      location: defaultValue.location,
      areaServing: defaultValue.areaServing,
      clientId: defaultValue.clientId ? defaultValue.clientId.toString() : "",
      assetTypeId: defaultValue.assetTypeId
        ? defaultValue.assetTypeId.toString()
        : "",
      assetModelId: defaultValue.assetModelId
        ? defaultValue.assetModelId.toString()
        : "",
      assetManufacturerId: defaultValue.assetManufacturerId
        ? defaultValue.assetManufacturerId.toString()
        : "",
    },
  });

  const [showError, setShowError] = useState(false);

  const handleFormSubmit = (data: UpdateAssetValidation) => {
    if (!data.clientId && !isAccessFromClientPage) {
      setShowError(true);
      return;
    }
    onSubmit(data);
    //reset();
  };

  const selectedAssetTypeId = watch("assetTypeId");

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter overflow={"auto"} maxH={"calc(100vh - 50px)"}>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <Heading size={"md"} color={"teal"} mb={8}>
                Update Asset
              </Heading>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.serialNo}
              >
                <RequiredFormLabel label={"Serial No "} />
                <Input
                  {...register("serialNo")}
                  placeholder="Enter Serial No."
                  autoFocus
                />
                {errors.serialNo && (
                  <FormErrorMessage>{errors.serialNo.message}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mr={2}
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.tagNo}
              >
                <FormLabel>Tag No</FormLabel>
                <Input {...register("tagNo")} placeholder="Enter tag no" />
                {errors.tagNo && (
                  <FormErrorMessage>{errors.tagNo.message}</FormErrorMessage>
                )}
              </FormControl>
              {!isAccessFromClientPage && (
                <>
                  <FormControl
                    mb={5}
                    w={{
                      base: "sm",
                      lg: "lg",
                    }}
                  >
                    <RequiredFormLabel label={"Client"} />
                    <Select
                      {...register("clientId")}
                      placeholder="Select Client"
                    >
                      {assetCreationData?.clients
                        ?.filter((a) => a.isActive)
                        .map((client) => (
                          <option key={client.id} value={client.id}>
                            {client.name}
                          </option>
                        ))}
                    </Select>{" "}
                    {showError && (
                      <Text color="red" mt={1}>
                        Client Is Required
                      </Text>
                    )}
                  </FormControl>
                </>
              )}

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.assetTypeId}
              >
                <RequiredFormLabel label={"Asset Type"} />
                <Select {...register("assetTypeId")} placeholder="Select Type">
                  {assetCreationData?.assetTypes?.map((assetType) => (
                    <option key={assetType.id} value={assetType.id}>
                      {assetType.name}
                    </option>
                  ))}
                </Select>
                {errors.assetTypeId && (
                  <FormErrorMessage>
                    {errors.assetTypeId.message}
                  </FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Asset Model</FormLabel>
                <Select
                  {...register("assetModelId")}
                  placeholder="Select Model"
                >
                  {assetCreationData?.assetModels
                    ?.filter(
                      (assetModel) =>
                        assetModel.assetTypeId ===
                        parseInt(selectedAssetTypeId),
                    )
                    .map((assetModel) => (
                      <option key={assetModel.id} value={assetModel.id}>
                        {assetModel.name}
                      </option>
                    ))}
                </Select>
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Asset Manufacturer</FormLabel>
                <Select
                  {...register("assetManufacturerId")}
                  placeholder="Select Type"
                >
                  {assetCreationData?.assetManufacturers?.map(
                    (assetManufacturer) => (
                      <option
                        key={assetManufacturer.id}
                        value={assetManufacturer.id}
                      >
                        {assetManufacturer.name}
                      </option>
                    ),
                  )}
                </Select>
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Description</FormLabel>

                <Textarea
                  {...register("description")}
                  placeholder="Enter Description"
                />
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Location</FormLabel>

                <Textarea
                  {...register("location")}
                  placeholder="Enter Location"
                />
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Area Serving</FormLabel>

                <Textarea
                  {...register("areaServing")}
                  placeholder="Enter Area Serving"
                />
              </FormControl>

              <Button
                type="submit"
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                my={10}
                isLoading={isSubmitting}
              >
                Submit
              </Button>
            </form>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateAsset;
