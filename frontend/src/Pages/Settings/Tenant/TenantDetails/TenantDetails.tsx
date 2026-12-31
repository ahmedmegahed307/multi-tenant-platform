import {
  Flex,
  Button,
  HStack,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Input,
  Select,
  Divider,
  FormHelperText,
  Switch,
} from "@chakra-ui/react";

import { ITenant } from "../../../../interfaces/ITenant";
import useTenantMutation from "../../../../hooks/Settings/Tenant/useTenantMutation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

interface props {
  tenant: ITenant;
}

const schema = z.object({
  name: z
    .string()
    .min(3, { message: "Tenant Name must be at least 3 characters" }),
  email: z
    .string()
    .email({ message: "Invalid email format" })
    .optional()
    .or(z.literal("")),
  phone: z.string().optional(),
  fax: z.string().optional(),
  websiteUrl: z.string().optional(),
  clientPortalUrl: z.string().optional(),
  primaryIndustry: z.string().optional(),
  paymentTerm: z.string().optional(),
});

export type FormUpdateValidation = z.infer<typeof schema>;

const TenantDetails = ({ tenant }: props) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: tenant?.name || "",
      email: tenant?.email || "",
      phone: tenant?.phone || "",
      fax: tenant?.fax || "",
      websiteUrl: tenant?.websiteUrl || "",
      clientPortalUrl: tenant?.clientPortalUrl || "",
      primaryIndustry: tenant?.primaryIndustry || "",
    },
  });

  const updateTenantMutation = useTenantMutation(() => {
    tenant?.id ?? "";
  }, true);
  const handleUpdateForm = async (data: FormUpdateValidation) => {
    try {
      const updatedTenant: ITenant = {
        ...tenant,
        email: data.email,
        name: data.name,
        phone: data.phone,
        fax: data.fax,
        websiteUrl: data.websiteUrl,
        clientPortalUrl: data.clientPortalUrl,
        primaryIndustry: data.primaryIndustry,
      };
      await updateTenantMutation.mutateAsync(updatedTenant);
    } catch (error) {
      console.error("Error updating user:", error);
    }
  };

  const handleFormSubmit = (data: FormUpdateValidation) => {
    handleUpdateForm(data);
  };

  return (
    <>
      <Flex direction="column">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <FormControl
            mb={5}
            w={{ base: "100%", lg: "30%" }}
            isInvalid={!!errors.name}
          >
            <FormLabel>Tenant Name</FormLabel>
            <Input
              {...register("name")}
              className="FormControl"
              placeholder=""
              h={"48px"}
            />
            {errors.name && (
              <FormErrorMessage color="red">
                {errors.name.message}
              </FormErrorMessage>
            )}
          </FormControl>

          <FormControl mb={5} w={{ base: "100%", lg: "30%" }}>
            <FormLabel>Support Email</FormLabel>
            <Input
              {...register("email")}
              className="FormControl"
              placeholder=""
              h={"48px"}
            />
          </FormControl>

          <HStack mb={5}>
            <FormControl
              w={{ base: "50%", lg: "30%" }}
              mr={5}
              isInvalid={!!errors.phone}
            >
              <FormLabel>Phone</FormLabel>
              <Input
                maxLength={12}
                {...register("phone", {
                  required: "Phone number is required",
                  pattern: {
                    value: /^\d{12}$/,
                    message: "Phone number must contain exactly 12 digits",
                  },
                })}
                h="48px"
              />
              {errors.phone && (
                <FormErrorMessage color="red">
                  {errors.phone.message}
                </FormErrorMessage>
              )}
            </FormControl>

            {/* <FormControl
              w={{ base: "50%", lg: "15%" }}
              isInvalid={!!errors.fax}
            >
              <FormLabel>Fax</FormLabel>
              <Input
                {...register("fax")}
                className="FormControl"
                placeholder=""
                h={"48px"}
              />
              {errors.fax && (
                <FormErrorMessage color="red">
                  {errors.fax.message}
                </FormErrorMessage>
              )}
            </FormControl> */}
          </HStack>

          {/* <FormControl
            mb={5}
            w={{ base: "100%", lg: "30%" }}
            isInvalid={!!errors.clientPortalUrl}
          >
            <FormLabel>Client Portal</FormLabel>
            <Input
              {...register("clientPortalUrl")}
              className="FormControl"
              placeholder=""
              h={"48px"}
            />
            {errors.clientPortalUrl && (
              <FormErrorMessage color="red">
                {errors.clientPortalUrl.message}
              </FormErrorMessage>
            )}
          </FormControl> */}

          <Divider />

          <Button type="submit" size={"md"} my={10}>
            Save changes
          </Button>
        </form>
      </Flex>
    </>
  );
};

export default TenantDetails;
