import { Select } from "chakra-react-select";
import useClient from "../../hooks/Settings/Client/useClient";
import IsLoading from "./IsLoading";
import IsError from "./IsError";
interface Props {
  onSelectedClient: (clientsId: number | undefined) => void;
}

const SingleClientSelect = ({ onSelectedClient }: Props) => {
  const { data: clientList, isLoading, isError } = useClient();
  const clientOptions = clientList?.map((client) => ({
    value: client.id,
    label: client.name,
  }));

  if (isLoading) return <IsLoading />;
  if (isError) return <IsError />;
  const handleClientChange = (selectedClient) => {
    onSelectedClient(selectedClient?.value);
  };
  return (
    <Select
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
    />
  );
};

export default SingleClientSelect;
