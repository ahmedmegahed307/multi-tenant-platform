import {
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  Flex,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Grid,
  HStack,
  Heading,
  Input,
  Select,
  Spinner,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { Link, useParams } from "react-router-dom";
import { z } from "zod";
import FieldList from "./Field/FieldList";
import { useEffect, useState } from "react";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import MultiJobSubTypeSelect from "../../../GeneralComponents/MultiJobSubTypeSelect";
import useGetMSById from "../../../../hooks/Settings/MaintenanceSheet/useGetMSById";
import IsLoading from "../../../GeneralComponents/IsLoading";
import IsError from "../../../GeneralComponents/IsError";
import { IMaintenanceSheet } from "../../../../interfaces/IMaintenanceSheet";
import useMaintenanceSheetMutation from "../../../../hooks/Settings/MaintenanceSheet/useMaintenanceSheetMutation";
import useAuthStore from "../../../../store/AuthStore";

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

export type UpdateMaintenanceSheet = z.infer<typeof schema>;
const UpdateMaintenanceSheet = () => {
  const { id } = useParams();
  const { user } = useAuthStore();
  const {
    data: maintenanceSheet,
    isLoading,
    isError,
  } = useGetMSById(parseInt(id));

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<UpdateMaintenanceSheet>({
    resolver: zodResolver(schema),
  });

  useEffect(() => {
    setValue("name", maintenanceSheet?.name);
    setValue("visibleOn", maintenanceSheet?.visibleOn as any);
    setValue("isMandatory", maintenanceSheet?.isMandatory);
    setValue("description", maintenanceSheet?.description);
  }, [maintenanceSheet, setValue]);

  const msMutation = useMaintenanceSheetMutation(() => {}, true, false);
  const handleFormSubmit = (data: UpdateMaintenanceSheet) => {
    const updatedMaintenanceSheet: IMaintenanceSheet = {
      id: parseInt(id),
      jobSubTypesId: data.jobSubtypesId ?? maintenanceSheet?.jobSubTypesId,
      isActive: true,
      name: data.name ?? maintenanceSheet?.name,
      description: data.description,
      isMandatory: isReq ?? maintenanceSheet?.isMandatory,
      visibleOn: data.visibleOn ?? maintenanceSheet?.visibleOn,
      companyId: user?.companyId,
    };
    msMutation.mutateAsync(updatedMaintenanceSheet);
  };
  const handleSubTypeSelect = (data: any) => {
    setValue("jobSubtypesId", data);
  };

  const updateModal = useDisclosure();
  const deleteModal = useDisclosure();
  const createModal = useDisclosure();
  const [isReq, setIsReq] = useState<boolean>();
  if (isLoading) {
    return <IsLoading />;
  }
  if (isError) {
    return <IsError />;
  }

  return (
    <>
      <Card mr={12} mb={5} p={10} pb={20} borderRadius={8} boxShadow={"none"}>
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <Grid
            templateColumns={[
              "repeat(1, 1fr)",
              "repeat(1, 2fr)",
              "repeat(1, 2fr)",
              "2fr 2fr 1fr",
            ]}
            gridColumnGap={5}
            gridRowGap={5}
            px={5}
            position={"relative"}
          >
            <FormControl
              isInvalid={!!errors.name}
              fontWeight={"bold"}
              color={"black"}
            >
              <RequiredFormLabel label="Title" />
              <Input
                {...register("name")}
                className="FormControl"
                placeholder=""
              />
              {errors.name && (
                <FormErrorMessage color="red">
                  {errors.name.message}
                </FormErrorMessage>
              )}
            </FormControl>

            <FormControl fontWeight={"bold"} color={"black"}>
              <FormLabel>Description</FormLabel>
              <Input
                {...register("description")}
                className="FormControl"
                placeholder=""
              />
            </FormControl>
            <FormControl
              display="flex"
              alignItems="center"
              fontWeight={"bold"}
              color={"black"}
              mt={4}
            >
              <Checkbox
                defaultChecked={maintenanceSheet?.isMandatory}
                onChange={(e) => {
                  setIsReq(e.target.checked);
                }}
                size="lg"
                colorScheme="Primary"
              />
              <FormLabel mb="0" ml="10px">
                Mandatory
              </FormLabel>
            </FormControl>
            <FormControl
              isInvalid={!!errors.visibleOn}
              fontWeight={"bold"}
              color={"black"}
            >
              <RequiredFormLabel label="Visible On" />
              <Select {...register("visibleOn")}>
                <option value="Before Travel">Before Travel</option>
                <option value="Before Work">Before Work</option>
                <option value="During Work">During Work</option>
                <option value="On Close">On Close</option>
              </Select>
              {errors.visibleOn && (
                <FormErrorMessage color="red">
                  {errors.visibleOn.message}
                </FormErrorMessage>
              )}
            </FormControl>

            <FormControl>
              <FormLabel>JobType / Subtype</FormLabel>
              <MultiJobSubTypeSelect
                defaultSubTypesId={maintenanceSheet?.jobSubTypesId}
                register={register}
                errors={errors}
                onSelectedSubTypes={handleSubTypeSelect}
              />
            </FormControl>

            <Box position={"absolute"} bottom={-20} right={0}>
              <Link to="/globalSettings/maintenanceSheet">
                <Button variant={"outline"} float={"right"} size={"md"}>
                  Cancel
                </Button>
              </Link>
              <Button
                variant={"outline"}
                type="submit"
                mr={2}
                float={"right"}
                size={"md"}
              >
                Save
              </Button>
            </Box>
          </Grid>
        </form>
        <br />

        <br />
        <br />
        <br />
        <Divider borderColor="gray.300" borderWidth="1px" />

        <FieldList
          msFields={
            maintenanceSheet.msFields.filter(
              (a) => a.isActive && a.msFieldTypeId != 8
            ) ?? []
          }
          msId={parseInt(id)}
          updateModal={updateModal}
          deleteModal={deleteModal}
          createModal={createModal}
        />
      </Card>
    </>
  );
};

export default UpdateMaintenanceSheet;
