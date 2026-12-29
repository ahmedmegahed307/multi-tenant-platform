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

const schema = z.object({
  title: z.string().min(3, { message: "Title must be at least 3 character" }),
  description: z
    .string()
    .min(3, { message: "Description must be at least 3 character" }),
  goal: z.string().min(3, { message: "Goal must be at least 3 character" }),
});

export type CreateAIReportValidation = z.infer<typeof schema>;
type UserFormProps = {
  onSubmit: (data: CreateAIReportValidation) => void;
};

const CreateAIReport = ({ onSubmit }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateAIReportValidation>({
    resolver: zodResolver(schema),
  });
  const handleFormSubmit = (data: CreateAIReportValidation) => {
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
              Create AI Report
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

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.goal}
              >
                <RequiredFormLabel label={"Goal"} />{" "}
                <Input {...register("goal")} placeholder="Enter Goal" />
                {errors.goal && (
                  <FormErrorMessage>{errors.goal.message}</FormErrorMessage>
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

export default CreateAIReport;
