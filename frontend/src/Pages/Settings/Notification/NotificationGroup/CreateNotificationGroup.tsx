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
  Textarea,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import MultiEngineerSelect from "../../../GeneralComponents/MultiEngineerSelect";

const schema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  engineersId: z.array(z.number()).optional(),
});

export type CreateNotificationGroupValidation = z.infer<typeof schema>;
type Props = {
  onSubmit: (data: CreateNotificationGroupValidation) => void;
};

const CreateNotificationGroup = ({ onSubmit }: Props) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateNotificationGroupValidation>({
    resolver: zodResolver(schema),
  });
  const handleFormSubmit = (data: CreateNotificationGroupValidation) => {
    onSubmit(data);
    //reset();
  };

  const handleEngineersSelect = (data: any) => {
    setValue("engineersId", data);
  };
  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} color={"teal"} pb={5}>
              Create Notification Group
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
                <RequiredFormLabel label={"Name"} />

                <Textarea
                  {...register("name")}
                  placeholder="Enter Description"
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
                <RequiredFormLabel label={"Associated Engineers"} />
                <MultiEngineerSelect
                  onSelectedEngineers={handleEngineersSelect}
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

export default CreateNotificationGroup;
