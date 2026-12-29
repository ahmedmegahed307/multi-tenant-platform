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
  Input,
  Select,
  Textarea,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import {
  INotification,
  INotificationGroup,
} from "../../../../interfaces/INotification";
import MultiEngineerSelect from "../../../GeneralComponents/MultiEngineerSelect";

const schema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  engineersId: z.array(z.number()).optional(),
});

export type UpdateNotificationGroupValidation = z.infer<typeof schema>;
type Props = {
  onSubmit: (data: UpdateNotificationGroupValidation) => void;
  defaultValue: INotificationGroup;
};

const UpdateNotificationGroup = ({ onSubmit, defaultValue }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateNotificationGroupValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultValue.name,
    },
  });

  const handleEngineersSelect = (data: any) => {
    setValue("engineersId", data);
  };
  const handleFormSubmit = (data: UpdateNotificationGroupValidation) => {
    onSubmit(data);
    //reset();
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} color={"teal"} pb={5}>
              Update Notification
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
                  defaultEngineersId={defaultValue.engineersId}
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

export default UpdateNotificationGroup;
