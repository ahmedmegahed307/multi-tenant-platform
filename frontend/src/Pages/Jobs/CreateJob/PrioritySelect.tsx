import {
  FormControl,
  FormLabel,
  HStack,
  Tag,
  TagLabel,
  TagCloseButton,
  Spinner,
} from "@chakra-ui/react";
import { IPriority } from "../../../interfaces/IPriority";
import { useEffect, useState } from "react";
import { FormValidation } from "./FormValidation";

interface Props extends FormValidation {
  priorities: IPriority[];
  onPrioritySelect: (priority: IPriority | null) => void;
}

const PrioritySelect = ({
  register,
  errors,
  priorities,
  onPrioritySelect,
}: Props) => {
  const [selectedPriority, setSelectedPriority] = useState<IPriority | null>(
    null
  );

  const handlePriorityClick = (priority: IPriority) => {
    if (selectedPriority?.id === priority.id) {
      setSelectedPriority(null);
      onPrioritySelect(null);
    } else {
      setSelectedPriority(priority);
      onPrioritySelect(priority);
    }
  };

  useEffect(() => {
    const defaultPriority = priorities?.find((priority) => priority.id === 2);
    setSelectedPriority(defaultPriority);
    onPrioritySelect(defaultPriority);
  }, [priorities, onPrioritySelect]);

  if (!priorities) {
    return (
      <FormControl width={"full"}>
        <HStack>
          <FormLabel>Priority:</FormLabel>
          <Spinner
            size="md"
            thickness="4px"
            speed="0.65s"
            emptyColor="Neutral.300"
            color="Primary.700"
          />
        </HStack>
      </FormControl>
    );
  }

  return (
    <FormControl width={"full"}>
      <HStack spacing={3}>
        <FormLabel pt={2}>Priority:</FormLabel>

        {priorities?.map((priority) => (
          <Tag
            key={priority.id}
            size="lg"
            variant={selectedPriority?.id === priority.id ? "solid" : "outline"}
            colorScheme={
              selectedPriority?.id === priority.id ? "Primary" : "teal"
            }
            cursor="pointer"
            onClick={() => handlePriorityClick(priority)}
          >
            <TagLabel>{priority.priority}</TagLabel>
          </Tag>
        ))}
      </HStack>
    </FormControl>
  );
};

export default PrioritySelect;
