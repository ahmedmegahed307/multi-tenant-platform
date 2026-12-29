import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  Button,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  VStack,
} from "@chakra-ui/react";

import ISLA from "../../../../interfaces/ISLA";

const priorities = ["High", "Medium", "Low", "None"] as const;

const priorityTargets: Record<string, number> = {
  High: 1,
  Medium: 24,
  Low: 40,
  None: 0,
};

const priorityLabels: Record<string, string> = {
  High: "High",
  Medium: "Medium",
  Low: "Low",
  None: "None",
};

const schema = z
  .object({
    priority: z.enum(priorities),
    hours: z.coerce.number().min(0, "Hours cannot be negative"),
  })
  .refine((data) => data.priority === "None" || data.hours > 0, {
    message: "Hours must be greater than 0",
    path: ["hours"],
  });

export type FormCreateValidation = z.infer<typeof schema>;

interface SLAFormProps {
  onSubmit: (data: FormCreateValidation) => Promise<void>;
  existingSLAs: ISLA[];
}

const CreateSLA = ({ onSubmit, existingSLAs }: SLAFormProps) => {
  // Exclude already created priorities
  const availablePriorities = useMemo(() => {
    const existing = new Set(existingSLAs.map((sla) => sla.priority));

    return priorities.filter((priority) => !existing.has(priority));
  }, [existingSLAs]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormCreateValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      priority: availablePriorities[0],
      hours: priorityTargets[availablePriorities[0]] ?? 0,
    },
  });

  const selectedPriority = watch("priority");

  useEffect(() => {
    if (
      availablePriorities.length > 0 &&
      !availablePriorities.includes(selectedPriority)
    ) {
      setValue("priority", availablePriorities[0]);
    }
  }, [availablePriorities, selectedPriority, setValue]);

  useEffect(() => {
    if (selectedPriority) {
      setValue("hours", priorityTargets[selectedPriority]);
    }
  }, [selectedPriority, setValue]);

  const handleFormSubmit = async (data: FormCreateValidation) => {
    await onSubmit(data);
    reset();
  };

  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerHeader>Create SLA</DrawerHeader>

        <DrawerBody>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <VStack spacing={5} align="stretch">
              {/* Priority */}
              <FormControl isInvalid={!!errors.priority}>
                <FormLabel>Priority</FormLabel>

                <Select {...register("priority")}>
                  {availablePriorities.map((priority) => (
                    <option key={priority} value={priority}>
                      {priorityLabels[priority]}
                    </option>
                  ))}
                </Select>

                <FormErrorMessage>{errors.priority?.message}</FormErrorMessage>
              </FormControl>

              {/* Custom Hours */}
              <FormControl
                isInvalid={!!errors.hours}
                isDisabled={selectedPriority === "None"}
              >
                <FormLabel>Completion Time Target (Hours)</FormLabel>

                <Input
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="Enter hours"
                  {...register("hours")}
                />

                <FormErrorMessage>{errors.hours?.message}</FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                colorScheme="teal"
                isLoading={isSubmitting}
                isDisabled={availablePriorities.length === 0}
                w="full"
              >
                Create SLA
              </Button>
            </VStack>
          </form>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default CreateSLA;
