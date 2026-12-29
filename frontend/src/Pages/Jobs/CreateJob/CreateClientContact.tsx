import {
  Button,
  FormControl,
  FormLabel,
  Input,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Select,
  Text,
} from "@chakra-ui/react";
import React, { useState } from "react";
import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";
import useCreateContact from "../../../hooks/Settings/Client/Contact/useCreateContact";

interface Props {
  createClientContactModal: any;
  selectedClientId: number;
}

const CreateClientContact = ({
  createClientContactModal,
  selectedClientId,
}: Props) => {
  const [clientContact, setClientContact] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    contactType: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    contactType: "",
  });

  const createContactQuery = useCreateContact(() => {
    createClientContactModal.onClose();
  });

  const handleValidation = () => {
    const newErrors = { name: "", email: "", phoneNumber: "", contactType: "" };

    // Name validation
    if (!clientContact.name) {
      newErrors.name = "Name is required.";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!clientContact.email) {
      newErrors.email = "Email is required.";
    } else if (!emailRegex.test(clientContact.email)) {
      newErrors.email = "Invalid email format.";
    }

    // Phone number validation
    if (!clientContact.phoneNumber) {
      newErrors.phoneNumber = "Phone number is required.";
    } else if (
      clientContact.phoneNumber.length < 8 ||
      clientContact.phoneNumber.length > 12
    ) {
      newErrors.phoneNumber = "Phone number must be between 8 and 12 digits.";
    }

    setErrors(newErrors);

    // Return true if no errors
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const handleSubmit = () => {
    if (!handleValidation()) {
      return;
    }

    createContactQuery.mutateAsync({
      name: clientContact?.name,
      email: clientContact?.email,
      phone: clientContact?.phoneNumber,
      contactType: clientContact?.contactType,
      clientId: selectedClientId,
    });

    setClientContact({
      name: "",
      email: "",
      phoneNumber: "",
      contactType: "",
    });

    setErrors({
      name: "",
      email: "",
      phoneNumber: "",
      contactType: "",
    });
  };

  return (
    <Modal
      isOpen={createClientContactModal.isOpen}
      onClose={createClientContactModal.onClose}
    >
      <ModalOverlay />
      <ModalContent>
        <ModalHeader color={"teal"}>Create Client Contact</ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <FormControl>
            <RequiredFormLabel label={"Name"} />
            <Input
              onChange={(e) => {
                setClientContact({ ...clientContact, name: e.target.value });
              }}
            />
            {errors.name && (
              <Text color="red.500" fontSize={"sm"} fontWeight={"bold"}>
                {errors.name}
              </Text>
            )}
          </FormControl>
          <FormControl mt={2}>
            <RequiredFormLabel label={"Email"} />
            <Input
              type="email"
              onChange={(e) => {
                setClientContact({ ...clientContact, email: e.target.value });
              }}
            />
            {errors.email && (
              <Text color="red.500" fontSize={"sm"} fontWeight={"bold"}>
                {errors.email}
              </Text>
            )}
          </FormControl>
          <FormControl mt={2}>
            <RequiredFormLabel label="Phone Number"></RequiredFormLabel>
            <Input
              type="number"
              placeholder="Enter phone number"
              onChange={(e) => {
                setClientContact({
                  ...clientContact,
                  phoneNumber: e.target.value,
                });
              }}
            />
            {errors.phoneNumber && (
              <Text color="red.500" fontSize={"sm"} fontWeight={"bold"}>
                {errors.phoneNumber}
              </Text>
            )}
          </FormControl>
        </ModalBody>

        <ModalFooter>
          <Button onClick={handleSubmit} colorScheme="blue" mr={3}>
            Save
          </Button>
          <Button onClick={createClientContactModal.onClose}>Cancel</Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default CreateClientContact;
