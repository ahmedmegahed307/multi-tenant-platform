import {
  Flex,
  Button,
  HStack,
  useDisclosure,
  FormControl,
  FormLabel,
  Input,
  Select,
  Divider,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react";
import { ITenant } from "../../../../interfaces/ITenant";
import { createAddress } from "../../../../services/addressService";
import useTenantMutation from "../../../../hooks/Settings/Tenant/useTenantMutation";
import useAddressMutation from "../../../../hooks/Settings/Tenant/Address/useAddressMutation";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import LocationIcon from "../../../../assets/icons/shared/LocationIcon";
import IAddress from "../../../../interfaces/IAddress";

const schema = z.object({
  addressLine1: z.string().optional(),
  addressLine2: z.string().optional(),

  city: z.string().optional(),
  postCode: z.string().optional(),
  country: z.string().optional(),
});

export type FormUpdateValidation = z.infer<typeof schema>;

interface props {
  tenant: ITenant;
}
const TenantAddress = ({ tenant }: props) => {
  const updateTenantMutation = useTenantMutation(() => {
    tenant?.id ?? "";
  }, true);

  const updateAddressMutation = useAddressMutation(() => {
    tenant?.address?.id ?? "";
  }, true);

  const handleUpdateForm = async (data: FormUpdateValidation) => {
    if (tenant?.address === undefined) {
      const newAddress = await createAddress(data);
      const updatedTenant: ITenant = {
        ...tenant,
        address: newAddress.data,
      };
      await updateTenantMutation.mutateAsync(updatedTenant);
    } else {
      const updatedAddress: IAddress = {
        ...tenant?.address,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        country: data.country,
        postCode: data.postCode,
      };
      await updateAddressMutation.mutateAsync(updatedAddress);
    }
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isValid },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      addressLine1: tenant?.address?.addressLine1 || "",
      addressLine2: tenant?.address?.addressLine2 || "",

      country: tenant?.address?.country || "",
      city: tenant?.address?.city || "",
      postCode: tenant?.address?.postCode || "",
    },
  });

  const handleFormSubmit = async (data: FormUpdateValidation) => {
    handleUpdateForm(data);
  };

  return (
    <>
      <Flex direction="column">
        <form onSubmit={handleSubmit(handleFormSubmit)}>
          <FormControl mb={5} mt={5} w={{ base: "100%", lg: "404px" }}>
            <FormLabel>Country</FormLabel>
            <Select {...register("country")} className="FormControl" h={"48px"}>
              <option value="Ireland">Ireland</option>
              <option value="United Kingdom">United Kingdom</option>
            </Select>
          </FormControl>

          <FormControl mb={5} w={{ base: "100%", lg: "404px" }}>
            <FormLabel>Street address</FormLabel>
            <InputGroup h={"48px"}>
              <InputLeftElement pointerEvents={"none"}>
                <LocationIcon />
              </InputLeftElement>
              <Input
                {...register("addressLine1")}
                className="FormControl"
                placeholder=""
                h={"48px"}
              />
            </InputGroup>
          </FormControl>

          <HStack>
            <FormControl mb={5} w={{ base: "50%", lg: "198px" }}>
              <FormLabel>City</FormLabel>
              <Input
                {...register("city")}
                className="FormControl"
                placeholder=""
                h={"48px"}
              />
            </FormControl>
            <FormControl mb={5} w={{ base: "50%", lg: "198px" }}>
              <FormLabel>Postcode</FormLabel>
              <Input
                {...register("postCode")}
                className="FormControl"
                placeholder=""
                h={"48px"}
              />
            </FormControl>
          </HStack>

          <Divider />

          <Button type="submit" size={"md"} my={10}>
            Save changes
          </Button>
        </form>
      </Flex>

      {/* Update */}
      {/* <Drawer
        onClose={editModal.onClose}
        isOpen={editModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <UpdateAddress onSubmit={handleUpdateForm} initialOriginal={tenant} />
      </Drawer> */}
    </>
  );
};

export default TenantAddress;
