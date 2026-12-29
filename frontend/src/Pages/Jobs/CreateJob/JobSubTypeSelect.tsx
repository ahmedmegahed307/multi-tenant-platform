import {
  FormControl,
  FormLabel,
  Flex,
  //Select,
  FormErrorMessage,
} from "@chakra-ui/react";
import { IJobSubType } from "../../../interfaces/IJobSubType";
import { Select } from "chakra-react-select";
import { FormValidation } from "./FormValidation";
type JobSubTypeSelectProps = FormValidation & {
  jobSubTypes: IJobSubType[];
  setSelectedJobSubType: (jobSubType: number) => void;
};
const JobSubTypeSelect = ({
  register,
  errors,
  setSelectedJobSubType,
  jobSubTypes,
}: JobSubTypeSelectProps) => {
  const handleJobSubTypeChange = (selectedJobSubType) => {
    setSelectedJobSubType(selectedJobSubType.value);
  };

  const options = [
    { label: "Select JobType", value: 0 }, // Empty option
    ...(jobSubTypes?.map((subtype) => ({
      label: subtype.name,
      value: subtype.id,
    })) || []),
  ];
  return (
    <FormControl w={"full"}>
      <FormLabel>Job Subtype</FormLabel>

      <Select
        placeholder="Select Subtype"
        selectedOptionColorScheme="Primary"
        {...register("jobSubTypeId")}
        options={options}
        onChange={handleJobSubTypeChange}
      />
    </FormControl>
  );
};

export default JobSubTypeSelect;
