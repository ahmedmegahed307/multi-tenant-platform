import { FormControl, FormLabel, Flex, Select } from "@chakra-ui/react";
import { FormInterface } from "./FormInterface";
import { DateType } from "../../../statics/StaticData";

const DateTypeSelect = ({ register }: FormInterface) => {
  return (
    <FormControl width={"full"}>
      <FormLabel color={"grey"}>Date Type</FormLabel>
      <Flex direction="column" w={"auto"}>
        <Select {...register("dateType")}>
          <option value="">Select Date Type</option>
          {DateType.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </Flex>
    </FormControl>
  );
};

export default DateTypeSelect;
