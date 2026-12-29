import {
  Flex,
  FormControl,
  FormLabel,
  Input,
  FormErrorMessage,
  Select,
  Button,
  HStack,
  Text,
  InputGroup,
  InputLeftElement,
  useDisclosure,
  Badge,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
} from "@chakra-ui/react";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IUser } from "../../../../../interfaces/IUser";
import useUserMutation from "../../../../../hooks/Settings/User/useUserMutation";
import { PhoneIcon } from "@chakra-ui/icons";
import useActivateUserMutation from "../../../../../hooks/Settings/User/useActivateUserMutation";
import { useRef } from "react";

const schema = z.object({
  initials: z.string().optional(),
  firstName: z
    .string()
    .min(3, { message: "First Name must be atleast 3 chars" }),
  lastName: z.string().min(3, { message: "Last Name must be atleast 3 chars" }),
  email: z.string().optional(),
  phone: z.string().optional(),
  userRoleId: z.number(),
});

export type FormUpdateValidation = z.infer<typeof schema>;

interface Props {
  user: IUser;
}

const UserDetails = ({ user }: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      initials: user?.initials || "",
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      phone: user?.phone || "",
      email: user?.email || "",
      userRoleId: user?.userRoleId,
    },
  });

  const updateUserMutation = useUserMutation(() => {
    reset;
  }, true);
  const activateMutation = useActivateUserMutation();

  const { isOpen, onOpen, onClose } = useDisclosure();

  const cancelRef = useRef<HTMLButtonElement>(null);

  const handleActivateUser = async () => {
    try {
      console.log("Activating user with ID:", user.id);
      await activateMutation.mutateAsync(user.id);
      onClose();
    } catch (error) {
      console.error("Error activating user:", error);
    }
  };

  const handleUpdateForm = async (data: FormUpdateValidation) => {
    try {
      const updatedUser: IUser = {
        ...user,
        initials: data.initials,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
      };
      await updateUserMutation.mutateAsync(updatedUser);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  return (
    <>
      <Flex w={"full"} flexDir={"column"}>
        <Flex
          w="full"
          justifyContent="space-between"
          alignItems="center"
          mb={6}
        >
          <Badge
            colorScheme={user.isActive ? "green" : "orange"}
            fontSize="sm"
            px={3}
            py={1}
            borderRadius="md"
          >
            {user.isActive ? "Active" : "Inactive"}
          </Badge>

          {!user.isActive && (
            <Button
              colorScheme="teal"
              onClick={onOpen}
              isLoading={activateMutation.isLoading}
              size={"md"}
              mt={4}
            >
              Activate User
            </Button>
          )}
        </Flex>
        {/* <FormControl
        mb={5}
        w={{
          base: "sm",
          lg: "lg",
        }}
      >
        <FormLabel>Initials</FormLabel>
        <Input
          {...register("initials")}
          className="FormControl"
          placeholder=""
          h={"48px"}
        />
      </FormControl> */}

        <FormControl
          mb={5}
          w={{
            base: "sm",
            lg: "lg",
          }}
          isInvalid={!!errors.firstName}
        >
          <RequiredFormLabel label={"First Name"} />
          <Input
            {...register("firstName")}
            className="FormControl"
            placeholder=""
            h={"48px"}
          />
          {errors.firstName && (
            <FormErrorMessage color="red">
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
          <RequiredFormLabel label={"Last Name"} />
          <Input
            {...register("lastName")}
            className="FormControl"
            placeholder=""
            h={"48px"}
          />
          {errors.lastName && (
            <FormErrorMessage color="red">
              {errors.lastName.message}
            </FormErrorMessage>
          )}
        </FormControl>

        <FormControl
          mb={5}
          w={{
            base: "sm",
            lg: "lg",
          }}
        >
          <FormLabel>Phone</FormLabel>
          {/* <Input
          {...register("phone")}
          className="FormControl"
          placeholder=""
          h={"48px"}
        /> */}
          <InputGroup>
            <InputLeftElement pointerEvents="none" pt={4}>
              <PhoneIcon color="gray.500" />
            </InputLeftElement>
            <Input
              type="tel"
              {...register("phone")}
              className="FormControl"
              placeholder="phone number"
              h={"48px"}
            />
          </InputGroup>
        </FormControl>

        <FormControl w={"lg"} mt={5}>
          <FormLabel>Email</FormLabel>
          <Input
            value={user?.email}
            disabled
            className="FormControl"
            h={"48px"}
          />
        </FormControl>
        {/* <FormControl w={"lg"} mt={5}>
        <FormLabel>Time Zone</FormLabel>
        <Select {...register("timeZone")} className="FormControl">
          <option value="">Select Time Zone</option>
          <option value="(UTC+00:00) Dublin, Edinburgh, Lisbon, London">
            (UTC+00:00) Dublin, Edinburgh, Lisbon, London
          </option>
          <option value=" (UTC-03:00) Cayenne, Fortaleza">
            (UTC-03:00) Cayenne, Fortaleza
          </option>
          <option value=" (UTC-03:00) City of Buenos Aires">
            (UTC-03:00) City of Buenos Aires
          </option>
        </Select>
      </FormControl> */}

        <FormControl w={"lg"} mt={5}>
          <FormLabel>Role</FormLabel>
          <Input
            value={user?.userRoleId === 1 ? "Admin" : "Engineer"}
            disabled
            className="FormControl"
            h={"48px"}
          />
        </FormControl>

        <HStack w={"full"}>
          <Button
            variant={"solid"}
            size={"md"}
            onClick={handleSubmit(handleUpdateForm)}
            mt={4}
          >
            Save changes
          </Button>
        </HStack>
      </Flex>
      <AlertDialog
        isOpen={isOpen}
        leastDestructiveRef={cancelRef}
        onClose={onClose}
        isCentered
      >
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader fontSize="lg" fontWeight="bold">
              Activate User
            </AlertDialogHeader>

            <AlertDialogBody>
              Are you sure you want to activate{" "}
              <strong>
                {user.firstName} {user.lastName}
              </strong>
              ?
              <Text mt={2} color="gray.500" fontSize="sm">
                The user will be activated and a welcome email containing their
                login details will be sent.
              </Text>
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={cancelRef} onClick={onClose}>
                Cancel
              </Button>

              <Button
                colorScheme="teal"
                onClick={handleActivateUser}
                ml={3}
                isLoading={activateMutation.isLoading}
                loadingText="Activating..."
              >
                Activate
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>
    </>
  );
};

export default UserDetails;

// {/* Update */}
// <Drawer
// onClose={editModal.onClose}
// isOpen={editModal.isOpen}
// size={{
//   base: "sm",
//   lg: "lg",
// }}
// >
// <UpdateUserDetails
//   onSubmit={handleUpdateForm}
//   initialOriginal={user ?? undefined}
// />
// </Drawer>

// {/* <Flex flexDir={"row"} w={"full"} h={"full"}>
//         <VStack justify={"center"}>
//           <UserRowSetting label="Initials" value={user?.initials || ""} />
//           <UserRowSetting
//             label="Full Name"
//             value={user?.firstName + " " + user?.lastName || ""}
//           />

//           <UserRowSetting label="Email" value={user?.email || ""} />
//           <UserRowSetting label="Phone" value={user?.phone || "-"} />
//           {/* <UserRowSetting label="TIME ZONE" value={"-"} /> */}

//         </VStack>
//       </Flex> */}

{
  /* <UserRowSetting
            label="Role"
            value={
              user?.userRoleId === 1
                ? "Admin"
                : user?.userRoleId === 5
                ? "Engineer"
                : "Dispatcher"
            }
          /> */
}

{
  /* <UpdateUserDetails
        onSubmit={handleUpdateForm}
        initialOriginal={user ?? undefined}
      /> */
}
