import { FormControl, FormLabel } from "@chakra-ui/form-control";
import RequiredFormLabel from "../../../GeneralComponents/RequiredFormLabel";
import {
  Button,
  Flex,
  HStack,
  Input,
  Spacer,
  Text,
  Textarea,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import useEngineer from "../../../../hooks/Settings/User/useEngineer";
import useUser from "../../../../hooks/Settings/User/useUser";
import MultiUserSelect from "../../../GeneralComponents/MultiUserSelect";
import MultiEngineerSelect from "../../../GeneralComponents/MultiEngineerSelect";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarOutline } from "react-icons/io5";
import { format } from "date-fns";
interface Props {
  startDateDefault: any;
  endDateDefault: any;
  selectedType: string;
  onEventSubmit: (event: any) => void;
  createEventModal: any;
}
const CreateRegularEvent = ({
  startDateDefault,
  endDateDefault,
  selectedType,
  onEventSubmit,
  createEventModal,
}: Props) => {
  const [event, setEvent] = useState({
    eventType: "",
    title: "",
    startDate: startDateDefault,
    endDate: endDateDefault,
    description: "",
    employeesId: "",
  });
  useEffect(() => {
    setEvent({ ...event, eventType: selectedType });
  }, [selectedType]);
  const [titleValidation, setTitleValidation] = useState(false);

  const handleEventSubmit = () => {
    if (event.title === "") {
      setTitleValidation(true);
      return;
    }
    onEventSubmit(event);
  };
  const startDatePickerRef = useRef<any>();
  const endDatePickerRef = useRef<any>();
  return (
    <>
      <FormControl mt={4}>
        <RequiredFormLabel label={"Title"} />
        <Input
          type="text"
          placeholder="Add Title"
          onChange={(e) => setEvent({ ...event, title: e.target.value })}
        />
      </FormControl>
      <Text color="red.500" fontSize="sm" fontWeight="bold">
        {titleValidation && "Title is required"}
      </Text>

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
            selected={event.startDate ? new Date(event.startDate) : null}
            onChange={(date: any) => {
              setEvent({ ...event, startDate: date });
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
          // defaultValue={format(startDateDefault, "dd/MM/yyyy HH:mm") ?? ""}
          defaultValue={format(startDateDefault, "yyyy-MM-dd'T'HH:mm") ?? ""}
          type="datetime-local"
          className="FormControl"
          placeholder="Start Date"
          onChange={(e) =>
            setEvent({ ...event, startDate: new Date(e.target.value) })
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
            selected={event.endDate ? new Date(event.endDate) : null}
            onChange={(date: any) => {
              setEvent({ ...event, endDate: date });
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
          defaultValue={format(endDateDefault - 1, "yyyy-MM-dd'T'HH:mm") ?? ""}
          type="datetime-local"
          className="FormControl"
          placeholder="End Date"
          onChange={(e) =>
            setEvent({ ...event, endDate: new Date(e.target.value) })
          }
        /> */}
      </FormControl>
      <FormControl mt={4}>
        <FormLabel>Description</FormLabel>
        <Textarea
          placeholder="Enter Description"
          size="md"
          onChange={(e) => setEvent({ ...event, description: e.target.value })}
        />
      </FormControl>
      {selectedType === "Meeting" ? (
        <FormControl mt={4}>
          <FormLabel>Attendees</FormLabel>
          <MultiUserSelect
            onSelectedUsers={(usersId) =>
              setEvent({ ...event, employeesId: usersId.join(",") })
            }
          />
        </FormControl>
      ) : (
        <FormControl mt={4}>
          <FormLabel>Engineers</FormLabel>
          <MultiEngineerSelect
            onSelectedEngineers={(engineersId) =>
              setEvent({ ...event, employeesId: engineersId.join(",") })
            }
          />
        </FormControl>
      )}
      <Flex justifyContent="flex-end" mt={8}>
        <Button colorScheme="teal" mr={2} onClick={handleEventSubmit}>
          Save
        </Button>
        <Button onClick={createEventModal.onClose}>Cancel</Button>
      </Flex>
    </>
  );
};

export default CreateRegularEvent;
