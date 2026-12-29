import { FormControl, FormLabel, Flex, Select } from "@chakra-ui/react";
import { Status } from "../../../../statics/StaticData";
import { FormInterface } from "../../GeneralFilters/FormInterface";

const StatusSelect = ({ register }: FormInterface) => {
  return (
    <FormControl w={"full"}>
      <FormLabel color={"grey"}>Status</FormLabel>
      <Flex direction="column" w={"auto"}>
        <Select {...register("jobStatusId")} placeholder="Select Status">
          {Status.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </Flex>
    </FormControl>
  );
};

export default StatusSelect;
