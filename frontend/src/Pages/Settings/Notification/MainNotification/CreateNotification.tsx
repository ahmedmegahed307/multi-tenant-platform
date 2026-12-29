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

const schema = z.object({
  message: z
    .string()
    .min(3, { message: "Message must be at least 3 characters" }),
  notificatioGroupId: z.string().nonempty(),
  type: z.string().nonempty(),
});

export type CreateNotificationValidation = z.infer<typeof schema>;
type Props = {
  onSubmit: (data: CreateNotificationValidation) => void;
  notificationGroupMockUp: any;
};

const CreateNotification = ({ onSubmit, notificationGroupMockUp }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateNotificationValidation>({
    resolver: zodResolver(schema),
  });
  const handleFormSubmit = (data: CreateNotificationValidation) => {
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
              Create Notification
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.message}
              >
                <RequiredFormLabel label={"Message"} />

                <Textarea
                  {...register("message")}
                  placeholder="Enter Description"
                />
                {errors.message && (
                  <FormErrorMessage>{errors.message.message}</FormErrorMessage>
                )}
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.notificatioGroupId}
              >
                <RequiredFormLabel label={"Notification Group"} />
                <Select
                  {...register("notificatioGroupId")}
                  placeholder="Select Group"
                >
                  {notificationGroupMockUp?.map((notificationGroup) => (
                    <option
                      key={notificationGroup.id}
                      value={notificationGroup.id}
                    >
                      {notificationGroup.name}
                    </option>
                  ))}
                </Select>
                {errors.notificatioGroupId && (
                  <FormErrorMessage>
                    {errors.notificatioGroupId.message}
                  </FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.notificatioGroupId}
              >
                <RequiredFormLabel label={"Notification Type"} />
                <Select {...register("type")} placeholder="Select Type">
                  <option key={"1"} value={"Urgent Message"}>
                    {"Urgent Message"}
                  </option>
                  <option key={"2"} value={"Update Message"}>
                    {"Update Message"}
                  </option>
                  <option key={"3"} value={"Information Message"}>
                    {"Information Message"}
                  </option>
                </Select>
                {errors.notificatioGroupId && (
                  <FormErrorMessage>
                    {errors.notificatioGroupId.message}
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

export default CreateNotification;
