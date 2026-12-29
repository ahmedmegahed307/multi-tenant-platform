import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FormControl,
  FormLabel,
  Input,
  Text,
  Button,
  Heading,
  AbsoluteCenter,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Select,
  FormErrorMessage,
} from "@chakra-ui/react";
import { IJobSubType } from "../../../interfaces/IJobSubType";
import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";
import { IJobType } from "../../../interfaces/IJobType";

const updateSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Resolution must be at least 3 characters" }),
  jobTypeId: z.string().nonempty({ message: "Please select a Job Type" }),
});

export type FormUpdateValidation = z.infer<typeof updateSchema>;

type UpdateJobSubTypeFormProps = {
  onSubmit: (data: FormUpdateValidation) => void;
  defaultValue: IJobSubType;
  jobTypeList: IJobType[];
};

const UpdateJobSubType = ({
  onSubmit,
  jobTypeList,
  defaultValue,
}: UpdateJobSubTypeFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      name: defaultValue.name,
      jobTypeId: defaultValue.jobTypeId.toString(),
    },
  });

  const handleFormSubmit = (data: FormUpdateValidation) => {
    // Check if another subtype with the same name and jobTypeId exists
    const isDuplicate = jobTypeList.some((jobType) =>
      jobType.jobSubTypes?.some(
        (subType) =>
          subType.id !== defaultValue.id && // Exclude the current subtype
          subType.name.toLowerCase() === data.name.toLowerCase() &&
          subType.jobTypeId === Number(data.jobTypeId)
      )
    );

    if (isDuplicate) {
      setError("name", {
        type: "manual",
        message: "A Job Subtype with this name and Job Type already exists",
      });
      return;
    }

    onSubmit(data);
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter pl={5}>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <Heading size={"md"} color={"teal"} mb={10}>
                Update Job Subtype
              </Heading>
              <FormControl mb={5} w={{ base: "sm", lg: "lg" }}>
                <FormLabel>Name</FormLabel>
                <Input
                  className="FormControl"
                  placeholder=""
                  {...register("name")}
                />
                {errors.name && <Text color="red">{errors.name.message}</Text>}
              </FormControl>

              <FormControl
                mb={5}
                w={{ base: "sm", lg: "lg" }}
                isInvalid={!!errors.jobTypeId}
              >
                <RequiredFormLabel label={"Job Type"}></RequiredFormLabel>
                <Select {...register("jobTypeId")} placeholder="Select JobType">
                  {jobTypeList?.map((jobType) => (
                    <option key={jobType.id} value={jobType.id}>
                      {jobType.name}
                    </option>
                  ))}
                </Select>
                {errors.jobTypeId && (
                  <FormErrorMessage color="red">
                    {errors.jobTypeId.message}
                  </FormErrorMessage>
                )}
              </FormControl>

              <Button type="submit" w={"full"} my={10}>
                Update
              </Button>
            </form>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateJobSubType;
