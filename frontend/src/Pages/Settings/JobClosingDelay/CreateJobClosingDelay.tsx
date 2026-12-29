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
  reason: z
    .string()
    .min(3, { message: "Reason must be at least 3 characters" }),
});
export type FormCreateValidation = z.infer<typeof schema>;

type JobClosingDelayFormProps = {
  onSubmit: (data: FormCreateValidation) => void;
};

const CreateJobClosingDelay = ({ onSubmit }: JobClosingDelayFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormCreateValidation>({
    resolver: zodResolver(schema),
  });

  const handleFormSubmit = (data: FormCreateValidation) => {
    onSubmit(data);
    reset();
  };
  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter pl={5}>
            <Heading size={"md"} color={"teal"} mb={10}>
              Create Job Closing Delay
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.reason}
              >
                <RequiredFormLabel label={" Reason  "}></RequiredFormLabel>
                <Input
                  {...register("reason")}
                  className="FormControl"
                  placeholder="Enter reason"
                />
                {errors.reason && (
                  <FormErrorMessage color="red">
                    {errors.reason.message}
                  </FormErrorMessage>
                )}
              </FormControl>

              <Button type="submit" w={"full"} my={10}>
                Submit
              </Button>
            </form>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default CreateJobClosingDelay;
