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
  Icon,
  Input,
  RadioGroup,
  Switch,
  Textarea,
  Tooltip,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import AssetType from "../../../../interfaces/IAssetType";
import useAuthStore from "../../../../store/AuthStore";
import MultiMaintenanceSheetSelect from "../../../GeneralComponents/MultiMaintenanceSheetSelect";
import { InfoOutlineIcon } from "@chakra-ui/icons";
import { Form } from "react-router-dom";

const schema = z.object({
  code: z.string().min(3, { message: "Code must be at least 3 character" }),
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  description: z.string().optional(),
  maintenanceSheetsId: z.array(z.number()).optional(),
  isMSIncluded: z.boolean().optional(),
});

export type UpdateAssetTypeValidation = z.infer<typeof schema>;
type UserFormProps = {
  onSubmit: (data: UpdateAssetTypeValidation) => void;
  defaultValue: AssetType;
};

const UpdateAssetType = ({ onSubmit, defaultValue }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateAssetTypeValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultValue.name,
      code: defaultValue.code,
      description: defaultValue.description,
      isMSIncluded: defaultValue.isMSIncluded,
    },
  });
  const { user } = useAuthStore();

  const handleFormSubmit = (data: UpdateAssetTypeValidation) => {
    onSubmit(data);
  };
  const handleMaintenanceSheetSelect = (data: any) => {
    setValue("maintenanceSheetsId", data);
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} color={"teal"} pb={5}>
              Update Asset Type
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.code}
              >
                <RequiredFormLabel label={"Code "} />
                <Input {...register("code")} placeholder="Code" autoFocus />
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

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Associated Maintenance Sheets</FormLabel>
                <MultiMaintenanceSheetSelect
                  defaultMaintenanceSheetsId={defaultValue?.maintenanceSheetsId}
                  register={register}
                  errors={errors}
                  onSelectedMaintenanceSheets={handleMaintenanceSheetSelect}
                />
              </FormControl>
              <FormControl>
                <RadioGroup>
                  <Switch
                    defaultChecked={defaultValue?.isMSIncluded}
                    size="md"
                    colorScheme="Primary"
                    {...register("isMSIncluded")}
                  />
                  <span style={{ fontWeight: "bold", marginLeft: 8 }}>
                    Include Associated MS while Job Logging?
                  </span>
                  <Tooltip
                    label="
                    If this is enabled, the associated maintenance sheets will be included while logging a job.
                    "
                    background={"gray.50"}
                    color={"teal.500"}
                  >
                    <Icon
                      as={InfoOutlineIcon}
                      w={5}
                      h={5}
                      color="gray.400"
                      ml={2}
                    />
                  </Tooltip>
                </RadioGroup>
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

export default UpdateAssetType;
