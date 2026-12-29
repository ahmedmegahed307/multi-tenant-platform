import { Select } from "chakra-react-select";
import IsLoading from "./IsLoading";
import IsError from "./IsError";
import useJobSubType from "../../hooks/Settings/JobSubType/useJobSubType";
interface Props {
  onSelectedSubTypes: (subtypesId: number[] | undefined) => void;
  register: any;
  errors: any;
  defaultSubTypesId?: number[];
}

const MultiJobSubTypeSelect = ({
  onSelectedSubTypes,
  register,
  defaultSubTypesId,
}: Props) => {
  const { data: subTypes, isLoading, isError } = useJobSubType();
  const subTypesOptions = subTypes?.map((subtype) => ({
    value: subtype.id,
    label: subtype?.jobType?.name + " / " + subtype.name,
  }));

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;

  const handleSubTypeChange = (selectedSubTypes) => {
    const subTypesId = selectedSubTypes.map((subtype) => subtype.value);
    onSelectedSubTypes(subTypesId);
  };
  return (
    <Select
      defaultValue={subTypesOptions.filter((option) =>
        defaultSubTypesId?.includes(option.value)
      )}
      useBasicStyles
      placeholder="Select Subtype(s)"
      isMulti
      {...register("jobSubtypesId")}
      colorScheme="Primary"
      options={subTypesOptions}
      onChange={handleSubTypeChange}
    />
  );
};

export default MultiJobSubTypeSelect;
