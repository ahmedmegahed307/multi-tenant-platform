import { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Tag,
  TagLabel,
  TagCloseButton,
  Text,
  Wrap,
  WrapItem,
  useToast,
} from "@chakra-ui/react";
import { AddIcon } from "@chakra-ui/icons";

interface Props {
  linkedJobExternalIds: number[];
  onChange: (ids: number[]) => void;
}

const LinkedJobs = ({ linkedJobExternalIds, onChange }: Props) => {
  const [jobId, setJobId] = useState("");
  const toast = useToast();

  const addJob = () => {
    const id = Number(jobId.trim());

    if (!Number.isSafeInteger(id) || id <= 0) {
      toast({
        title: "Please enter a valid Job ID",
        status: "error",
        position: "top",
        duration: 3000,
      });
      return;
    }

    if (linkedJobExternalIds.includes(id)) {
      toast({
        title: "Job already added",
        status: "warning",
        position: "top",
        duration: 3000,
      });
      return;
    }

    onChange([...linkedJobExternalIds, id]);
    setJobId("");
  };

  const removeJob = (id: number) => {
    onChange(linkedJobExternalIds.filter((x) => x !== id));
  };

  return (
    <Box py={4}>
      <FormControl>
        <HStack>
          <Input
            type="number"
            min={1}
            step={1}
            placeholder="Enter Job ID"
            value={jobId}
            onChange={(e) => setJobId(e.target.value)}
          />

          <Button
            leftIcon={<AddIcon />}
            m={2}
            variant="outline"
            size="md"
            onClick={addJob}
          >
            Add
          </Button>
        </HStack>
      </FormControl>

      <Box mt={4}>
        {linkedJobExternalIds.length === 0 ? (
          <Text color="gray.500">No linked jobs added.</Text>
        ) : (
          <Wrap spacing={2}>
            {linkedJobExternalIds.map((id) => (
              <WrapItem key={id}>
                <Tag size="lg" colorScheme="Primary" borderRadius="md">
                  <TagLabel>Job #{id}</TagLabel>

                  <TagCloseButton onClick={() => removeJob(id)} />
                </Tag>
              </WrapItem>
            ))}
          </Wrap>
        )}
      </Box>
    </Box>
  );
};

export default LinkedJobs;
