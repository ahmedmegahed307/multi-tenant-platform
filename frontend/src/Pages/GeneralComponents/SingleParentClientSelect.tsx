import { Select } from "chakra-react-select";
import useClient from "../../hooks/Settings/Client/useClient";
import IsLoading from "./IsLoading";
import IsError from "./IsError";
interface Props {
  onSelectedClient: (clientsId: number | undefined) => void;
  defaultParentClientId?: number;
}

const SingleParentClientSelect = ({
  onSelectedClient,
  defaultParentClientId,
}: Props) => {
  const { data: clientList, isLoading, isError } = useClient();
  console.log("defaultClientId", clientList);
  const defaultClient = clientList?.find(
    (option) => option.id === defaultParentClientId,
  );
  const clientOptions = clientList
    ?.filter((item) => item.parentClientId == null)
    .map((item) => ({
      value: item.id,
      label: item.name,
    }));
  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;
  const handleClientChange = (selectedClient) => {
    console.log("selectedClient", selectedClient);

    onSelectedClient(selectedClient?.value);
  };
  console.log("defaultClient", defaultClient);
  return (
    <Select
      isClearable
      useBasicStyles
      styles={{
        control: (provided) => ({
          ...provided,
          border: 0,
          outline: "1px solid white",
        }),
      }}
      placeholder="Select Client"
      colorScheme="Primary"
      options={clientOptions}
      onChange={handleClientChange}
      defaultValue={
        defaultClient
          ? { value: defaultClient.id, label: defaultClient.name }
          : undefined
      }
    />
  );
};

export default SingleParentClientSelect;
