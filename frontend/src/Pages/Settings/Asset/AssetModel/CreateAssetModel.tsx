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
  Textarea,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import useClient from "../../../../hooks/Settings/Client/useClient";
import useAssetType from "../../../../hooks/Settings/Assets/AssetType/useAssetType";

const schema = z.object({
  code: z.string().min(3, { message: "Code must be at least 3 character" }),
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),

  description: z.string().optional(),
  assetTypeId: z.string().nonempty({ message: "AssetType is required" }),
});

export type CreateAssetModelValidation = z.infer<typeof schema>;
type UserFormProps = {
  onSubmit: (data: CreateAssetModelValidation) => void;
};

const CreateAssetModel = ({ onSubmit }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateAssetModelValidation>({
    resolver: zodResolver(schema),
  });
  const handleFormSubmit = (data: CreateAssetModelValidation) => {
    onSubmit(data);
    //reset();
  };
  const { data: assetTypes, isLoading, isError } = useAssetType();
  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} color={"teal"} pb={5}>
              Create Asset Model
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.assetTypeId}
              >
                <RequiredFormLabel label={"Asset Type"} />
                <Select
                  {...register("assetTypeId")}
                  placeholder="Select Asset Type"
                >
                  {assetTypes?.map((type) => (
                    <option value={type.id}>{type.name}</option>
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
                isInvalid={!!errors.code}
              >
                <RequiredFormLabel label={"Code "} />
                <Input {...register("code")} placeholder="Code" />
                {errors.code && (
                  <FormErrorMessage>{errors.code.message}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.name}
              >
                <RequiredFormLabel label={"Name"} />{" "}
                <Input {...register("name")} placeholder="Enter Name" />
                {errors.name && (
                  <FormErrorMessage>{errors.name.message}</FormErrorMessage>
                )}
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

              <Button type="submit" w={"full"} my={10} isLoading={isSubmitting}>
                Submit
              </Button>
            </form>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default CreateAssetModel;
