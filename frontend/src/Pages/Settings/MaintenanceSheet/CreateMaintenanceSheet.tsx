import { set, useForm } from "react-hook-form";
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
  FormHelperText,
  FormLabel,
  Heading,
  Input,
  RadioGroup,
  Select,
  Switch,
  Textarea,
} from "@chakra-ui/react";

import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";
import MultiJobSubTypeSelect from "../../GeneralComponents/MultiJobSubTypeSelect";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters" }),
  description: z.string().optional(),
  visibleOn: z.enum(
    ["Before Travel", "Before Work", "During Work", "On Close"],
    {
      errorMap: () => ({
        message: "Visibility is required",
      }),
    }
  ),
  jobSubtypesId: z.array(z.number()).optional(),
  isMandatory: z.boolean().optional(),
});

export type CreateMaintenanceSheetValidation = z.infer<typeof schema>;
type Props = {
  onSubmit: (data: CreateMaintenanceSheetValidation) => void;
};
const CreateMaintenanceSheet = ({ onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateMaintenanceSheetValidation>({
    resolver: zodResolver(schema),
  });

  const handleSubTypeSelect = (data: any) => {
    setValue("jobSubtypesId", data);
  };
  const handleFormSubmit = (data: CreateMaintenanceSheetValidation) => {
    onSubmit(data);
    reset();
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} mb={8}>
              Create Maintenance Sheet
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.name}
              >
                <RequiredFormLabel label={"Name"} />{" "}
                <Input
                  {...register("name")}
                  placeholder="Enter Title"
                  autoFocus
                />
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
                isInvalid={!!errors.visibleOn}
              >
                <RequiredFormLabel label={"Visible On"} />{" "}
                <Select
                  {...register("visibleOn")}
                  placeholder="Select Visibility"
                >
                  <option value="Before Travel">Before Travel</option>
                  <option value="Before Work">Before Work</option>
                  <option value="During Work">During Work</option>
                  <option value="On Close">On Close</option>
                </Select>
                {errors.visibleOn && (
                  <FormErrorMessage>
                    {errors.visibleOn.message}
                  </FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.jobSubtypesId}
              >
                <FormLabel>JobType / Subtype</FormLabel>
                <MultiJobSubTypeSelect
                  register={register}
                  errors={errors}
                  onSelectedSubTypes={handleSubTypeSelect}
                />
                <FormHelperText>
                  Optional. Leave empty for asset-based sheets; otherwise pick
                  the job types/subtypes this sheet applies to.
                </FormHelperText>
              </FormControl>

              <FormControl>
                <RadioGroup>
                  <Switch
                    size="md"
                    colorScheme="Primary"
                    {...register("isMandatory")}
                  />
                  <span style={{ fontWeight: "bold", marginLeft: 8 }}>
                    Is Mandatory?
                  </span>
                </RadioGroup>
              </FormControl>
              <Button
                variant={"outline"}
                type="submit"
                w={"full"}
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

export default CreateMaintenanceSheet;
