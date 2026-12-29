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
import { set } from "date-fns";
import { FieldTypes } from "../../../../../statics/StaticData";
import { IMSField } from "../../../../../interfaces/IMaintenanceSheet";
import { EMSFieldType } from "../../../../../enums/EMSFieldType";
import { m } from "framer-motion";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
interface UpdateFieldProps {
  updateModal: any;
  onSubmit: (event: UpdateFieldValidation) => void;
  originalField: IMSField;
}

const schema = z.object({
  id: z.string().optional(),
  name: z.string().nonempty({ message: "Field Name is required" }),
  msFieldTypeId: z.string().nonempty({ message: "Field Type is required" }),
  isRequired: z.boolean().optional(),
  initialValue: z.array(z.string()).optional(),
  description: z.string().optional(),
});

export type UpdateFieldValidation = z.infer<typeof schema>;
const UpdateField = ({
  updateModal,
  onSubmit,
  originalField,
}: UpdateFieldProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting, isValid },
  } = useForm<UpdateFieldValidation>({
    resolver: zodResolver(schema),
  });
  const [selectedType, setSelectedType] = useState<string>(
    originalField?.msFieldTypeId.toString()
  );
  const handleFormSubmit = (data: UpdateFieldValidation) => {
    try {
      if (parseInt(data.msFieldTypeId) !== EMSFieldType.Dropdown) {
        data.initialValue = [];
      }
      setValue("isRequired", data?.isRequired ?? originalField?.isRequired);
      onSubmit(data);
      reset();
    } catch (e) {}
  };

  const [newOption, setNewOption] = useState<string>("");
  const [initialValueList, setInitialValueList] = useState<string[]>(
    originalField?.initialValue ? originalField?.initialValue?.split(",") : []
  );

  const [dropdownOptions, setDropdownOptions] = useState<(string | null)[]>([]);
  useEffect(() => {
    if (originalField) {
      setSelectedType(originalField?.msFieldTypeId.toString());
      setInitialValueList(originalField?.initialValue?.split(",") || []);

      setDropdownOptions(originalField?.initialValue?.split(",") || []);
    }
  }, [originalField?.msFieldTypeId, originalField?.initialValue]);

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

  // get default values
  useEffect(() => {
    setValue("name", originalField?.name);
    // setValue("msFieldTypeId", originalField?.msFieldTypeId.toString());
    setValue("isRequired", originalField?.isRequired);
    setValue("description", originalField?.description);
    setValue("initialValue", initialValueList);
  }, [setValue, originalField, initialValueList]);

  return (
    <>
      <Modal isOpen={updateModal.isOpen} onClose={updateModal.onClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalCloseButton />
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <ModalBody pb={6}>
              <FormControl mt={4} isInvalid={!!errors.name}>
                <RequiredFormLabel label={"Name"} />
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
                  value={selectedType}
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

            <ModalFooter>
              <Button type="submit" colorScheme="teal" mr={3}>
                Save
              </Button>
              <Button onClick={updateModal.onClose}>Cancel</Button>
            </ModalFooter>
          </form>
        </ModalContent>
      </Modal>
    </>
  );
};

export default UpdateField;
