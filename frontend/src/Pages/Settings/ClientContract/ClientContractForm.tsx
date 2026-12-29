import {
  Alert,
  AlertIcon,
  Button,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Input,
  Switch,
  Textarea,
  VStack,
} from "@chakra-ui/react";
import { Select } from "chakra-react-select";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo } from "react";

import { IClientContract } from "../../../interfaces/IClientContract";
import { JobCreationData } from "../../../interfaces/IJobCreationData";
import useJobCreationData from "../../../hooks/DataCreation/useJobCreationData";
import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";

const schema = z
  .object({
    clientId: z.number().int().positive({
      message: "Please select a client.",
    }),

    contractRef: z
      .string()
      .trim()
      .min(1, "Contract reference is required.")
      .max(100, "Maximum 100 characters."),

    poNumber: z.string().trim().max(100, "Maximum 100 characters."),

    description: z.string(),

    startDate: z.string().min(1, "Start date is required."),

    expiryDate: z.string(),

    additionalInformation: z.string(),

    isActive: z.boolean(),
  })
  .refine((data) => !data.expiryDate || data.expiryDate >= data.startDate, {
    path: ["expiryDate"],
    message: "Expiry date cannot be earlier than the start date.",
  });

export type ClientContractFormValidation = z.infer<typeof schema>;

interface ClientOption {
  label: string;
  value: number;
}

interface ClientContractFormProps {
  defaultValue?: IClientContract;
  onSubmit: (data: IClientContract) => void;
  isSubmitting?: boolean;
}

const ClientContractForm = ({
  defaultValue,
  onSubmit,
  isSubmitting = false,
}: ClientContractFormProps) => {
  const { data: jobCreationData, isLoading, isError } = useJobCreationData();

  const creationData = jobCreationData as any;

  const isUpdate = !!defaultValue?.id;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientContractFormValidation>({
    resolver: zodResolver(schema),

    defaultValues: {
      clientId: defaultValue?.clientId ?? 0,
      contractRef: defaultValue?.contractRef ?? "",
      poNumber: defaultValue?.poNumber ?? "",
      description: defaultValue?.description ?? "",
      startDate: defaultValue?.startDate ?? "",
      expiryDate: defaultValue?.expiryDate ?? "",
      additionalInformation: defaultValue?.additionalInformation ?? "",
      isActive: defaultValue?.isActive ?? true,
    },
  });

  const clientOptions = useMemo<ClientOption[]>(() => {
    const options = (creationData?.clients ?? [])
      .filter(
        (client) =>
          Number(client.id) > 0 &&
          client.isActive !== false &&
          !client.isDeleted,
      )
      .map((client) => ({
        value: Number(client.id),
        label: client.name ?? "Unnamed client",
      }));

    // Keep the original client visible when editing an
    // inactive contract or when the client is no longer
    // included in the active client list.
    if (
      defaultValue?.clientId &&
      !options.some((option) => option.value === defaultValue.clientId)
    ) {
      options.push({
        value: defaultValue.clientId,
        label: defaultValue.clientName ?? "Existing client",
      });
    }

    return options.sort((a, b) => a.label.localeCompare(b.label));
  }, [creationData?.clients, defaultValue]);

  const handleFormSubmit = (data: ClientContractFormValidation) => {
    const contract: IClientContract = {
      ...defaultValue,

      clientId: data.clientId,
      contractRef: data.contractRef.trim(),
      poNumber: data.poNumber.trim() || null,
      description: data.description.trim() || null,

      startDate: data.startDate,
      expiryDate: data.expiryDate || null,

      additionalInformation: data.additionalInformation.trim() || null,

      isActive: data.isActive,
    };

    onSubmit(contract);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <VStack align="stretch" spacing={5}>
        {isError && (
          <Alert status="error">
            <AlertIcon />
            Unable to load the client list.
          </Alert>
        )}

        <FormControl isInvalid={!!errors.clientId}>
          <RequiredFormLabel label="Client" />

          <Controller
            name="clientId"
            control={control}
            render={({ field }) => (
              <Select<ClientOption, false>
                name={field.name}
                onBlur={field.onBlur}
                options={clientOptions}
                placeholder="Select Client"
                useBasicStyles
                selectedOptionColorScheme="Primary"
                isLoading={isLoading}
                isDisabled={isSubmitting || isError}
                isClearable
                value={
                  clientOptions.find(
                    (option) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => {
                  field.onChange(option?.value ?? 0);
                }}
              />
            )}
          />

          <FormErrorMessage>{errors.clientId?.message}</FormErrorMessage>

          {isUpdate && (
            <FormHelperText>
              The client cannot be changed once PM Lines have been created.
            </FormHelperText>
          )}
        </FormControl>

        <FormControl isInvalid={!!errors.contractRef}>
          <RequiredFormLabel label="Contract Reference" />

          <Input
            {...register("contractRef")}
            className="FormControl"
            placeholder="Enter contract reference"
            maxLength={100}
          />

          <FormErrorMessage>{errors.contractRef?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={!!errors.poNumber}>
          <FormLabel>PO Number</FormLabel>

          <Input
            {...register("poNumber")}
            className="FormControl"
            placeholder="Enter PO number"
            maxLength={100}
          />

          <FormErrorMessage>{errors.poNumber?.message}</FormErrorMessage>
        </FormControl>

        <FormControl>
          <FormLabel>Description</FormLabel>

          <Textarea
            {...register("description")}
            className="FormControl"
            placeholder="Enter contract description"
            rows={3}
          />
        </FormControl>

        <FormControl isInvalid={!!errors.startDate}>
          <RequiredFormLabel label="Start Date" />

          <Input
            type="date"
            {...register("startDate")}
            className="FormControl"
          />

          <FormErrorMessage>{errors.startDate?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={!!errors.expiryDate}>
          <FormLabel>Expiry Date</FormLabel>

          <Input
            type="date"
            {...register("expiryDate")}
            className="FormControl"
          />

          <FormHelperText>Leave empty for an ongoing contract.</FormHelperText>

          <FormErrorMessage>{errors.expiryDate?.message}</FormErrorMessage>
        </FormControl>

        <FormControl>
          <FormLabel>Additional Information</FormLabel>

          <Textarea
            {...register("additionalInformation")}
            className="FormControl"
            placeholder="Enter additional information"
            rows={3}
          />
        </FormControl>

        <FormControl display="flex" alignItems="center">
          <FormLabel mb={0}>Active</FormLabel>

          <Controller
            name="isActive"
            control={control}
            render={({ field }) => (
              <Switch
                colorScheme="teal"
                isChecked={field.value}
                onChange={(event) => field.onChange(event.target.checked)}
              />
            )}
          />
        </FormControl>

        <Button
          type="submit"
          w="full"
          my={5}
          isLoading={isSubmitting}
          isDisabled={isLoading || isError}
          loadingText={isUpdate ? "Updating" : "Creating"}
        >
          {isUpdate ? "Update" : "Submit"}
        </Button>
      </VStack>
    </form>
  );
};

export default ClientContractForm;
