import {
  HStack,
  Input,
  Select,
  Spacer,
  Text,
  Textarea,
  useBreakpointValue,
} from "@chakra-ui/react";
import { ReactNode, useRef, useState } from "react";
import useClient from "../../../hooks/Settings/Client/useClient";
import useJobType from "../../../hooks/Settings/JobType/useJobType";
import useJobSubType from "../../../hooks/Settings/JobSubType/useJobSubType";
import useEngineer from "../../../hooks/Settings/User/useEngineer";
import useGetContactsByClientId from "../../../hooks/Settings/Client/Contact/useGetContactsByClientId";
import { IClient } from "../../../interfaces/IClient";
import { IJobType } from "../../../interfaces/IJobType";
import { IJobSubType } from "../../../interfaces/IJobSubType";
import { IContact } from "../../../interfaces/IContact";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarOutline } from "react-icons/io5";
import { format, parse } from "date-fns";
import { formatDateToIrishDate } from "../../../utilities/formatDateToIrishDate";
import moment from "moment-timezone";
import useJobClosingDelay from "../../../hooks/Settings/JobClosingDelay/useJobClosingDelay";
import { IJobClosingDelay } from "../../../interfaces/IJobClosingDelay";
interface SettingRowProps {
  label: string;
  value: string | number;
  identifyer?: string | number;
  additionalIdentifyer?: number;
  icon?: ReactNode;
  editingMode?: boolean;
  onChange?: (value) => void;
  onChangeClient?: (value) => void;
}

const JobRowSetting = ({
  label,
  value,
  identifyer,
  additionalIdentifyer,
  icon,
  editingMode,
  onChange,
  onChangeClient,
}: SettingRowProps) => {
  const labelWidth = useBreakpointValue({ base: "40%", md: "20%", lg: "40%" });
  return (
    <>
      <HStack w={"full"}>
        <HStack w={labelWidth}>
          {icon}
          <Text textAlign={"start"} color={"#8D8D8D"} ml={2}>
            {label}
          </Text>
        </HStack>
        {!editingMode ? (
          <Text
            w={"60%"}
            fontSize={{ base: "sm", md: "13px" }}
            align={"start"}
            color={"Neural.700"}
            fontWeight={600}
            fontStyle={"normal"}
          >
            {value}
          </Text>
        ) : (
          <RenderElement
            value={value}
            identifyer={identifyer}
            additionalIdentifyer={additionalIdentifyer}
            label={label}
            onChange={onChange}
            onChangeClient={onChangeClient}
          />
        )}
      </HStack>
    </>
  );
};

export default JobRowSetting;

//edit mode
interface Props {
  value: string | number;
  label: string;
  onChange?: (value) => void;
  onChangeClient?: (value) => void;
  identifyer?: string | number;
  additionalIdentifyer?: number;
}
const RenderElement = ({
  label,
  onChange,
  onChangeClient,
  identifyer,
  additionalIdentifyer,
}: Props) => {
  const { data: clients, isLoading: clientLoading } = useClient(
    label === "Client" ? true : false,
  );
  const datePickerRef = useRef<any>();
  const [scheduleDate, setScheduleDate] = useState<string>(
    identifyer ? identifyer.toString() : "",
  );
  const { data: closingDelays, isLoading: closingDelaysLoading } =
    useJobClosingDelay(label === "Job Closing Delay");

  const { data: jobTypes, isLoading: jobTypeLoading } = useJobType(
    label === "Job type" ? true : false,
  );
  const { data: subTypes, isLoading: subTypesLoading } = useJobSubType(
    label === "Subtype" ? true : false,
  );
  const { data: contacts, isLoading: contactsLoading } =
    useGetContactsByClientId(additionalIdentifyer, !!additionalIdentifyer);
  if (!clientLoading && label === "Client") {
    return (
      <Select
        defaultValue={identifyer}
        placeholder="Select a client"
        onChange={(e) => {
          onChange(parseInt(e.target.value));
          onChangeClient(parseInt(e.target.value));
        }}
      >
        {clients &&
          clients.map((client: IClient) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
      </Select>
    );
  }

  if (!jobTypeLoading && label === "Job type") {
    return (
      <Select
        defaultValue={identifyer}
        placeholder="Select jobtype"
        onChange={(e) => onChange(parseInt(e.target.value))}
      >
        {jobTypes &&
          jobTypes.map((type: IJobType) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
      </Select>
    );
  }

  if (!subTypesLoading && label === "Subtype") {
    return (
      <Select
        defaultValue={identifyer}
        placeholder="Select jobSubtype"
        onChange={(e) => onChange(parseInt(e.target.value))}
      >
        {subTypes &&
          subTypes.map((type: IJobSubType) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
      </Select>
    );
  }

  if (!contactsLoading && label === "Contact") {
    return (
      <Select
        defaultValue={identifyer}
        placeholder="Select contact"
        onChange={(e) => onChange(parseInt(e.target.value))}
      >
        {contacts &&
          contacts.map((type: IContact) => (
            <option key={type.id} value={type.id}>
              {type.name} | {type.email} | {type.email}
            </option>
          ))}
      </Select>
    );
  }
  if (label === "Job Closing Delay") {
    return (
      <Select
        defaultValue={identifyer ?? ""}
        placeholder="Select closing delay reason"
        isDisabled={closingDelaysLoading}
        onChange={(e) =>
          onChange?.(e.target.value ? Number(e.target.value) : null)
        }
      >
        {closingDelays?.map((delay: IJobClosingDelay) => (
          <option key={delay.id} value={delay.id}>
            {delay.reason}
          </option>
        ))}
      </Select>
    );
  }
  if (label === "Tech Comments") {
    return (
      <Textarea
        placeholder="Technician comments here ..."
        rows={3}
        cols={10}
        defaultValue={identifyer}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  if (label === "Priority") {
    return (
      <Select
        defaultValue={identifyer}
        placeholder="Select Priority"
        onChange={(e) => onChange(parseInt(e.target.value))}
      >
        <option value="1">Low</option>
        <option value="2">Medium</option>
        <option value="3">High</option>
        <option value="4">None</option>
      </Select>
    );
  }

  if (label === "Schedule date") {
    return (
      // <Input
      //   type="datetime-local"
      //   defaultValue={identifyer}
      //   onChange={(e) => onChange(e.target.value)}
      // />

      <HStack
        spacing={0}
        border="1px"
        borderColor="gray.200"
        borderRadius="6"
        pl={2}
        w={"full"}
        pr={3}
        onClick={() => datePickerRef.current.setFocus()}
      >
        <DatePicker
          ref={datePickerRef}
          selected={
            !scheduleDate
              ? null
              : typeof scheduleDate === "string"
                ? parse(
                    formatDateToIrishDate(scheduleDate),
                    "dd/MM/yyyy HH:mm",
                    new Date(),
                  )
                : scheduleDate
          }
          onChange={(date: any) => {
            setScheduleDate(date);
            onChange(
              moment
                .tz(moment(date).format("YYYY-MM-DDTHH:mm:ss"), "Europe/Dublin")
                .toISOString(),
            );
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
    );
  }

  if (label === "Est. duration") {
    return (
      <Input
        placeholder="Estimated duration end here ..."
        type="number"
        defaultValue={identifyer}
        onChange={(e) => onChange(parseInt(e.target.value))}
      />
    );
  }
  if (label === "Customer PO") {
    return (
      <Input
        placeholder="Enter customer PO. i.e. PO12345"
        defaultValue={identifyer}
        onChange={(e) => onChange(e.target.value)}
      />
    );
  }

  return <></>;
};
