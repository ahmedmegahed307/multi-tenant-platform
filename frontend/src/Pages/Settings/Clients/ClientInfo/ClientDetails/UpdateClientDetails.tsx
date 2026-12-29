import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AbsoluteCenter,
  Box,
  Button,
  Checkbox,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  HStack,
  IconButton,
  Input,
  Select,
  Textarea,
  Tooltip,
  useDisclosure,
} from "@chakra-ui/react";
import { IClient } from "../../../../../interfaces/IClient";
import RequiredFormLabel from "../../../../GeneralComponents/RequiredFormLabel";
import axios from "axios";
import GoogleMapReact from "google-map-react";
import { MdAddLocation, MdLocationPin } from "react-icons/md";
import { InfoOutlineIcon } from "@chakra-ui/icons";
import SingleParentClientSelect from "../../../../GeneralComponents/SingleParentClientSelect";

const schema = z.object({
  parentClientId: z.number().optional(),
  code: z.string().nonempty({ message: "Code is required" }),
  clientName: z.string().nonempty({ message: "Name is required" }),

  primaryContactEmail: z
    .string()
    .email({
      message: "Invalid email format",
    })
    .optional()
    .or(z.literal("")),
  primaryContactPhone: z.string().optional(),
  address1: z.string().optional(),
  address2: z.string().optional(),
  city: z.string().optional(),
  postcode: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
});

export type FormUpdateValidation = z.infer<typeof schema>;

type CompanyFormProps = {
  onSubmit: (data: FormUpdateValidation) => void;
  initialOriginal: Partial<IClient> | undefined;
};

const UpdateClientDetails = ({
  onSubmit,

  initialOriginal,
}: CompanyFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isValid },
  } = useForm<FormUpdateValidation>({
    resolver: zodResolver(schema),
    defaultValues: {
      code: initialOriginal?.code || "",
      clientName: initialOriginal?.name || "",
      primaryContactPhone: initialOriginal?.primaryContactPhone || "",
      primaryContactEmail: initialOriginal?.primaryContactEmail || "",
      address1: initialOriginal?.addressLine1 || "",
      address2: initialOriginal?.addressLine2 || "",
      city: initialOriginal?.city || "",
      postcode: initialOriginal?.postCode || "",
      latitude: initialOriginal?.latitude || undefined,
      longitude: initialOriginal?.longitude || undefined,
    },
  });
  const getGeocode = async (address: string) => {
    try {
      const response = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          address,
        )}&key=MYKEY`,
      );

      if (response.data.status === "OK") {
        const location = response.data.results[0].geometry.location;
        return { lat: location.lat, lng: location.lng };
      } else {
        console.error("Geocode was not successful:", response.data.status);
        return null;
      }
    } catch (error) {
      console.error("Error fetching geocode:", error);
      return null;
    }
  };
  const handleFormSubmit = async (data: FormUpdateValidation) => {
    if (
      initialOriginal &&
      (initialOriginal.addressLine1 !== data.address1 ||
        initialOriginal.city !== data.city ||
        initialOriginal.postCode !== data.postcode)
    ) {
      const address = `${data.address1}, ${data.city}, ${data.postcode}`;
      const geocodeResult = await getGeocode(address);

      if (geocodeResult) {
        setValue("latitude", geocodeResult.lat);
        setValue("longitude", geocodeResult.lng);
      } else {
        if (!data.latitude || !data.longitude) {
          alert(
            "Please enter a valid address or manually fill in latitude and longitude.",
          );
          return;
        }
      }
    }
    onSubmit(data);
    // reset();
  };
  const mapDisclosure = useDisclosure();

  const handleMapClick = (value: GoogleMapReact.ClickEventValue) => {
    setValue("latitude", value.lat);
    setValue("longitude", value.lng);
    mapDisclosure.onClose();
  };
  return (
    <>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />

        <DrawerBody>
          <AbsoluteCenter>
            <Heading size={"md"} pb={5} color={"teal"}>
              Update Client
            </Heading>
            <Box overflowY="auto" maxH="600px">
              <form
                style={{ marginRight: "50px" }}
                onSubmit={handleSubmit(handleFormSubmit)}
              >
                {!(initialOriginal?.childClients?.length > 0) && (
                  <FormControl mb={5} w={{ base: "sm", lg: "lg" }}>
                    <HStack spacing={0} mb={1}>
                      <FormLabel mb={0}>Parent Client</FormLabel>
                      <Tooltip
                        label="If selected, this client will become a child client (site) of the selected parent client."
                        hasArrow
                      >
                        <InfoOutlineIcon cursor="pointer" color="teal.500" />
                      </Tooltip>
                    </HStack>

                    <SingleParentClientSelect
                      onSelectedClient={(value) =>
                        setValue("parentClientId", value)
                      }
                      defaultParentClientId={initialOriginal?.parentClientId}
                    />
                  </FormControl>
                )}

                <FormControl w={"lg"} isInvalid={!!errors.clientName}>
                  <RequiredFormLabel label={"Client Name"} />
                  <Input
                    {...register("clientName")}
                    className="FormControl"
                    placeholder=""
                  />
                  {errors.clientName && (
                    <FormErrorMessage color="red">
                      {errors.clientName.message}
                    </FormErrorMessage>
                  )}
                </FormControl>
                <FormControl w={"lg"} isInvalid={!!errors.code} mt={5}>
                  <RequiredFormLabel label={"Client Code"} />
                  <Input
                    {...register("code")}
                    className="FormControl"
                    placeholder=""
                  />
                  {errors.code && (
                    <FormErrorMessage color="red">
                      {errors.code.message}
                    </FormErrorMessage>
                  )}
                </FormControl>

                <FormControl
                  w={"lg"}
                  mt={5}
                  isInvalid={!!errors.primaryContactEmail}
                >
                  <FormLabel fontWeight={"bold"}>
                    Primary Contact Email
                  </FormLabel>
                  <Input
                    {...register("primaryContactEmail")}
                    className="FormControl"
                    placeholder=""
                  />
                  {errors.primaryContactEmail && (
                    <FormErrorMessage color="red">
                      {errors.primaryContactEmail.message}
                    </FormErrorMessage>
                  )}
                </FormControl>

                <FormControl w={"lg"} mt={5}>
                  <FormLabel fontWeight={"bold"}>
                    Primary Contact Phone
                  </FormLabel>
                  <Input
                    {...register("primaryContactPhone")}
                    className="FormControl"
                    placeholder=""
                  />
                </FormControl>
                <FormControl mb={5} w={{ base: "sm", lg: "lg" }}>
                  <FormLabel>Address Line 1</FormLabel>

                  <Input
                    {...register("address1")}
                    placeholder="Enter address line 1"
                  />
                </FormControl>

                <FormControl mb={5} w={{ base: "sm", lg: "lg" }}>
                  <FormLabel>Address Line 2</FormLabel>
                  <Input
                    {...register("address2")}
                    placeholder="Enter address line 2"
                  />
                </FormControl>

                <FormControl mb={5} w={{ base: "sm", lg: "lg" }}>
                  <FormLabel>City</FormLabel>
                  <Input {...register("city")} placeholder="Enter city" />
                </FormControl>

                <FormControl mb={5} w={{ base: "sm", lg: "lg" }}>
                  <FormLabel>Postcode</FormLabel>
                  <Input
                    {...register("postcode")}
                    placeholder="Enter postcode"
                  />
                </FormControl>

                <SiteMap
                  defaultLat={initialOriginal?.latitude}
                  defaultLong={initialOriginal?.longitude}
                  defaultZoom={12}
                  isOpen={mapDisclosure.isOpen}
                  onClose={mapDisclosure.onClose}
                  onClick={handleMapClick}
                />

                <HStack mb={5}>
                  <FormControl>
                    <FormLabel>Latitude</FormLabel>
                    <Input
                      type="number"
                      step="any"
                      {...register("latitude", { valueAsNumber: true })}
                      placeholder="Enter latitude"
                    />
                  </FormControl>
                  <FormControl>
                    <FormLabel>Longitude</FormLabel>
                    <Input
                      type="number"
                      step="any"
                      {...register("longitude", { valueAsNumber: true })}
                      placeholder="Enter longitude"
                    />
                  </FormControl>

                  <IconButton
                    aria-label="Select Location"
                    icon={<MdAddLocation size={"sm"} />}
                    variant={"outline"}
                    size={"sm"}
                    title="Select Location"
                    m={1}
                    mt={9}
                    onClick={mapDisclosure.onOpen}
                  />
                </HStack>

                <Box position="sticky" bottom={0} bg="white" py={3} zIndex={10}>
                  <Button type="submit" w="full">
                    Save
                  </Button>
                </Box>
              </form>
            </Box>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default UpdateClientDetails;
const SiteMap = ({
  isOpen,
  onClose,
  onClick,
  defaultLat,
  defaultLong,
}: any) => {
  return (
    <Drawer onClose={onClose} isOpen={isOpen} size={"lg"}>
      <DrawerOverlay />
      <DrawerContent>
        <DrawerCloseButton />
        <DrawerHeader>Select Location</DrawerHeader>
        <DrawerBody>
          <Box w={"full"} h={"full"}>
            <GoogleMapReact
              bootstrapURLKeys={{
                key: "MYKEY",
              }}
              defaultCenter={{
                lat: defaultLat || 52.4862,
                lng: defaultLong || -1.8904,
              }}
              defaultZoom={12}
              onClick={onClick}
            >
              {defaultLat && defaultLong && (
                <LocationMarker lat={defaultLat} lng={defaultLong} />
              )}
            </GoogleMapReact>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};
const LocationMarker = ({ lat, lng }: { lat: number; lng: number }) => (
  <div
    style={{
      transform: "translate(-50%, -100%)",
      position: "absolute",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#fff",
      border: "2px solid #3182CE",
      borderRadius: "50%",
      padding: "6px",
      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.3)",
      cursor: "pointer",
    }}
    title="Selected Location"
  >
    <MdLocationPin size={24} color="#3182CE" />
  </div>
);
