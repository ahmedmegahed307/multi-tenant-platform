import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AbsoluteCenter,
  Button,
  Checkbox,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  Text,
  FormLabel,
  Heading,
  Input,
  Select,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";
import { Form } from "react-router-dom";

const schema = z.object({
  firstName: z
    .string()
    .min(3, { message: "First Name must be at least 3 characters" }),
  lastName: z
    .string()
    .min(3, { message: "Last Name must be at least 3 characters" }),
  email: z.string().email({ message: "Invalid email" }),
  phoneNumber: z.string().optional(),
  role: z.enum(["1", "3"], {
    errorMap: () => ({
      message: "Role is required",
    }),
  }),
  activateNow: z.boolean(),
});

export type CreateUserValidation = z.infer<typeof schema>;
type UserFormProps = {
  onSubmit: (data: CreateUserValidation) => void;
};

const CreateUser = ({ onSubmit }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateUserValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      activateNow: true,
    },
  });
  const handleFormSubmit = (data: CreateUserValidation) => {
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
            <Heading size={"md"} pb={5} color={"teal"}>
              Create User
            </Heading>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.firstName}
              >
                <RequiredFormLabel label={"First Name"} />{" "}
                <Input
                  {...register("firstName")}
                  placeholder="Enter First Name"
                  autoFocus
                />
                {errors.firstName && (
                  <FormErrorMessage>
                    {errors.firstName.message}
                  </FormErrorMessage>
                )}
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.lastName}
              >
                <RequiredFormLabel label={"Last Name"} />{" "}
                <Input
                  {...register("lastName")}
                  placeholder="Enter Last Name"
                />
                {errors.lastName && (
                  <FormErrorMessage>{errors.lastName.message}</FormErrorMessage>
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
                <RequiredFormLabel label={"Email"} />{" "}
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
              >
                <FormLabel>Phone Number</FormLabel>
                <Input
                  type="number"
                  {...register("phoneNumber")}
                  placeholder="Enter phone number"
                />
              </FormControl>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={!!errors.role}
              >
                <RequiredFormLabel label={"Role"} />{" "}
                <Select {...register("role")} placeholder="Select role">
                  <option value="1">Admin</option>
                  <option value="3">Engineer</option>
                </Select>
                {errors.role && (
                  <FormErrorMessage>{errors.role.message}</FormErrorMessage>
                )}
              </FormControl>
              <FormControl mb={5}>
                <Checkbox {...register("activateNow")} colorScheme="teal">
                  Activate User Now
                </Checkbox>

                <Text fontSize="sm" color="gray.500" mt={2}>
                  If unchecked, the user will be created as inactive and will
                  not receive a welcome email. You can activate them later from
                  User Details page.
                </Text>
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

export default CreateUser;
