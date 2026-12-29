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

const updateSchema = z
  .object({
    priority: z.enum(priorities),
    hours: z.coerce.number().min(0, "Hours cannot be negative"),
  })
  .refine((data) => data.priority === "None" || data.hours > 0, {
    message: "Hours must be greater than 0",
    path: ["hours"],
  });

export type FormUpdateValidation = z.infer<typeof updateSchema>;

interface UpdateSLAFormProps {
  onSubmit: (data: FormUpdateValidation) => Promise<void>;
  defaultValue?: ISLA;
  existingSLAs: ISLA[];
}

const UpdateSLA = ({
  onSubmit,
  defaultValue,
  existingSLAs,
}: UpdateSLAFormProps) => {
  // Exclude priorities assigned to other SLA records
  const availablePriorities = useMemo(() => {
    const usedPriorities = new Set(
      existingSLAs
        .filter((sla) => sla.id !== defaultValue?.id)
        .map((sla) => sla.priority),
    );

    return priorities.filter((priority) => !usedPriorities.has(priority));
  }, [existingSLAs, defaultValue?.id]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(updateSchema),
    defaultValues: {
      priority: defaultValue?.priority as FormUpdateValidation["priority"],
      hours: defaultValue ? Number(defaultValue.completionTimeTarget) / 60 : 0,
    },
  });

  const selectedPriority = watch("priority");

  // Update form when editing another SLA
  useEffect(() => {
    if (defaultValue) {
      reset({
        priority: defaultValue.priority as FormUpdateValidation["priority"],
        hours: Number(defaultValue.completionTimeTarget) / 60,
      });
    }
  }, [defaultValue, reset]);

  // Reset hours to the default when priority changes
  const handlePriorityChange = (priority: string) => {
    const selected = priority as FormUpdateValidation["priority"];

    setValue("priority", selected, {
      shouldValidate: true,
    });

    setValue("hours", priorityTargets[selected], {
      shouldValidate: true,
    });
  };

  const handleFormSubmit = async (data: FormUpdateValidation) => {
    await onSubmit(data);
  };

  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerHeader>Update SLA</DrawerHeader>

        <DrawerBody>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <VStack spacing={5} align="stretch">
              {/* Priority */}
              <FormControl isInvalid={!!errors.priority}>
                <FormLabel>Priority</FormLabel>

                <Select
                  value={selectedPriority || ""}
                  onChange={(e) => handlePriorityChange(e.target.value)}
                >
                  {availablePriorities.map((priority) => (
                    <option key={priority} value={priority}>
                      {priorityLabels[priority]}
                    </option>
                  ))}
                </Select>

                <FormErrorMessage>{errors.priority?.message}</FormErrorMessage>
              </FormControl>

              {/* Completion Time Target */}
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
                isDisabled={!defaultValue}
                w="full"
              >
                Update SLA
              </Button>
            </VStack>
          </form>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateSLA;
