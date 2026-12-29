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
  Heading,
  Input,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";
import IAIReport from "../../../interfaces/IAIReport";

const schema = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 character" }),
  description: z
    .string()
    .min(3, { message: "Description must be at least 3 character" }),
});

export type UpdateAIReportValidation = z.infer<typeof schema>;
type UserFormProps = {
  onSubmit: (data: UpdateAIReportValidation) => void;
  defaultValue: IAIReport;
};

const UpdateAIReport = ({ onSubmit, defaultValue }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateAIReportValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: defaultValue.title,
      description: defaultValue.description,
    },
  });
  const handleFormSubmit = (data: UpdateAIReportValidation) => {
    onSubmit(data);
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} color={"teal"} pb={5}>
              Update AI Report
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.title}
              >
                <RequiredFormLabel label={"Title"} />
                <Input
                  {...register("title")}
                  placeholder="Enter Title"
                  autoFocus
                />
                {errors.title && (
                  <FormErrorMessage>{errors.title.message}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.description}
              >
                <RequiredFormLabel label={"Description"} />{" "}
                <Input
                  {...register("description")}
                  placeholder="Enter Description"
                />
                {errors.description && (
                  <FormErrorMessage>
                    {errors.description.message}
                  </FormErrorMessage>
                )}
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

export default UpdateAIReport;
