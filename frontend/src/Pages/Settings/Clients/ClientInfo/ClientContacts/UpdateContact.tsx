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
} from "@chakra-ui/react";
import { IContact } from "../../../../../interfaces/IContact";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";

const schema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters" }),
  email: z.string().email({ message: "Invalid email" }),
  phoneNumber: z.string().nonempty({ message: "Phone number is required" }),
  siteId: z.string().optional(),
});

export type UpdateContactValidation = z.infer<typeof schema>;
type ContactFormProps = {
  onSubmit: (data: UpdateContactValidation) => void;
  defaultValue: IContact | undefined;
};

const UpdateContact = ({ defaultValue, onSubmit }: ContactFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateContactValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: defaultValue?.name || undefined,
      email: defaultValue?.email || undefined,
      phoneNumber: defaultValue?.phone || undefined,
    },
  });
  const handleFormSubmit = (data: UpdateContactValidation) => {
    onSubmit(data);
  };

  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} pb={5} color={"teal"}>
              Update Contact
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
                <RequiredFormLabel label="Name"></RequiredFormLabel>
                <Input
                  {...register("name")}
                  placeholder="Enter name"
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
                isInvalid={!!errors.email}
              >
                <RequiredFormLabel label="Email"></RequiredFormLabel>
                <Input {...register("email")} placeholder="Enter email" />
                {errors.email && (
                  <FormErrorMessage>{errors.email.message}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.phoneNumber}
              >
                <RequiredFormLabel label="Phone Number"></RequiredFormLabel>
                <Input
                  type="number"
                  {...register("phoneNumber")}
                  placeholder="Enter phone number"
                />
                {errors.phoneNumber && (
                  <FormErrorMessage>
                    {errors.phoneNumber.message}
                  </FormErrorMessage>
                )}
              </FormControl>

              <Button type="submit" w={"full"} my={10}>
                Update Contact
              </Button>
            </form>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateContact;
