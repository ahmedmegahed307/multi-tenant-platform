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
  Text,
  VStack,
} from "@chakra-ui/react";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { IPMVisit } from "../../../../../interfaces/IPMVisit";
import { IClientContract } from "../../../../../interfaces/IClientContract";

import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";

import { formatPMDate } from "../../../PPMShared/ppmUtils";

const schema = z.object({
  plannedDate: z.string().min(1, "Planned date is required."),

  estimatedDuration: z
    .number()
    .int()
    .positive("Duration must be greater than zero."),
});

type FormValidation = z.infer<typeof schema>;

interface UpdatePMVisitProps {
  contract: IClientContract;
  defaultValue: IPMVisit;
  onSubmit: (data: IPMVisit) => void;
  isSubmitting?: boolean;
}

const UpdatePMVisit = ({
  contract,
  defaultValue,
  onSubmit,
  isSubmitting,
}: UpdatePMVisitProps) => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<FormValidation>({
    resolver: zodResolver(schema),

    defaultValues: {
      plannedDate: defaultValue.plannedDate,
      estimatedDuration: defaultValue.estimatedDuration,
    },
  });

  const handleFormSubmit = (data: FormValidation) => {
    if (
      data.plannedDate < contract.startDate ||
      (contract.expiryDate && data.plannedDate > contract.expiryDate)
    ) {
      setError("plannedDate", {
        message: "The planned date must be within the contract dates.",
      });

      return;
    }

    onSubmit({
      ...defaultValue,
      ...data,
    });
  };

  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton isDisabled={isSubmitting} />

        <DrawerHeader color="teal">Update Planned Visit</DrawerHeader>

        <DrawerBody px={8} pb={5}>
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            <VStack align="stretch" spacing={5}>
              <FormControl>
                <FormLabel>Visit Number</FormLabel>

                <Text fontWeight="medium">
                  {defaultValue.externalId ?? "-"}
                </Text>
              </FormControl>

              <FormControl>
                <FormLabel>Original Occurrence Date</FormLabel>

                <Input
                  value={formatPMDate(defaultValue.occurrenceDate)}
                  isReadOnly
                  bg="gray.50"
                />
              </FormControl>

              <FormControl isInvalid={!!errors.plannedDate}>
                <RequiredFormLabel label="Planned Date" />

                <Input
                  type="date"
                  min={contract.startDate}
                  max={contract.expiryDate || undefined}
                  {...register("plannedDate")}
                  className="FormControl"
                />

                <FormErrorMessage>
                  {errors.plannedDate?.message}
                </FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={!!errors.estimatedDuration}>
                <RequiredFormLabel label="Duration (Minutes)" />

                <Input
                  type="number"
                  min={1}
                  step={1}
                  {...register("estimatedDuration", {
                    valueAsNumber: true,
                  })}
                  className="FormControl"
                />

                <FormErrorMessage>
                  {errors.estimatedDuration?.message}
                </FormErrorMessage>
              </FormControl>

              <Text color="gray.500" fontSize="sm">
                Changing this visit does not change the recurrence of the PM
                Line.
              </Text>

              <Button
                type="submit"
                w="full"
                my={5}
                isLoading={isSubmitting}
                loadingText="Updating"
              >
                Update
              </Button>
            </VStack>
          </form>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdatePMVisit;
