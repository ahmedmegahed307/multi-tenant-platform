import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalCloseButton,
  ModalBody,
  FormControl,
  Input,
  ModalFooter,
  Button,
  FormErrorMessage,
  Select,
  RadioGroup,
  Switch,
  HStack,
  FormLabel,
  Textarea,
} from "@chakra-ui/react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { useEffect, useState } from "react";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import { EMSFieldType } from "../../../../../enums/EMSFieldType";
interface CreateFieldProps {
  createModal: any;
  onSubmit: (event: CreateFieldValidation) => void;
}

const schema = z.object({
  name: z.string().nonempty({ message: "Field Name is required" }),

  msFieldTypeId: z.string().nonempty({ message: "Field Type is required" }),
  isRequired: z.boolean().optional(),
  initalValues: z.array(z.string()).optional(),
  description: z.string().optional(),
});

export type CreateFieldValidation = z.infer<typeof schema>;
const CreateField = ({ createModal, onSubmit }: CreateFieldProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<CreateFieldValidation>({
    resolver: zodResolver(schema),
  });
  const handleFormSubmit = (data: CreateFieldValidation) => {
    if (parseInt(data.msFieldTypeId) !== EMSFieldType.Dropdown) {
      data.initalValues = [];
    }
    onSubmit(data);
    reset();
    setSelectedType("");
    setDropdownOptions([]);
    setNewOption("");
    setInitialValueList([]);
  };
  const [selectedType, setSelectedType] = useState("");

  const [dropdownOptions, setDropdownOptions] = useState<string[]>([]);
  const [newOption, setNewOption] = useState<string>("");
  const [initialValueList, setInitialValueList] = useState<string[]>([]);

  const handleAddOption = () => {
    if (newOption.trim() !== "") {
      const updatedOptions = [...dropdownOptions, newOption];
      setDropdownOptions(updatedOptions);
      setNewOption("");
      setInitialValueList([...initialValueList, newOption]);
    }
  };

  const handleRemoveOption = (option: string) => {
    const updatedOptions = dropdownOptions.filter((item) => item !== option);
    setDropdownOptions(updatedOptions);
    setInitialValueList(initialValueList.filter((item) => item !== option));
  };
  useEffect(() => {
    setValue("initalValues", initialValueList);
  }, [initialValueList]);
  return (
    <>
      <Modal isOpen={createModal.isOpen} onClose={createModal.onClose}>
        <ModalOverlay />
        <ModalContent minH={300}>
          <ModalCloseButton />
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <ModalBody pb={6}>
              <FormControl mt={4} isInvalid={!!errors.name}>
                <RequiredFormLabel label={"Field Name"} />
                <Input
                  type="text"
                  placeholder="Add Name"
                  {...register("name")}
                />
                {errors.name && (
                  <FormErrorMessage color="red">
                    {errors.name.message}
                  </FormErrorMessage>
                )}
              </FormControl>

              <FormControl mt={4}>
                <FormLabel>Description</FormLabel>
                <Textarea
                  placeholder="Add description"
                  {...register("description")}
                />
              </FormControl>

              <FormControl mt={4} isInvalid={!!errors.msFieldTypeId}>
                <RequiredFormLabel label={"Field Type"} />
                <Select
                  {...register("msFieldTypeId")}
                  onChange={(e) => setSelectedType(e.target.value)}
                >
                  <option value={EMSFieldType.Header}>Header</option>
                  <option value={EMSFieldType.Subheader}>Subheader</option>
                  <option value={EMSFieldType.Textbox}>Textbox</option>
                  <option value={EMSFieldType.Dropdown}>Dropdown</option>
                  <option value={EMSFieldType.Checkbox}>Checkbox</option>
                </Select>
                {errors.msFieldTypeId && (
                  <FormErrorMessage color="red">
                    {errors.msFieldTypeId.message}
                  </FormErrorMessage>
                )}
              </FormControl>

              {selectedType === "4" && (
                <>
                  <FormControl mt={4}>
                    <RequiredFormLabel label={"Options"} />
                    <Select
                      value={initialValueList[initialValueList.length - 1]}
                      onChange={(e) =>
                        setInitialValueList(
                          Array.from(
                            e.target.selectedOptions,
                            (option) => option.value
                          )
                        )
                      }
                    >
                      <option>Select Option</option>
                      {dropdownOptions.map((option, index) => (
                        <option key={index} value={option}>
                          {option}
                        </option>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl mt={8}>
                    <HStack>
                      <Input
                        type="text"
                        placeholder="add Option"
                        value={newOption}
                        onChange={(e) => setNewOption(e.target.value)}
                      />
                      <Button colorScheme="teal" onClick={handleAddOption}>
                        <span
                          style={{
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                          }}
                        >
                          +
                        </span>
                      </Button>
                      <Button
                        color="gray"
                        bg={"gray.200"}
                        onClick={() =>
                          handleRemoveOption(
                            initialValueList[initialValueList.length - 1]
                          )
                        }
                      >
                        <span
                          style={{
                            fontSize: "1.5rem",
                            fontWeight: "bold",
                          }}
                        >
                          -
                        </span>
                      </Button>
                    </HStack>
                  </FormControl>
                </>
              )}

              {selectedType !== "1" &&
                selectedType !== "2" &&
                selectedType !== "" && (
                  <FormControl mt={8}>
                    <RadioGroup>
                      <Switch
                        size="md"
                        colorScheme="Primary"
                        {...register("isRequired")}
                      >
                        Required
                      </Switch>
                    </RadioGroup>
                  </FormControl>
                )}
            </ModalBody>

            <ModalFooter mt={10}>
              <Button type="submit" colorScheme="teal" mr={3}>
                Save
              </Button>
              <Button onClick={createModal.onClose}>Cancel</Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
    </>
  );
};

export default CreateField;
