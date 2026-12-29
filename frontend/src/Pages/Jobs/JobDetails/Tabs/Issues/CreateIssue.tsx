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
} from "@chakra-ui/react";
import { Select as AssetSelect } from "chakra-react-select";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import { IAsset } from "../../../../../interfaces/IAsset";
import useGetAssetsByClientId from "../../../../../hooks/Settings/Assets/MainAsset/useGetAssetsByClientId";

const schema = z.object({
  assetIds: z.array(z.number().int().positive()),
  description: z.string().nonempty({ message: "Issue description required" }),
  jobIssuePriority: z
    .string()
    .nonempty({ message: "Priority selection required" }),
});

export type CreateIssueValidation = z.infer<typeof schema>;

type IssueFormProps = {
  onSubmit: (data: CreateIssueValidation) => void;
  clientId?: number;
};

interface AssetOption {
  value: number;
  label: string;
}

const CreateIssue = ({ onSubmit, clientId }: IssueFormProps) => {
  const { data: clientAssets, isLoading } = useGetAssetsByClientId(
    clientId ?? 0,
  );

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateIssueValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      assetIds: [],
    },
  });

  const assetOptions: AssetOption[] = (clientAssets ?? [])
    .filter(
      (asset: IAsset) =>
        asset.isActive !== false && !asset.isDeleted && Number(asset.id) > 0,
    )
    .map((asset: IAsset) => ({
      value: Number(asset.id),
      label: `${asset.assetTypeName ?? "Asset"} || ${asset.tagNo || "-"}`,
    }));

  const handleFormSubmit = (data: CreateIssueValidation) => {
    onSubmit(data);
    reset();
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

                <Controller
                  name="assetIds"
                  control={control}
                  render={({ field }) => (
                    <AssetSelect<AssetOption, true>
                      isMulti
                      isClearable
                      isSearchable
                      isLoading={isLoading}
                      closeMenuOnSelect={false}
                      size="md"
                      placeholder="Select assets (optional)"
                      options={assetOptions}
                      getOptionValue={(option) => option.value.toString()}
                      value={assetOptions.filter((option) =>
                        field.value.includes(option.value),
                      )}
                      onChange={(selectedOptions) =>
                        field.onChange(
                          selectedOptions.map((option) => option.value),
                        )
                      }
                      onBlur={field.onBlur}
                    />
                  )}
                />

                <FormErrorMessage>{errors.assetIds?.message}</FormErrorMessage>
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

export default CreateIssue;
