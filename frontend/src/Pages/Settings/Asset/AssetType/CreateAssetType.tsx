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
import useAuthStore from "../../../../store/AuthStore";
import MultiMaintenanceSheetSelect from "../../../GeneralComponents/MultiMaintenanceSheetSelect";
import { InfoOutlineIcon } from "@chakra-ui/icons";

const schema = z.object({
  code: z.string().min(3, { message: "Code must be at least 3 character" }),
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  description: z.string().optional(),
  maintenanceSheetsId: z.array(z.number()).optional(),
  isMSIncluded: z.boolean().optional(),
});

export type CreateAssetTypeValidation = z.infer<typeof schema>;
type UserFormProps = {
  onSubmit: (data: CreateAssetTypeValidation) => void;
};

const CreateAssetType = ({ onSubmit }: UserFormProps) => {
  const { user } = useAuthStore();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateAssetTypeValidation>({
    resolver: zodResolver(schema),
  });

  const handleMaintenanceSheetSelect = (data: any) => {
    setValue("maintenanceSheetsId", data);
  };
  const handleFormSubmit = (data: CreateAssetTypeValidation) => {
    onSubmit(data);
    //  reset();
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} color={"teal"} pb={5}>
              Create Asset Type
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
                  register={register}
                  errors={errors}
                  onSelectedMaintenanceSheets={handleMaintenanceSheetSelect}
                />
              </FormControl>
              <FormControl>
                <RadioGroup>
                  <Switch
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

export default CreateAssetType;
