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
  HStack,
  Input,
  Spacer,
  Textarea,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { IUser } from "../../../../../interfaces/IUser";
import { AssignTabModel } from "./AssignMain";
import { Select } from "chakra-react-select";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { CalendarIcon } from "@chakra-ui/icons";
import { IoCalendarNumber, IoCalendarOutline } from "react-icons/io5";

interface props {
  createAssignModal: any;
  addAssignRecord: (newRecord: any) => void;
  engineers: IUser[];
}
const CreateAssign = ({
  createAssignModal,
  addAssignRecord,
  engineers,
}: props) => {
  const [createAssign, setCreateAssign] = useState<AssignTabModel>({
    id: uuidv4(),
    estimatedDuration: null,
    scheduleDate: "",
    commentsToTech: "",
    assistantEngineerId: [],
    assistantEngineersName: [],
  });

  const handleAssignCreate = () => {
    addAssignRecord(createAssign);
    createAssignModal.onClose();
    setCreateAssign({
      id: uuidv4(),
      estimatedDuration: 0,
      scheduleDate: "",
      commentsToTech: "",
    });
  };

  // lead engineer selection
  const [selectedLeadEngineerId, setSelectedLeadEngineerId] = useState(null);
  useEffect(() => {
    //lead enginner change
    if (createAssign.leadEngineerId) {
      setSelectedLeadEngineerId(createAssign.leadEngineerId);
    }
  }, [createAssign.leadEngineerId]);

  const handleEngineerChange = (selectedEngineer) => {
    if (selectedEngineer) {
      setCreateAssign({
        ...createAssign,
        leadEngineerId: selectedEngineer.value,
        engineerName: selectedEngineer.label,
        id: uuidv4(),
      });
    } else {
      // Handle case where no engineer is selected
      setCreateAssign({
        ...createAssign,
        leadEngineerId: null,
        engineerName: "",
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

  const handleMultiEngineerChange = (selectedEngineers) => {
    //if lead engineer exist in selected engineers then remove it
    const selectedEngineersWithoutLeadEngineer = selectedEngineers.filter(
      (engineer) => engineer.value !== selectedLeadEngineerId,
    );

    if (selectedEngineersWithoutLeadEngineer) {
      setCreateAssign({
        ...createAssign,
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
  const isFirefox = navigator.userAgent.toLowerCase().includes("firefox");
  const datePickerRef = useRef<any>();

  return (
    <>
      <Drawer
        onClose={() => {
          createAssignModal.onClose();
          setCreateAssign({
            scheduleDate: "",
          });
        }}
        isOpen={createAssignModal.isOpen}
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
                    placeholder="Select Engineer"
                    selectedOptionColorScheme="Primary"
                    options={options}
                    onChange={handleEngineerChange}
                    isClearable={true}
                  />
                </FormControl>
                <FormControl mb={5}>
                  <FormLabel> Assistant Engineers</FormLabel>
                  <Select
                    useBasicStyles
                    placeholder="Select Engineer(s)"
                    isMulti
                    colorScheme="Primary"
                    options={multiEngineersOptions}
                    value={multiEngineersOptions.filter((engineer) =>
                      createAssign.assistantEngineerId?.includes(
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
                        value={createAssign.scheduleDate.split("T")[0]}
                        onChange={(e) => {
                          setCreateAssign({
                            ...createAssign,
                            scheduleDate: `${e.target.value}T${
                              createAssign.scheduleDate.split("T")[1] || "00:00"
                            }`,
                          });
                        }}
                      />
                      <Input
                        type="time"
                        value={
                          createAssign.scheduleDate.split("T")[1] || "00:00"
                        }
                        onChange={(e) => {
                          setCreateAssign({
                            ...createAssign,
                            scheduleDate: `${
                              createAssign.scheduleDate.split("T")[0]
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
                        selected={
                          createAssign.scheduleDate
                            ? new Date(createAssign.scheduleDate)
                            : null
                        }
                        onChange={(date: any) => {
                          setCreateAssign({
                            ...createAssign,
                            scheduleDate: date.toISOString(),
                          });
                        }}
                        showTimeSelect
                        dateFormat="dd/MM/yyyy HH:mm" // Changed to numeric format
                        timeFormat="HH:mm"
                        timeIntervals={15}
                        placeholderText="Select Date"
                        className="custom-datepicker"
                        ref={datePickerRef}
                        onKeyDown={(e) => e.preventDefault()}
                        customInput={
                          <Input
                            placeholder="Select Date"
                            padding="10px"
                            border={"none"}
                            fontSize={"md"}
                            autoComplete="off"
                            _focus={{ border: "none", boxShadow: "none" }}
                          />
                        }
                      />
                      <Spacer />
                      <IoCalendarOutline size={20} color="teal" />
                    </HStack>
                    // <Input
                    //   id="scheduleDateInput"
                    //   type="datetime-local"
                    //   className="FormControl"
                    //   placeholder="Select Schedule Date"
                    //   min="2000-01-01T00:00" // Prevents dates before 2000
                    //   max="2030-12-31T23:59" // Prevents dates beyond 2030
                    //   value={createAssign.scheduleDate} // Ensures controlled input
                    //   onInput={(e) => {
                    //     const input = e.target as HTMLInputElement;
                    //     let value = input.value;

                    //     let year = value.split("-")[0];

                    //     // Allow user modifications before enforcing the range
                    //     if (year.length > 4) {
                    //       year = year.slice(0, 4);
                    //     }

                    //     // Convert to number safely
                    //     const yearNum = parseInt(year);

                    //     // Apply validation only when the user finishes inputting
                    //     if (yearNum < 2000 || yearNum > 2030) {
                    //       return; // Allow user to edit freely before enforcing the range
                    //     }

                    //     // Update the input field value only if it's valid
                    //     input.value = year + value.slice(4);
                    //   }}
                    //   onBlur={(e) => {
                    //     // Enforce the valid range when user finishes typing
                    //     const input = e.target as HTMLInputElement;
                    //     let value = input.value;
                    //     let year = value.split("-")[0];

                    //     // Convert to number safely
                    //     let yearNum = parseInt(year);

                    //     // Auto-correct only when the user leaves the field
                    //     if (yearNum < 2000) {
                    //       year = "2000";
                    //     } else if (yearNum > 2030) {
                    //       year = "2030";
                    //     }

                    //     // Update both input field and state correctly
                    //     const correctedDate = year + value.slice(4);
                    //     input.value = correctedDate;

                    //     setCreateAssign({
                    //       ...createAssign,
                    //       scheduleDate: correctedDate, // Updates state with correct value
                    //     });
                    //   }}
                    //   onChange={(e) => {
                    //     setCreateAssign({
                    //       ...createAssign,
                    //       scheduleDate: e.target.value,
                    //     });
                    //   }}
                    // />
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
                        return setCreateAssign({
                          ...createAssign,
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
                    value={createAssign && createAssign!.estimatedDuration!}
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
                    placeholder="Enter comments to tech"
                    value={createAssign?.commentsToTech}
                    onChange={(e) =>
                      setCreateAssign({
                        ...createAssign,
                        commentsToTech: e.target.value,
                      })
                    }
                  />
                </FormControl>

                <Button onClick={handleAssignCreate} w={"full"} my={10}>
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

export default CreateAssign;
