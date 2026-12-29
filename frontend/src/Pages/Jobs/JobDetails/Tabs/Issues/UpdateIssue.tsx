import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AbsoluteCenter,
  Button,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Select,
  Textarea,
  Text,
} from "@chakra-ui/react";
import { Select as AssetSelect } from "chakra-react-select";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import { IJobIssue } from "../../../../../interfaces/IJobIssue";
import { IAsset } from "../../../../../interfaces/IAsset";
import useGetAssetsByClientId from "../../../../../hooks/Settings/Assets/MainAsset/useGetAssetsByClientId";

const schema = z.object({
  assetIds: z.array(z.number().int().positive()),
  description: z.string().nonempty({ message: "Issue description required" }),
  jobIssuePriority: z
    .string()
    .nonempty({ message: "Priority selection required" }),
  resolution: z.string().optional(),
});

export type UpdateIssueValidation = z.infer<typeof schema>;

type AssetTypeFormProps = {
  onSubmit: (data: UpdateIssueValidation) => void;
  defaultValue: IJobIssue;
  clientId?: number;
};

interface AssetOption {
  value: number;
  label: string;
}

const UpdateIssue = ({
  onSubmit,
  defaultValue,
  clientId,
}: AssetTypeFormProps) => {
  const existingAssetIds =
    defaultValue?.assetIds ??
    (defaultValue?.assetId && defaultValue.assetId > 0
      ? [defaultValue.assetId]
      : []);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<UpdateIssueValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      assetIds: existingAssetIds,
      description: defaultValue?.description,
      jobIssuePriority: defaultValue?.jobIssuePriority,
      resolution: defaultValue?.resolution ?? undefined,
    },
  });

  const {
    data: clientAssets,
    isLoading,
    isError,
  } = useGetAssetsByClientId(clientId ?? 0);

  const assetOptions: AssetOption[] = (clientAssets ?? [])
    .filter(
      (asset: IAsset) =>
        asset.isActive !== false && !asset.isDeleted && Number(asset.id) > 0,
    )
    .map((asset: IAsset) => ({
      value: Number(asset.id),
      label: `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`,
    }));

  // Preserve existing selected assets even if they are not
  // currently included in the available client asset options.
  const getSelectedOptions = (selectedIds: number[]): AssetOption[] => {
    return selectedIds.map((assetId) => {
      const availableOption = assetOptions.find(
        (option) => option.value === assetId,
      );

      if (availableOption) {
        return availableOption;
      }

      const existingAsset =
        defaultValue?.assets?.find((asset) => Number(asset.id) === assetId) ??
        (defaultValue?.asset?.id === assetId ? defaultValue.asset : undefined);

      return {
        value: assetId,
        label: existingAsset
          ? `${existingAsset.assetTypeName ?? "Asset"} || ${
              existingAsset.tagNo || "-"
            }`
          : `Asset #${assetId}`,
      };
    });
  };

  const handleFormSubmit = (data: UpdateIssueValidation) => {
    onSubmit(data);
    //reset();
  };

  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={errors.assetIds !== undefined}
              >
                <FormLabel>Assets</FormLabel>

                {isLoading ? (
                  <span>loading..</span>
                ) : (
                  <>
                    <Controller
                      name="assetIds"
                      control={control}
                      render={({ field }) => (
                        <AssetSelect<AssetOption, true>
                          isMulti
                          isClearable
                          isSearchable
                          closeMenuOnSelect={false}
                          size="md"
                          placeholder="Select assets (optional)"
                          options={assetOptions}
                          getOptionValue={(option) => option.value.toString()}
                          value={getSelectedOptions(field.value)}
                          onChange={(selectedOptions) =>
                            field.onChange(
                              selectedOptions.map((option) => option.value),
                            )
                          }
                          onBlur={field.onBlur}
                        />
                      )}
                    />

                    {isError && (
                      <Text color="red.500" fontSize="sm" mt={2}>
                        Unable to load available client assets. Existing
                        selections have been preserved.
                      </Text>
                    )}

                    <FormErrorMessage>
                      {errors.assetIds?.message}
                    </FormErrorMessage>
                  </>
                )}
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={errors.description !== undefined}
              >
                <RequiredFormLabel label={"Description"} />

                <Textarea
                  size={"md"}
                  variant="outline"
                  placeholder="Issue"
                  {...register("description")}
                />

                <FormErrorMessage>
                  {errors.description && errors.description.message}
                </FormErrorMessage>
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
                isInvalid={errors.jobIssuePriority !== undefined}
              >
                <RequiredFormLabel label={"Priority"} />

                <Select
                  size={"md"}
                  variant="outline"
                  placeholder="Select Priority"
                  {...register("jobIssuePriority")}
                >
                  <option value={"Low"} key={1}>
                    Low
                  </option>

                  <option value={"Medium"} key={2}>
                    Medium
                  </option>

                  <option value={"High"} key={3}>
                    High
                  </option>

                  <option value={"None"} key={4}>
                    None
                  </option>
                </Select>

                <FormErrorMessage>
                  {errors.jobIssuePriority && errors.jobIssuePriority.message}
                </FormErrorMessage>
              </FormControl>

              <FormControl
                mb={5}
                w={{
                  base: "sm",
                  lg: "lg",
                }}
              >
                <FormLabel>Resolution</FormLabel>

                <Textarea
                  size={"md"}
                  variant="outline"
                  placeholder="Enter Resolution.."
                  {...register("resolution")}
                />
              </FormControl>

              <Button type="submit" w={"full"} my={10} isLoading={isSubmitting}>
                Submit
              </Button>
            </form>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateIssue;
