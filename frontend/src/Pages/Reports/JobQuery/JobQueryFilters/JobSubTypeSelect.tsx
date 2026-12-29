import { FormControl, FormLabel, Flex, Select } from "@chakra-ui/react";
import { IJobSubType } from "../../../../interfaces/IJobSubType";
import { FormValidation } from "../../../Jobs/CreateJob/FormValidation";
type JobSubTypeSelectProps = FormValidation & {
  jobSubTypes: IJobSubType[];
};

const JobSubTypeSelect = ({ register, jobSubTypes }: JobSubTypeSelectProps) => {
  return (
    <FormControl w={"full"}>
      <FormLabel color={"grey"}>Job Subtype</FormLabel>
      <Flex direction="column" w={"auto"}>
        <Select {...register("jobSubTypeId")} placeholder="Select Job Subtype">
          {jobSubTypes?.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </Select>
      </Flex>
    </FormControl>
  );
};

export default JobSubTypeSelect;
