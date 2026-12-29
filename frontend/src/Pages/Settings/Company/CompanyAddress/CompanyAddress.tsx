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
import { ICompany } from "../../../../interfaces/ICompany";
import { createAddress } from "../../../../services/addressService";
import useCompanyMutation from "../../../../hooks/Settings/Company/useCompanyMutation";
import useAddressMutation from "../../../../hooks/Settings/Company/Address/useAddressMutation";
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
  company: ICompany;
}
const CompanyAddress = ({ company }: props) => {
  const updateCompanyMutation = useCompanyMutation(() => {
    company?.id ?? "";
  }, true);

  const updateAddressMutation = useAddressMutation(() => {
    company?.address?.id ?? "";
  }, true);

  const handleUpdateForm = async (data: FormUpdateValidation) => {
    if (company?.address === undefined) {
      const newAddress = await createAddress(data);
      const updatedCompany: ICompany = {
        ...company,
        address: newAddress.data,
      };
      await updateCompanyMutation.mutateAsync(updatedCompany);
    } else {
      const updatedAddress: IAddress = {
        ...company?.address,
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
      addressLine1: company?.address?.addressLine1 || "",
      addressLine2: company?.address?.addressLine2 || "",

      country: company?.address?.country || "",
      city: company?.address?.city || "",
      postCode: company?.address?.postCode || "",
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
        <UpdateAddress onSubmit={handleUpdateForm} initialOriginal={company} />
      </Drawer> */}
    </>
  );
};

export default CompanyAddress;
