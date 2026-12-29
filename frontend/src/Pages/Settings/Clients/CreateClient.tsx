import {
  Input,
  AbsoluteCenter,
  Button,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  FormControl,
  FormLabel,
  Heading,
  FormErrorMessage,
  DrawerHeader,
  useDisclosure,
  HStack,
  Drawer,
  Box,
  Tooltip,
  useToast,
  Text,
  Spinner,
  IconButton,
} from "@chakra-ui/react";

import { useState } from "react";
import { MdAddLocation, MdArrowBack, MdLocationPin } from "react-icons/md";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import RequiredFormLabel from "../../GeneralComponents/RequiredFormLabel";
import axios from "axios";
import GoogleMapReact from "google-map-react";
import SingleParentClientSelect from "../../GeneralComponents/SingleParentClientSelect";
import { InfoOutlineIcon } from "@chakra-ui/icons";

interface Props {
  onSubmit: (data: FormCreateValidation) => void;
}

const schema = z.object({
  parentClientId: z.number().optional(),

  code: z.string().min(1, {
    message: "Client Code is required",
  }),

  name: z.string().min(1, {
    message: "Client Name is required",
  }),

  primaryContactEmail: z
    .string()
    .email({
      message: "Invalid email format",
    })
    .optional()
    .or(z.literal("")),

  primaryContactPhone: z.string().optional(),

  primaryFinancialName: z.string().optional(),

  primaryFinancialEmail: z
    .string()
    .email({
      message: "Invalid email format",
    })
    .optional()
    .or(z.literal("")),

  currency: z.string().optional(),

  vatRate: z.string().optional(),

  vatValue: z.string().optional(),

  vatNumber: z.string().optional(),

  address1: z.string().optional(),

  address2: z.string().optional(),

  city: z.string().optional(),

  postcode: z.string().optional(),

  latitude: z
    .number()
    .optional()
    .refine((val) => val === undefined || !isNaN(val), {
      message: "Latitude must be a valid number",
    }),

  longitude: z
    .number()
    .optional()
    .refine((val) => val === undefined || !isNaN(val), {
      message: "Longitude must be a valid number",
    }),
});

export type FormCreateValidation = z.infer<typeof schema>;

interface MapLocation {
  lat: number;
  lng: number;
}

const DEFAULT_MAP_LOCATION: MapLocation = {
  lat: 52.4862,
  lng: -1.8904,
};

const CreateClient = ({ onSubmit }: Props) => {
  const [modelSection, setModelSection] = useState<string>("NewClient");

  const [mapLocation, setMapLocation] =
    useState<MapLocation>(DEFAULT_MAP_LOCATION);

  const [isGeocoding, setIsGeocoding] = useState<boolean>(false);

  const mapDisclosure = useDisclosure();

  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    getValues,
  } = useForm<FormCreateValidation>({
    resolver: zodResolver(schema),
  });

  const GOOGLE_MAPS_API_KEY = "";

  const buildAddress = (
    address1?: string,
    address2?: string,
    city?: string,
    postcode?: string,
  ) => {
    return [address1, address2, city, postcode, "United Kingdom"]
      .filter(
        (value) => value !== undefined && value !== null && value.trim() !== "",
      )
      .join(", ");
  };

  const getGeocode = async (address: string): Promise<MapLocation | null> => {
    try {
      console.log("Searching address:", address);

      const response = await axios.get(
        "https://maps.googleapis.com/maps/api/geocode/json",
        {
          params: {
            address,
            key: GOOGLE_MAPS_API_KEY,
          },
        },
      );

      console.log("FULL GEOCODE RESPONSE:", response.data);

      if (response.data.status === "OK" && response.data.results?.length > 0) {
        const result = response.data.results[0];

        console.log("Matched address:", result.formatted_address);

        const location = result.geometry.location;

        return {
          lat: location.lat,
          lng: location.lng,
        };
      }

      console.error(
        "Geocode failed:",
        response.data.status,
        response.data.error_message,
      );

      return null;
    } catch (error) {
      console.error("Error fetching geocode:", error);

      return null;
    }
  };

  const setLocation = (location: MapLocation) => {
    setMapLocation(location);

    setValue("latitude", location.lat, {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue("longitude", location.lng, {
      shouldValidate: true,
      shouldDirty: true,
    });
  };

  const handleOpenMap = async () => {
    const latitude = getValues("latitude");
    const longitude = getValues("longitude");

    if (latitude !== undefined && longitude !== undefined) {
      setMapLocation({
        lat: latitude,
        lng: longitude,
      });

      mapDisclosure.onOpen();

      return;
    }

    const address = buildAddress(
      getValues("address1"),
      getValues("address2"),
      getValues("city"),
      getValues("postcode"),
    );

    mapDisclosure.onOpen();

    if (!address) {
      return;
    }

    try {
      setIsGeocoding(true);

      const geocodeResult = await getGeocode(address);

      if (geocodeResult) {
        setLocation(geocodeResult);
      } else {
        toast({
          title: "Address not found",
          description:
            "We couldn't find this address. Please add a city or postcode, or select the location manually on the map.",
          status: "warning",
          duration: 5000,
          position: "top",
          isClosable: true,
        });
      }
    } finally {
      setIsGeocoding(false);
    }
  };

  const handleMapClick = (value: GoogleMapReact.ClickEventValue) => {
    const location: MapLocation = {
      lat: value.lat,
      lng: value.lng,
    };

    setLocation(location);
  };

  const handleVatValue = (option: string) => {
    let vatValue = "0";

    switch (option) {
      case "zeroRate":
        vatValue = "0";
        break;

      case "standardRate":
        vatValue = "20";
        break;

      case "lowRate":
        vatValue = "5";
        break;

      default:
        vatValue = "0";
        break;
    }

    setValue("vatValue", vatValue);
  };

  const handleFormSubmit = async (data: FormCreateValidation) => {
    if (data.latitude !== undefined && data.longitude !== undefined) {
      onSubmit(data);

      reset();

      setMapLocation(DEFAULT_MAP_LOCATION);

      return;
    }

    const address = buildAddress(
      data.address1,
      data.address2,
      data.city,
      data.postcode,
    );

    if (address) {
      try {
        setIsGeocoding(true);

        const geocodeResult = await getGeocode(address);

        if (geocodeResult) {
          data.latitude = geocodeResult.lat;
          data.longitude = geocodeResult.lng;

          setLocation(geocodeResult);
        }
      } finally {
        setIsGeocoding(false);
      }
    }

    if (data.latitude === undefined || data.longitude === undefined) {
      toast({
        title: "Location required",
        description:
          "Please enter a valid address, preferably including city or postcode, or select the location manually using the map.",
        status: "warning",
        duration: 5000,
        position: "top",
        isClosable: true,
      });

      mapDisclosure.onOpen();

      return;
    }

    onSubmit(data);

    reset();

    setMapLocation(DEFAULT_MAP_LOCATION);
  };

  return (
    <>
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerHeader>
          {modelSection === "financialDetails" && (
            <IconButton
              onClick={() => setModelSection("NewClient")}
              aria-label="Go back"
              icon={<MdArrowBack />}
            />
          )}
        </DrawerHeader>

        <DrawerBody>
          <AbsoluteCenter overflowY="auto" maxH="calc(100vh - 50px)">
            <>
              <Heading size="md" pb={5} color="teal">
                Create Client
              </Heading>

              <form
                onSubmit={handleSubmit(handleFormSubmit, (errors) =>
                  console.log("Validation errors:", errors),
                )}
              >
                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <HStack spacing={0} mb={1}>
                    <FormLabel mb={0}>Parent Client</FormLabel>

                    <Tooltip
                      label="If selected, the client being created will become a child client (site) of the selected parent client."
                      hasArrow
                    >
                      <InfoOutlineIcon cursor="pointer" color="teal.500" />
                    </Tooltip>
                  </HStack>

                  <SingleParentClientSelect
                    onSelectedClient={(value) =>
                      setValue("parentClientId", value)
                    }
                  />
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                  isInvalid={!!errors.name}
                >
                  <RequiredFormLabel label="Client Name" />

                  <Input {...register("name")} placeholder="" />

                  {errors.name && (
                    <FormErrorMessage>{errors.name.message}</FormErrorMessage>
                  )}
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                  isInvalid={!!errors.code}
                >
                  <RequiredFormLabel label="Client Code" />

                  <Input {...register("code")} placeholder="" />

                  {errors.code && (
                    <FormErrorMessage>{errors.code.message}</FormErrorMessage>
                  )}
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                  isInvalid={!!errors.primaryContactEmail}
                >
                  <FormLabel>Primary Contact Email</FormLabel>

                  <Input
                    {...register("primaryContactEmail")}
                    placeholder="Enter a valid email address"
                    type="email"
                  />
                  {errors.primaryContactEmail && (
                    <FormErrorMessage>
                      {errors.primaryContactEmail.message}
                    </FormErrorMessage>
                  )}
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Primary Contact Phone</FormLabel>

                  <Input {...register("primaryContactPhone")} placeholder="" />
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Address Line 1</FormLabel>

                  <Input
                    {...register("address1")}
                    className="FormControl"
                    placeholder="e.g. 10 High Street"
                  />
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Address Line 2</FormLabel>

                  <Input
                    {...register("address2")}
                    className="FormControl"
                    placeholder=""
                  />
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>City</FormLabel>

                  <Input
                    {...register("city")}
                    className="FormControl"
                    placeholder="e.g. Birmingham"
                  />
                </FormControl>

                <FormControl
                  mb={5}
                  w={{
                    base: "sm",
                    lg: "lg",
                  }}
                >
                  <FormLabel>Postcode</FormLabel>

                  <Input
                    {...register("postcode")}
                    className="FormControl"
                    placeholder="e.g. B1 1AA"
                  />
                </FormControl>

                <SiteMap
                  isOpen={mapDisclosure.isOpen}
                  onClose={mapDisclosure.onClose}
                  onClick={handleMapClick}
                  location={mapLocation}
                  isGeocoding={isGeocoding}
                  googleMapsApiKey={GOOGLE_MAPS_API_KEY}
                />

                <HStack mb={5}>
                  <FormControl isInvalid={!!errors.latitude}>
                    <FormLabel>Latitude</FormLabel>

                    <Input
                      type="text"
                      step="any"
                      {...register("latitude", {
                        setValueAs: (value) => {
                          const parsed = parseFloat(value);

                          return isNaN(parsed) ? undefined : parsed;
                        },
                      })}
                      className="FormControl"
                      placeholder="Enter latitude"
                    />

                    {errors.latitude && (
                      <FormErrorMessage>
                        {errors.latitude.message}
                      </FormErrorMessage>
                    )}
                  </FormControl>

                  <FormControl isInvalid={!!errors.longitude}>
                    <FormLabel>Longitude</FormLabel>

                    <Input
                      type="text"
                      step="any"
                      {...register("longitude", {
                        setValueAs: (value) => {
                          const parsed = parseFloat(value);

                          return isNaN(parsed) ? undefined : parsed;
                        },
                      })}
                      className="FormControl"
                      placeholder="Enter longitude"
                    />

                    {errors.longitude && (
                      <FormErrorMessage>
                        {errors.longitude.message}
                      </FormErrorMessage>
                    )}
                  </FormControl>

                  <IconButton
                    aria-label="Select Location"
                    icon={<MdAddLocation />}
                    variant="outline"
                    size="sm"
                    colorScheme="teal"
                    title="Select Location"
                    m={1}
                    mt={9}
                    onClick={handleOpenMap}
                    isLoading={isGeocoding}
                  />
                </HStack>

                <Button
                  type="submit"
                  w="full"
                  my={10}
                  colorScheme="teal"
                  isLoading={isGeocoding}
                >
                  Save
                </Button>
              </form>
            </>
          </AbsoluteCenter>
        </DrawerBody>
      </DrawerContent>
    </>
  );
};

export default CreateClient;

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

interface SiteMapProps {
  isOpen: boolean;

  onClose: () => void;

  onClick: (value: GoogleMapReact.ClickEventValue) => void;

  location: MapLocation;

  isGeocoding: boolean;

  googleMapsApiKey: string;
}

const SiteMap = ({
  isOpen,
  onClose,
  onClick,
  location,
  isGeocoding,
  googleMapsApiKey,
}: SiteMapProps) => {
  return (
    <Drawer onClose={onClose} isOpen={isOpen} size="lg">
      <DrawerOverlay />

      <DrawerContent>
        <DrawerCloseButton />

        <DrawerHeader>Select Location</DrawerHeader>

        <DrawerBody>
          <Box w="full" h="full" minH="500px" position="relative">
            <GoogleMapReact
              bootstrapURLKeys={{
                key: googleMapsApiKey,
              }}
              center={location}
              zoom={15}
              onClick={onClick}
            >
              <LocationMarker lat={location.lat} lng={location.lng} />
            </GoogleMapReact>

            {isGeocoding && (
              <Box
                position="absolute"
                top="20px"
                left="50%"
                transform="translateX(-50%)"
                bg="white"
                borderRadius="md"
                boxShadow="md"
                px={4}
                py={3}
                zIndex={100}
              >
                <HStack>
                  <Spinner size="sm" color="teal.500" />

                  <Text fontSize="sm">Finding address...</Text>
                </HStack>
              </Box>
            )}

            <Box
              position="absolute"
              bottom="20px"
              left="50%"
              transform="translateX(-50%)"
              bg="white"
              borderRadius="md"
              boxShadow="md"
              px={4}
              py={2}
              zIndex={100}
              whiteSpace="nowrap"
            >
              <Text fontSize="sm">
                Click anywhere on the map to move the pin.
              </Text>
            </Box>
          </Box>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};
