import {
  Alert,
  AlertIcon,
  Button,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Input,
  Select as ChakraSelect,
  SimpleGrid,
  Switch,
  Textarea,
  VStack,
} from "@chakra-ui/react";

import { Select } from "chakra-react-select";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { IClientContract } from "../../../../../interfaces/IClientContract";
import { IPMLine } from "../../../../../interfaces/IPMLine";
import { IAsset } from "../../../../../interfaces/IAsset";
import { JobCreationData } from "../../../../../interfaces/IJobCreationData";

import useJobCreationData from "../../../../../hooks/DataCreation/useJobCreationData";
import useGetAssetsByClientId from "../../../../../hooks/Settings/Assets/MainAsset/useGetAssetsByClientId";

import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";

import { PM_FREQUENCIES } from "../../../PPMShared/ppmUtils";

const schema = z.object({
  description: z.string().trim().min(1, "Description is required."),

  visitsPerYear: z
    .number()
    .refine(
      (value) => [1, 2, 3, 4, 6, 12].includes(value),
      "Please select a valid frequency.",
    ),

  firstServiceDate: z.string().min(1, "First service date is required."),

  estimatedDuration: z
    .number()
    .int("Duration must be a whole number.")
    .positive("Duration must be greater than zero."),

  jobSubTypeId: z.number().int().positive("Please select a job subtype."),

  amountPerVisit: z
    .number()
    .min(0, "Amount cannot be negative.")
    .refine(
      (value) => /^\d+(\.\d{1,2})?$/.test(String(value)),
      "Enter an amount with up to two decimal places.",
    ),

  comments: z.string(),

  assetIds: z.array(z.number().int().positive()),

  effectiveDate: z.string(),

  isActive: z.boolean(),
});

export type PMLineFormValidation = z.infer<typeof schema>;

interface SelectOption {
  label: string;
  value: number;
}

interface PMLineFormProps {
  contract: IClientContract;
  defaultValue?: IPMLine;
  onSubmit: (data: IPMLine) => void;
  isSubmitting?: boolean;
}

const getAssetLabel = (asset: IAsset) =>
  `${asset.assetTypeName || "-"} || ${asset.tagNo || "-"}`;

const PMLineForm = ({
  contract,
  defaultValue,
  onSubmit,
  isSubmitting = false,
}: PMLineFormProps) => {
  const {
    data: jobCreationData,
    isLoading: isJobDataLoading,
    isError: isJobDataError,
  } = useJobCreationData();

  const creationData = jobCreationData as any;

  const {
    data: clientAssets,
    isLoading: isAssetsLoading,
    isError: isAssetsError,
  } = useGetAssetsByClientId(contract.clientId);

  const originalAssetIds = [
    ...new Set(
      defaultValue?.assetIds ??
        (defaultValue?.assets ?? [])
          .map((asset) => Number(asset.id))
          .filter((id) => id > 0),
    ),
  ];

  const {
    register,
    control,
    handleSubmit,
    watch,
    setError,
    formState: { errors },
  } = useForm<PMLineFormValidation>({
    resolver: zodResolver(schema),

    defaultValues: {
      description: defaultValue?.description ?? "",
      visitsPerYear: defaultValue?.visitsPerYear ?? 4,
      firstServiceDate: defaultValue?.firstServiceDate ?? "",
      estimatedDuration: defaultValue?.estimatedDuration ?? 60,
      jobSubTypeId: defaultValue?.jobSubTypeId ?? 0,
      amountPerVisit: defaultValue?.amountPerVisit ?? 0,
      comments: defaultValue?.comments ?? "",
      assetIds: originalAssetIds,
      effectiveDate: "",
      isActive: defaultValue?.isActive ?? true,
    },
  });

  const visitsPerYear = watch("visitsPerYear");

  const firstServiceDate = watch("firstServiceDate");

  const recurrenceChanged =
    !!defaultValue &&
    (visitsPerYear !== defaultValue.visitsPerYear ||
      firstServiceDate !== defaultValue.firstServiceDate);

  // Job type / subtype dropdown.

  const jobSubTypeOptions: SelectOption[] = (creationData?.jobSubTypes ?? [])
    .filter(
      (subType) =>
        Number(subType.id) > 0 &&
        subType.isActive !== false &&
        !subType.isDeleted,
    )
    .flatMap((subType) => {
      const jobType = (creationData?.jobTypes ?? []).find(
        (type) =>
          type.id === subType.jobTypeId &&
          type.isActive !== false &&
          !type.isDeleted,
      );

      if (!jobType) return [];

      return [
        {
          value: Number(subType.id),
          label: `${jobType.name} / ${subType.name}`,
        },
      ];
    });

  // Keep the current subtype visible when editing.

  if (
    defaultValue?.jobSubTypeId &&
    !jobSubTypeOptions.some(
      (option) => option.value === defaultValue.jobSubTypeId,
    )
  ) {
    jobSubTypeOptions.push({
      value: defaultValue.jobSubTypeId,
      label: defaultValue.jobSubTypeName || "Existing job subtype",
    });
  }

  // Asset options belonging to the contract's client.

  const assetOptions: SelectOption[] = (clientAssets ?? [])
    .filter(
      (asset: IAsset) =>
        Number(asset.id) > 0 &&
        asset.isActive !== false &&
        !asset.isDeleted &&
        (asset.clientId == null ||
          Number(asset.clientId) === contract.clientId),
    )
    .map((asset: IAsset) => ({
      value: Number(asset.id),
      label: getAssetLabel(asset),
    }));

  // Preserve existing selections even if they are
  // no longer returned in the active asset list.

  originalAssetIds.forEach((assetId) => {
    if (assetOptions.some((option) => option.value === assetId)) {
      return;
    }

    const asset = defaultValue?.assets?.find(
      (item) => Number(item.id) === assetId,
    );

    assetOptions.push({
      value: assetId,
      label: asset
        ? `${getAssetLabel(asset)} (Unavailable)`
        : "Unavailable asset",
    });
  });

  const handleFormSubmit = (data: PMLineFormValidation) => {
    const firstDateChanged =
      !defaultValue || data.firstServiceDate !== defaultValue.firstServiceDate;

    if (
      firstDateChanged &&
      (data.firstServiceDate < contract.startDate ||
        (contract.expiryDate && data.firstServiceDate > contract.expiryDate))
    ) {
      setError("firstServiceDate", {
        message: "First service date must be within the contract dates.",
      });

      return;
    }

    if (recurrenceChanged && !data.effectiveDate) {
      setError("effectiveDate", {
        message: "Effective date is required when changing the recurrence.",
      });

      return;
    }

    if (
      recurrenceChanged &&
      data.effectiveDate &&
      contract.expiryDate &&
      data.effectiveDate > contract.expiryDate
    ) {
      setError("effectiveDate", {
        message: "Effective date cannot be after the contract expiry date.",
      });

      return;
    }

    const selectedAssetIds = [...new Set(data.assetIds)];

    const assetsChanged =
      originalAssetIds.length !== selectedAssetIds.length ||
      selectedAssetIds.some((id) => !originalAssetIds.includes(id));

    const pmLine: IPMLine = {
      id: defaultValue?.id,

      clientContractId: contract.id ?? 0,

      description: data.description.trim(),

      visitsPerYear: data.visitsPerYear,
      firstServiceDate: data.firstServiceDate,

      estimatedDuration: data.estimatedDuration,

      jobSubTypeId: data.jobSubTypeId,

      amountPerVisit: data.amountPerVisit,

      comments: data.comments.trim() || null,

      assetIds: !defaultValue || assetsChanged ? selectedAssetIds : null,

      effectiveDate: recurrenceChanged ? data.effectiveDate : null,

      isActive: data.isActive,
    };

    onSubmit(pmLine);
  };

  const isLoading = isJobDataLoading || isAssetsLoading;

  const hasLookupError = isJobDataError || isAssetsError;

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <VStack align="stretch" spacing={5}>
        {hasLookupError && (
          <Alert status="error">
            <AlertIcon />
            Unable to load job subtypes or assets.
          </Alert>
        )}

        <FormControl isInvalid={!!errors.description}>
          <RequiredFormLabel label="Description" />

          <Textarea
            {...register("description")}
            className="FormControl"
            placeholder="Enter maintenance description"
            rows={3}
          />

          <FormErrorMessage>{errors.description?.message}</FormErrorMessage>
        </FormControl>

        <FormControl isInvalid={!!errors.jobSubTypeId}>
          <RequiredFormLabel label="Job Type / Subtype" />

          <Controller
            name="jobSubTypeId"
            control={control}
            render={({ field }) => (
              <Select<SelectOption, false>
                name={field.name}
                onBlur={field.onBlur}
                options={jobSubTypeOptions}
                placeholder="Select Type / Subtype"
                selectedOptionColorScheme="Primary"
                useBasicStyles
                isLoading={isJobDataLoading}
                isDisabled={isSubmitting || isJobDataError}
                value={
                  jobSubTypeOptions.find(
                    (option) => option.value === field.value,
                  ) ?? null
                }
                onChange={(option) => field.onChange(option?.value ?? 0)}
              />
            )}
          />

          <FormErrorMessage>{errors.jobSubTypeId?.message}</FormErrorMessage>
        </FormControl>

        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
          <FormControl isInvalid={!!errors.visitsPerYear}>
            <RequiredFormLabel label="Frequency" />

            <Controller
              name="visitsPerYear"
              control={control}
              render={({ field }) => (
                <ChakraSelect
                  name={field.name}
                  onBlur={field.onBlur}
                  value={field.value}
                  className="FormControl"
                  onChange={(event) =>
                    field.onChange(Number(event.target.value))
                  }
                >
                  {PM_FREQUENCIES.map((frequency) => (
                    <option key={frequency.value} value={frequency.value}>
                      {frequency.label} ({frequency.value}/year)
                    </option>
                  ))}
                </ChakraSelect>
              )}
            />

            <FormErrorMessage>{errors.visitsPerYear?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.firstServiceDate}>
            <RequiredFormLabel label="First Service Date" />

            <Input
              type="date"
              {...register("firstServiceDate")}
              className="FormControl"
            />

            <FormErrorMessage>
              {errors.firstServiceDate?.message}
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

          <FormControl isInvalid={!!errors.amountPerVisit}>
            <RequiredFormLabel label="Amount Per Visit" />

            <Input
              type="number"
              min={0}
              step="0.01"
              {...register("amountPerVisit", {
                valueAsNumber: true,
              })}
              className="FormControl"
            />

            <FormErrorMessage>
              {errors.amountPerVisit?.message}
            </FormErrorMessage>
          </FormControl>
        </SimpleGrid>

        {recurrenceChanged && (
          <>
            <Alert status="info" borderRadius="md">
              <AlertIcon />
              Changing the recurrence will recalculate affected ungenerated
              visits. Existing jobs will not be affected.
            </Alert>

            <FormControl isInvalid={!!errors.effectiveDate}>
              <RequiredFormLabel label="Effective Date" />

              <Input
                type="date"
                {...register("effectiveDate")}
                className="FormControl"
              />

              <FormHelperText>
                Select when the new recurrence should take effect.
              </FormHelperText>

              <FormErrorMessage>
                {errors.effectiveDate?.message}
              </FormErrorMessage>
            </FormControl>
          </>
        )}

        <FormControl isInvalid={!!errors.assetIds}>
          <FormLabel>Assets</FormLabel>

          <Controller
            name="assetIds"
            control={control}
            render={({ field }) => (
              <Select<SelectOption, true>
                isMulti
                name={field.name}
                onBlur={field.onBlur}
                options={assetOptions}
                placeholder="Select Assets"
                selectedOptionColorScheme="Primary"
                useBasicStyles
                closeMenuOnSelect={false}
                isLoading={isAssetsLoading}
                isDisabled={isSubmitting || isAssetsError}
                value={assetOptions.filter((option) =>
                  field.value.includes(option.value),
                )}
                onChange={(options) =>
                  field.onChange(options.map((option) => option.value))
                }
              />
            )}
          />

          <FormHelperText>
            You can associate multiple assets or leave this empty for general
            maintenance.
          </FormHelperText>

          <FormErrorMessage>{errors.assetIds?.message}</FormErrorMessage>
        </FormControl>

        <FormControl>
          <FormLabel>Comments</FormLabel>

          <Textarea
            {...register("comments")}
            className="FormControl"
            placeholder="Enter additional maintenance instructions"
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
          isDisabled={isLoading || hasLookupError}
          loadingText={defaultValue ? "Updating" : "Creating"}
        >
          {defaultValue ? "Update" : "Submit"}
        </Button>
      </VStack>
    </form>
  );
};

export default PMLineForm;
