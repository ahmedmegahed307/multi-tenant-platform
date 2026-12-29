import { FormLabel } from "@chakra-ui/react";
interface Props {
  label: any;
}
const RequiredFormLabel = ({ label }: Props) => {
  return (
    <FormLabel>
      {label} <span style={{ color: "red" }}>*</span>
    </FormLabel>
  );
};

export default RequiredFormLabel;
