import { FormControl, FormLabel } from "@chakra-ui/form-control";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import {
  Button,
  Flex,
  Input,
  Textarea,
  Text,
  Spacer,
  HStack,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import MultiUserSelect from "../../../GeneralComponents/MultiUserSelect";
import MultiEngineerSelect from "../../../GeneralComponents/MultiEngineerSelect";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarOutline } from "react-icons/io5";
import { format } from "date-fns";
interface Props {
  onEventSubmit: (event: any) => void;
  updateEventModal: any;
  eventToUpdate: any;
}
const UpdateRegularEvent = ({
  eventToUpdate,
  onEventSubmit,
  updateEventModal,
}: Props) => {
  const [currentEvent, setCurrentEvent] = useState<any>(eventToUpdate);
  useEffect(() => {
    setCurrentEvent(eventToUpdate);
  }, [eventToUpdate]);

  const [titleValidation, setTitleValidation] = useState(false);

  const handleEventSubmit = () => {
    if (currentEvent.title === "") {
      setTitleValidation(true);
      return;
    }
    // const formattedStartDate = currentEvent.startDate
    // ? format(new Date(currentEvent.startDate), "yyyy-MM-dd'T'HH:mm:ss")
    // : null;
    // format event start date and end date as above
    const formattedStartDate = currentEvent.startDate
      ? format(new Date(currentEvent.startDate), "yyyy-MM-dd'T'HH:mm:ss")
      : null;
    const formattedEndDate = currentEvent.endDate
      ? format(new Date(currentEvent.endDate), "yyyy-MM-dd'T'HH:mm:ss")
      : null;
    const formattedEvent = {
      ...currentEvent,
      startDate: formattedStartDate,
      endDate: formattedEndDate,
    };

    onEventSubmit(formattedEvent);
  };
  const startDatePickerRef = useRef<any>();
  const endDatePickerRef = useRef<any>();
  return (
    <>
      <FormControl mt={4}>
        <RequiredFormLabel label={"Title"} />
        <Input
          defaultValue={currentEvent.title ?? ""}
          type="text"
          placeholder="Add Title"
          onChange={(e) =>
            setCurrentEvent({ ...currentEvent, title: e.target.value })
          }
        />
        <Text color="red.500" fontSize="sm" fontWeight="bold">
          {titleValidation && "Title is required"}
        </Text>
      </FormControl>
      <FormControl mt={4}>
        <RequiredFormLabel label={"Start Date"} />

        <HStack
          spacing={0}
          border="1px"
          borderColor="gray.200"
          borderRadius="6"
          pl={2}
          pr={3}
          onClick={() => startDatePickerRef.current.setFocus()}
        >
          <DatePicker
            ref={startDatePickerRef}
            selected={
              currentEvent.startDate ? new Date(currentEvent.startDate) : null
            }
            onChange={(date: any) => {
              setCurrentEvent({ ...currentEvent, startDate: date });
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
        {/* <Input
          defaultValue={
            format(new Date(currentEvent.startDate), "yyyy-MM-dd'T'HH:mm") ?? ""
          }
          type="datetime-local"
          className="FormControl"
          placeholder="Start Date"
          onChange={(e) =>
            setCurrentEvent({ ...currentEvent, startDate: e.target.value })
          }
        /> */}
      </FormControl>
      <FormControl mt={4}>
        <RequiredFormLabel label={"End Date"} />

        <HStack
          spacing={0}
          border="1px"
          borderColor="gray.200"
          borderRadius="6"
          pl={2}
          pr={3}
          onClick={() => endDatePickerRef.current.setFocus()}
        >
          <DatePicker
            ref={endDatePickerRef}
            selected={
              currentEvent.endDate ? new Date(currentEvent.endDate) : null
            }
            onChange={(date: any) => {
              setCurrentEvent({ ...currentEvent, endDate: date });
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
        {/* <Input
          defaultValue={
            format(new Date(currentEvent.endDate), "yyyy-MM-dd'T'HH:mm") ?? ""
          }
          type="datetime-local"
          className="FormControl"
          placeholder="End Date"
          onChange={(e) =>
            setCurrentEvent({ ...currentEvent, endDate: e.target.value })
          }
        /> */}
      </FormControl>
      <FormControl mt={4}>
        <FormLabel>Description</FormLabel>
        <Textarea
          defaultValue={currentEvent.description ?? ""}
          placeholder="Enter Description"
          size="md"
          onChange={(e) =>
            setCurrentEvent({ ...currentEvent, description: e.target.value })
          }
        />
      </FormControl>
      {currentEvent.eventType === "Meeting" ? (
        <FormControl mt={4}>
          <FormLabel>Attendees</FormLabel>
          <MultiUserSelect
            onSelectedUsers={(usersId) => {
              setCurrentEvent({
                ...currentEvent,
                employeesId:
                  usersId.length > 0
                    ? usersId.join(",")
                    : currentEvent.employeesId,
              });
            }}
            defaultUsersId={currentEvent?.employees?.map((user) => user.id)}
          />
        </FormControl>
      ) : (
        <FormControl mt={4}>
          <FormLabel>Engineers</FormLabel>
          <MultiEngineerSelect
            onSelectedEngineers={(engineersId) => {
              setCurrentEvent({
                ...currentEvent,
                employeesId:
                  engineersId.length > 0
                    ? engineersId.join(",")
                    : currentEvent.employeesId,
              });
            }}
            defaultEngineersId={currentEvent?.employees?.map(
              (engineer) => engineer.id,
            )}
          />
        </FormControl>
      )}
      <Flex justifyContent="flex-end" mt={8}>
        <Button colorScheme="teal" mr={2} onClick={handleEventSubmit}>
          Save
        </Button>
        <Button onClick={updateEventModal.onClose}>Cancel</Button>
      </Flex>
    </>
  );
};

export default UpdateRegularEvent;
