import {
  Button,
  Flex,
  FormControl,
  FormErrorMessage,
  HStack,
  Input,
  useToast,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { changePassword } from "../../../../../services/userService";
import { IUser } from "../../../../../interfaces/IUser";

interface props {
  user: IUser;
}

const schema = z.object({
  currentPassword: z
    .string()
    .min(1, "Current Password is required"),
  newPassword: z
    .string()
    .min(5, "Password is required and must be at least 5 characters"),
  confirmPassword: z
    .string()
    .min(5, "Password is required and must be at least 5 characters"),
});

export type ChangePasswordSchema = z.infer<typeof schema>;

const UpdatePassword = ({ user }: props) => {
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ChangePasswordSchema>({
    resolver: zodResolver(schema),
  });

  const handleUpdateForm = async (data: ChangePasswordSchema) => {
    if (data.newPassword === data.confirmPassword) {
      try {
        await changePassword(
          user.email,
          data.currentPassword,
          data.newPassword,
          user.companyId
        );
        reset();

        toast({
          title: "Success",
          description: "Password has been changed successfully!",
          status: "success",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
      } catch (error) {
        toast({
          title: "Error",
          description: error?.response?.data?.Message || error.message,
          status: "error",
          duration: 10000,
          position: "top",
          isClosable: true,
        });
      }
    } else {
      toast({
        title: "Error",
        description: "New Password and Confirm New Password should be same",
        status: "error",
        duration: 10000,
        position: "top",
        isClosable: true,
      });
      return;
    }
  };

  return (
    <form onSubmit={handleSubmit(handleUpdateForm)}>
      <Flex w={"full"} flexDir="column">
        <FormControl
          mb={5}
          w={{
            base: "sm",
            lg: "lg",
          }}
          isInvalid={!!errors.currentPassword}
        >
          <RequiredFormLabel label={"Current Password"} />
          <Input
            {...register("currentPassword")}
            type="password"
            className="FormControl"
            placeholder=""
            h={"48px"}
          />
          {errors.currentPassword && (
            <FormErrorMessage color="red">
              {errors.currentPassword.message}
            </FormErrorMessage>
          )}
        </FormControl>

        <FormControl
          mb={5}
          w={{
            base: "sm",
            lg: "lg",
          }}
          isInvalid={!!errors.newPassword}
        >
          <RequiredFormLabel label={"New Password"} />
          <Input
            {...register("newPassword")}
            type="password"
            className="FormControl"
            placeholder=""
            h={"48px"}
          />
          {errors.newPassword && (
            <FormErrorMessage color="red">
              {errors.newPassword.message}
            </FormErrorMessage>
          )}
        </FormControl>

        <FormControl
          mb={5}
          w={{
            base: "sm",
            lg: "lg",
          }}
          isInvalid={!!errors.confirmPassword}
        >
          <RequiredFormLabel label={"Confirm New Password"} />
          <Input
            {...register("confirmPassword")}
            type="password"
            className="FormControl"
            placeholder=""
            h={"48px"}
          />
          {errors.confirmPassword && (
            <FormErrorMessage color="red">
              {errors.confirmPassword.message}
            </FormErrorMessage>
          )}
        </FormControl>
      </Flex>

      <HStack w={"full"}>
        <Button variant={"solid"} size={"md"} type={"submit"} mt={4}>
          Change password
        </Button>
      </HStack>
    </form>
  );
};

export default UpdatePassword;
