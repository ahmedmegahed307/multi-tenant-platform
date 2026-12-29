import {
  AbsoluteCenter,
  Button,
  Divider,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Textarea,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { IUser } from "../../../../../interfaces/IUser";
import { AssignTabModel } from "./AssignMain";
import { Select } from "chakra-react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HStack, Spacer } from "@chakra-ui/react";
import { IoCalendarOutline } from "react-icons/io5";
interface props {
  updateAssignModal: any;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (updatedAssignRecord: any) => void;
  updateAssignRecord: any;
  engineers: IUser[];
}

const UpdateAssign = ({
  updateAssignModal,
  updateAssignRecord,
  onUpdate,
  isOpen,
  onClose,
  engineers,
}: props) => {
  const [updateAssign, setUpdateAssign] = useState<AssignTabModel | undefined>(
    updateAssignRecord,
  );
  const [selectedLeadEngineerId, setSelectedLeadEngineerId] = useState(null);

  const handleAssignUpdate = () => {
    if (updateAssign) {
      const updatedWithAllProps = {
        ...updateAssign,
        id: updateAssign.id || uuidv4(),
        leadEngineerId: updateAssign?.leadEngineerId,
        engineerName: updateAssign?.engineerName,
        assistantEngineerId: updateAssign?.assistantEngineerId,
        assistantEngineersName: updateAssign?.assistantEngineersName,
        estimatedDuration:
          updateAssign.estimatedDuration ||
          updateAssignRecord.estimatedDuration,
      };

      onUpdate(updatedWithAllProps);
    }
    onClose();
    setUpdateAssign(undefined);
  };

  // lead engineer select
  const handleEngineerChange = (selectedEngineer) => {
    if (selectedEngineer != null) {
      setUpdateAssign((prev) => ({
        ...prev,
        leadEngineerId: selectedEngineer.value,
        engineerName: selectedEngineer.label,
      }));
    } else {
      // Handle case where no engineer is selected
      setUpdateAssign({
        ...updateAssign,
        leadEngineerId: null,
        engineerName: null,
      });
    }
  };

  const options = [
    ...(engineers?.map((engineer) => ({
      label: engineer.firstName + " " + engineer.lastName,
      value: engineer.id,
    })) || []),
  ];

  //assistant engineers selections
  // lead engineer selection
  const isFirefox = navigator.userAgent.toLowerCase().includes("firefox");

  const handleMultiEngineerChange = (selectedEngineers) => {
    //if lead engineer exist in selected engineers then remove it
    const selectedEngineersWithoutLeadEngineer = selectedEngineers.filter(
      (engineer) => engineer.value !== selectedLeadEngineerId,
    );

    if (selectedEngineersWithoutLeadEngineer) {
      setUpdateAssign({
        ...updateAssign,
        assistantEngineerId: selectedEngineersWithoutLeadEngineer.map(
          (engineer) => engineer.value,
        ),
        assistantEngineersName: selectedEngineersWithoutLeadEngineer.map(
          (engineer) => engineer.label,
        ),
      });
    }
  };

  const multiEngineersOptions = [
    ...(engineers
      ?.filter((a) => a.id != selectedLeadEngineerId)
      .map((engineer) => ({
        label: engineer.firstName + " " + engineer.lastName,
        value: engineer.id,
      })) || []),
  ];

  useEffect(() => {
    if (updateAssignRecord) {
      setUpdateAssign(updateAssignRecord);
    }
  }, [updateAssignRecord]);

  useEffect(() => {
    //lead engineer change
    if (updateAssign?.leadEngineerId) {
      setSelectedLeadEngineerId(updateAssign?.leadEngineerId);
    }
  }, [updateAssign?.leadEngineerId]);

  const datePickerRef = useRef<any>();

  return (
    <>
      <Drawer
        onClose={updateAssignModal.onClose}
        isOpen={updateAssignModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <DrawerOverlay />
        <DrawerContent px={10}>
          <DrawerCloseButton />
          <DrawerHeader></DrawerHeader>
          <DrawerBody>
            <AbsoluteCenter>
              <>
                <Heading size={"md"} mb={10}>
                  Assign & Schedule Job
                </Heading>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Lead Engineer</FormLabel>

                  <Select
                    useBasicStyles
                    defaultValue={
                      updateAssignRecord
                        ? options.find(
                            (engineer) =>
                              engineer.value ===
                              updateAssignRecord?.leadEngineerId,
                          )
                        : null
                    }
                    placeholder="Select Engineer"
                    selectedOptionColorScheme="Primary"
                    options={options}
                    onChange={handleEngineerChange}
                    isClearable={true}
                  />
                </FormControl>

                <FormControl mb={5}>
                  <FormLabel>Assistant Engineers</FormLabel>
                  <Select
                    defaultValue={multiEngineersOptions.filter((option) =>
                      updateAssign?.assistantEngineerId?.includes(option.value),
                    )}
                    useBasicStyles
                    placeholder="Select Engineer(s)"
                    isMulti
                    colorScheme="Primary"
                    options={multiEngineersOptions}
                    value={multiEngineersOptions.filter((engineer) =>
                      updateAssign?.assistantEngineerId?.includes(
                        engineer.value,
                      ),
                    )}
                    onChange={handleMultiEngineerChange}
                  />
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                  onClick={() => {
                    const inputElement =
                      document.getElementById("scheduleDateInput");
                    if (inputElement) {
                      inputElement.focus();
                      (inputElement as HTMLInputElement).showPicker &&
                        (inputElement as HTMLInputElement).showPicker(); // Show calendar if supported
                    }
                  }}
                >
                  <FormLabel>Schedule Date</FormLabel>
                  {isFirefox ? (
                    <>
                      <Input
                        type="date"
                        min="2000-01-01"
                        max="2030-12-31"
                        value={updateAssign?.scheduleDate?.split("T")[0] || ""}
                        onChange={(e) => {
                          setUpdateAssign({
                            ...updateAssign,
                            scheduleDate: `${e.target.value}T${
                              updateAssign?.scheduleDate?.split("T")[1] ||
                              "00:00"
                            }`,
                          });
                        }}
                      />
                      <Input
                        type="time"
                        value={
                          updateAssign?.scheduleDate?.split("T")[1] || "00:00"
                        }
                        onChange={(e) => {
                          setUpdateAssign({
                            ...updateAssign,
                            scheduleDate: `${
                              updateAssign?.scheduleDate?.split("T")[0]
                            }T${e.target.value}`,
                          });
                        }}
                      />
                    </>
                  ) : (
                    <HStack
                      spacing={0}
                      border="1px"
                      borderColor="gray.200"
                      borderRadius="6"
                      pl={2}
                      pr={3}
                      onClick={() => datePickerRef.current.setFocus()}
                    >
                      <DatePicker
                        ref={datePickerRef}
                        selected={
                          updateAssign?.scheduleDate
                            ? new Date(updateAssign.scheduleDate)
                            : null
                        }
                        onChange={(date: Date) => {
                          setUpdateAssign({
                            ...updateAssign,
                            scheduleDate: date.toISOString(),
                          });
                        }}
                        showTimeSelect
                        dateFormat="dd/MM/yyyy HH:mm"
                        timeFormat="HH:mm"
                        timeIntervals={15}
                        placeholderText="Select Date"
                        className="custom-datepicker"
                        onKeyDown={(e) => e.preventDefault()}
                        customInput={
                          <Input
                            placeholder="Select Date"
                            padding="10px"
                            border={"none"}
                            fontSize={"md"}
                            readOnly
                            autoComplete="off"
                            _focus={{ border: "none", boxShadow: "none" }}
                          />
                        }
                      />
                      <Spacer />
                      <IoCalendarOutline size={20} color="teal" />
                    </HStack>
                  )}
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Est. Duration (Minutes)</FormLabel>
                  <Input
                    onChange={(e) => {
                      const inputValue = e.target.value;
                      const numericValue = parseInt(inputValue);
                      if (!isNaN(numericValue) || inputValue === "") {
                        return setUpdateAssign({
                          ...updateAssign,
                          estimatedDuration: isNaN(numericValue)
                            ? null
                            : numericValue,
                        });
                      }
                    }}
                    onKeyPress={(e) => {
                      // Allow only numeric characters and certain control keys
                      const key = e.key;
                      const allowedKeys = [
                        "0",
                        "1",
                        "2",
                        "3",
                        "4",
                        "5",
                        "6",
                        "7",
                        "8",
                        "9",
                        "Backspace",
                        "Delete",
                        "Tab",
                        "Enter",
                        "ArrowLeft",
                        "ArrowRight",
                      ];
                      if (!allowedKeys.includes(key)) {
                        e.preventDefault();
                      }
                    }}
                    placeholder="Enter estimated duration in minutes"
                    defaultValue={
                      updateAssignRecord &&
                      updateAssignRecord!.estimatedDuration!
                    }
                  ></Input>
                </FormControl>
                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Tech Comments</FormLabel>

                  <Textarea
                    size={"md"}
                    variant="outline"
                    placeholder=""
                    defaultValue={updateAssignRecord?.commentsToTech}
                    onChange={(e) =>
                      setUpdateAssign({
                        ...updateAssign,
                        commentsToTech: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <Button onClick={handleAssignUpdate} w={"full"} my={10}>
                  Save
                </Button>
              </>
            </AbsoluteCenter>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default UpdateAssign;
