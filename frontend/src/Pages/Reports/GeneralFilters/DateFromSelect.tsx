import {
  FormControl,
  FormLabel,
  HStack,
  Input,
  Spacer,
} from "@chakra-ui/react";
import { Controller } from "react-hook-form";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IoCalendarOutline } from "react-icons/io5";
import { useRef } from "react";

interface Props {
  label?: string;
  control?: any; // from useForm
  errors?: any;
}

const DateFromSelect = ({ label = "Date From", control }: Props) => {
  const datePickerRef = useRef<any>(null);

  return (
    <FormControl width="full">
      <FormLabel color="grey">{label}</FormLabel>

      <HStack
        spacing={0}
        border="1px"
        borderColor="gray.200"
        borderRadius="6"
        pl={2}
        pr={3}
        onClick={() => datePickerRef.current?.setFocus()}
      >
        <Controller
          name="dateFrom"
          control={control}
          defaultValue={null}
          render={({ field }) => (
            <DatePicker
              {...field}
              selected={field.value ?? new Date()}
              onChange={(date) => field.onChange(date)}
              dateFormat="dd/MM/yyyy"
              placeholderText="Select Date"
              ref={datePickerRef}
              onKeyDown={(e) => e.preventDefault()}
              customInput={
                <Input
                  placeholder="Select Date"
                  padding="10px"
                  border="none"
                  fontSize="md"
                  readOnly
                  autoComplete="off"
                  _focus={{ border: "none", boxShadow: "none" }}
                />
              }
            />
          )}
        />
        <Spacer />
        <IoCalendarOutline size={20} color="teal" />
      </HStack>
    </FormControl>
  );
};

export default DateFromSelect;
