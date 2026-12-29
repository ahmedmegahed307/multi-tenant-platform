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
} from "@chakra-ui/react";
import { IJobClosingDelay } from "../../../interfaces/IJobClosingDelay";

const updateSchema = z.object({
  reason: z
    .string()
    .min(3, { message: "Reason must be at least 3 characters" }),
});
export type FormUpdateValidation = z.infer<typeof updateSchema>;

type UpdateJobClosingDelayFormProps = {
  onSubmit: (data: FormUpdateValidation) => void;
  defaultValue: IJobClosingDelay;
};

const UpdateJobClosingDelay = ({
  onSubmit,
  defaultValue,
}: UpdateJobClosingDelayFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      reason: defaultValue.reason,
    },
  });

  const handleFormSubmit = (data: FormUpdateValidation) => {
    //get all values from default value and update with new values
    const updatedData = { ...defaultValue, ...data };
    onSubmit(updatedData);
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
                Update Job Closing Delay
              </Heading>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Reason</FormLabel>
                <Input
                  className="FormControl"
                  placeholder=""
                  {...register("reason")}
                />
                {errors.reason && (
                  <Text color="red">{errors.reason.message}</Text>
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

export default UpdateJobClosingDelay;
