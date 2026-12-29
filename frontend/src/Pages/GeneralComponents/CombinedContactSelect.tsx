import { useEffect, useState } from "react";
import { Select } from "chakra-react-select";
import { IContact } from "../../interfaces/IContact";
import { FormValidation } from "../Jobs/CreateJob/FormValidation";
import { EJoyrideClassNames } from "../../enums/EJoyrideClassNames";
interface Props extends FormValidation {
  contacts: IContact[];
  selectedClientId: string;
  selectedSiteId: string;
  setSelectedContactId: (contactId: number) => void;
}
const CombinedContactSelect = ({
  errors,
  register,
  setSelectedContactId,
  contacts,
  selectedClientId,
  selectedSiteId,
}: Props) => {
  const [resetDropdown, setResetDropdown] = useState(false);

  useEffect(() => {
    // When selectedClientId or selectedSiteId changes, reset the dropdown
    setResetDropdown(true);
  }, [selectedClientId, selectedSiteId]);
  const options = [
    { label: "Select Contact", value: 0 },
    ...(contacts?.map((contact) => ({
      label: contact?.name + " || " + contact?.email + " || " + contact?.phone,
      value: contact.id,
    })) || []),
  ];
  const handleContactChange = (selectedContact) => {
    setSelectedContactId(selectedContact.value);
  };

  return (
    <Select
      className={EJoyrideClassNames.JOYRIDE_CONTACT_DROPDOWN}
      size={{
        base: "md",
        md: "md",
        lg: "lg",
      }}
      placeholder="Select Contact"
      useBasicStyles
      selectedOptionColorScheme="Primary"
      {...register("contactId")}
      options={options}
      onChange={handleContactChange}
      sx={{ backgroundColor: "red" }}
    />
  );
};

export default CombinedContactSelect;
