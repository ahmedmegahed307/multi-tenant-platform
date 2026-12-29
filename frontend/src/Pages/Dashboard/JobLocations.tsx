import {
  Badge,
  Box,
  Card,
  Flex,
  Icon,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Switch,
  Text,
  VStack,
} from "@chakra-ui/react";

import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useMapsLibrary,
  useMap,
} from "@vis.gl/react-google-maps";

import { Fragment, useEffect, useMemo, useState } from "react";
import type { Dispatch, SetStateAction } from "react";
import {
  MarkerClusterer,
  SuperClusterAlgorithm,
} from "@googlemaps/markerclusterer";

import { FaPersonDigging, FaUser, FaVanShuttle } from "react-icons/fa6";

import marker from "../../assets/icons/dashbord/marker.svg";
import markerSvg from "../../assets/icons/dashbord/marker.svg?raw";
import openmap from "../../assets/icons/dashbord/openmap.svg";

import useAdminJobs from "../../hooks/Jobs/useAdminJobs";
import { useGetLatestEngineerLocationsToday } from "../../hooks/EngineerLocation/useEngineerLocation";

interface JobMapLocation {
  lat: number;
  lng: number;
  id: string | number;
  externalId?: string | number;
  client?: string;
  engineer?: string;
  jobType?: string;
}

interface GroupedJobLocation {
  key: string;
  lat: number;
  lng: number;
  jobs: JobMapLocation[];
}

type MapView = "dashboard" | "fullscreen";

interface SelectedLocation {
  key: string;
  mapView: MapView;
}

// -------------------------------------------------------
// CUSTOM JOB MARKER WITH COUNT BADGE
// -------------------------------------------------------

const getJobMarkerIcon = (jobCount: number) => {
  if (jobCount <= 1) {
    return marker;
  }

  const originalIcon = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(markerSvg)}`;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         xmlns:xlink="http://www.w3.org/1999/xlink"
         width="54"
         height="46"
         viewBox="0 0 54 46">

      <image
        href="${originalIcon}"
        xlink:href="${originalIcon}"
        x="9"
        y="11"
        width="36"
        height="35"
      />

      <circle
        cx="40"
        cy="12"
        r="11"
        fill="#E53E3E"
        stroke="white"
        stroke-width="2"
      />

      <text
        x="40"
        y="12"
        fill="white"
        font-size="${jobCount > 99 ? 8 : 12}"
        font-weight="bold"
        font-family="Arial, sans-serif"
        text-anchor="middle"
        dominant-baseline="central"
      >${jobCount}</text>

    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

// -------------------------------------------------------
// CLUSTERED JOB MARKERS (one instance per map)
// -------------------------------------------------------

interface ClusteredJobMarkersProps {
  locations: GroupedJobLocation[];
  mapView: MapView;
  setSelectedLocation: Dispatch<SetStateAction<SelectedLocation | null>>;
}

function ClusteredJobMarkers({
  locations,
  mapView,
  setSelectedLocation,
}: ClusteredJobMarkersProps) {
  const map = useMap();
  const markerLibrary = useMapsLibrary("marker");
  const coreLibrary = useMapsLibrary("core");

  useEffect(() => {
    if (!map || !markerLibrary || !coreLibrary) return;

    const jobCounts = new Map<google.maps.Marker, number>();
    const listeners: google.maps.MapsEventListener[] = [];

    const closePopup = () => {
      setSelectedLocation((current) =>
        current?.mapView === mapView ? null : current,
      );
    };

    const markers = locations.map((location) => {
      const count = location.jobs.length;
      const firstJob = location.jobs[0];
      const jobMarker = new markerLibrary.Marker({
        position: { lat: location.lat, lng: location.lng },
        clickable: true,
        zIndex: 1000,
        icon: {
          url: getJobMarkerIcon(count),
          scaledSize: new coreLibrary.Size(100, 90),
        },
        title:
          count > 1
            ? `${count} jobs at this location`
            : `Job Id: ${firstJob.externalId ?? firstJob.id}\n` +
              `Client: ${firstJob.client ?? "-"}\n` +
              `Engineer: ${firstJob.engineer ?? "-"}\n` +
              `Job Type: ${firstJob.jobType ?? "-"}`,
      });

      jobCounts.set(jobMarker, count);
      listeners.push(
        jobMarker.addListener("click", () => {
          if (count === 1) {
            closePopup();
            window.open(
              `/jobs/${firstJob.id}`,
              "_blank",
              "noopener,noreferrer",
            );
            return;
          }

          setSelectedLocation((current) =>
            current?.key === location.key && current.mapView === mapView
              ? null
              : { key: location.key, mapView },
          );
        }),
      );

      return jobMarker;
    });

    const clusterer = new MarkerClusterer({
      map,
      markers,
      algorithm: new SuperClusterAlgorithm({
        radius: 120,
        maxZoom: 20,
      }),
      renderer: {
        render: (cluster) => {
          // Count actual jobs, including groups at identical coordinates.
          const total = (cluster.markers ?? []).reduce(
            (sum, item) =>
              sum + (jobCounts.get(item as google.maps.Marker) ?? 1),
            0,
          );
          const size = total >= 100 ? 76 : total >= 10 ? 66 : 56;
          return new markerLibrary.Marker({
            position: cluster.position,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: size / 2,
              fillColor: "#0891A3",
              fillOpacity: 0.95,
              strokeColor: "#FFFFFF",
              strokeWeight: 3,
            },
            label: {
              text: String(total),
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: "bold",
            },
            title: `${total} jobs - click to zoom in`,
            zIndex: 2000 + total,
          });
        },
      },
      onClusterClick: (_event, cluster, currentMap) => {
        closePopup();
        if (cluster.bounds) currentMap.fitBounds(cluster.bounds, 40);
      },
    });

    // Prevent an open job popup from remaining above a collapsed cluster.
    listeners.push(map.addListener("zoom_changed", closePopup));
    listeners.push(map.addListener("dragstart", closePopup));

    return () => {
      listeners.forEach((listener) => listener.remove());
      clusterer.setMap(null);
      clusterer.clearMarkers(true);
      markers.forEach((jobMarker) => jobMarker.setMap(null));
    };
  }, [
    map,
    markerLibrary,
    coreLibrary,
    locations,
    mapView,
    setSelectedLocation,
  ]);

  return null;
}

// -------------------------------------------------------
// GOOGLE MAPS PROVIDER
// -------------------------------------------------------

export default function JobLocations() {
  return (
    <APIProvider apiKey={""}>
      <JobLocationsContent />
    </APIProvider>
  );
}

// -------------------------------------------------------
// JOB LOCATIONS CONTENT
// -------------------------------------------------------

function JobLocationsContent() {
  // -------------------------------------------------------
  // API DATA
  // -------------------------------------------------------

  const { data: jobs } = useAdminJobs(true);

  const { data: engineerLocations } = useGetLatestEngineerLocationsToday();

  // -------------------------------------------------------
  // STATES
  // -------------------------------------------------------

  const [defaultLocation, setDefaultLocation] = useState({
    lat: 52.4862,
    lng: -1.8904,
  });

  const [showJobLocations, setShowJobLocations] = useState(true);

  const [showEngineerLocations, setShowEngineerLocations] = useState(true);

  const [isMapOpen, setIsMapOpen] = useState(false);

  const [selectedLocation, setSelectedLocation] =
    useState<SelectedLocation | null>(null);

  // -------------------------------------------------------
  // JOB LOCATIONS
  // -------------------------------------------------------

  const jobLocations = useMemo<JobMapLocation[]>(() => {
    if (!jobs) return [];

    return jobs.flatMap((job) => {
      const lat = job.client?.latitude;
      const lng = job.client?.longitude;

      if (
        typeof lat !== "number" ||
        !Number.isFinite(lat) ||
        typeof lng !== "number" ||
        !Number.isFinite(lng)
      ) {
        return [];
      }

      return [
        {
          lat,
          lng,
          id: job.id,
          externalId: job.externalId,
          client: job.client?.name,

          engineer: job.leadEngineer
            ? `${job.leadEngineer.firstName} ${job.leadEngineer.lastName}`
            : "No Engineer Assigned",

          jobType: job.jobType?.name,
        },
      ];
    });
  }, [jobs]);

  // -------------------------------------------------------
  // GROUP JOBS BY LOCATION
  // -------------------------------------------------------

  const groupedJobLocations = useMemo(() => {
    const groups = new Map<string, GroupedJobLocation>();

    jobLocations.forEach((job) => {
      const key = `${job.lat},${job.lng}`;

      const existingGroup = groups.get(key);

      if (existingGroup) {
        existingGroup.jobs.push(job);
      } else {
        groups.set(key, {
          key,
          lat: job.lat,
          lng: job.lng,
          jobs: [job],
        });
      }
    });

    return Array.from(groups.values());
  }, [jobLocations]);

  // -------------------------------------------------------
  // DEFAULT MAP LOCATION
  // -------------------------------------------------------

  useEffect(() => {
    if (jobLocations.length > 0) {
      setDefaultLocation({
        lat: jobLocations[0].lat,
        lng: jobLocations[0].lng,
      });

      return;
    }

    const location = engineerLocations?.find(
      (engineer) =>
        typeof engineer.latitude === "number" &&
        Number.isFinite(engineer.latitude) &&
        typeof engineer.longitude === "number" &&
        Number.isFinite(engineer.longitude),
    );

    if (location) {
      setDefaultLocation({
        lat: location.latitude,
        lng: location.longitude,
      });
    }
  }, [jobLocations, engineerLocations]);

  // -------------------------------------------------------
  // ENGINEER ICON
  // -------------------------------------------------------

  const getEngineerIcon = (action: string) => {
    const normalizedAction = action?.replace(/\s+/g, "").toLowerCase();

    switch (normalizedAction) {
      case "starttravel":
        return FaVanShuttle;

      case "startwork":
        return FaPersonDigging;

      case "stoptravel":
      case "stopwork":
        return FaUser;

      default:
        return FaUser;
    }
  };

  // -------------------------------------------------------
  // FORMAT ACTION
  // -------------------------------------------------------

  const formatAction = (action: string) => {
    if (!action) return "";

    return action.replace(/([a-z])([A-Z])/g, "$1 $2").trim();
  };

  // -------------------------------------------------------
  // OPEN / CLOSE FULL SCREEN MAP
  // -------------------------------------------------------

  const handleOpenMap = () => {
    setSelectedLocation(null);
    setIsMapOpen(true);
  };

  const handleCloseMap = () => {
    setSelectedLocation(null);
    setIsMapOpen(false);
  };

  // -------------------------------------------------------
  // JOB MARKERS
  // -------------------------------------------------------

  const renderJobMarkers = (mapView: MapView) => {
    if (!showJobLocations) return null;

    return groupedJobLocations.map((location) => {
      const jobCount = location.jobs.length;

      const isMultipleJobs = jobCount > 1;

      const isSelected =
        selectedLocation?.key === location.key &&
        selectedLocation?.mapView === mapView;

      return (
        <Fragment key={location.key}>
          {/* Multiple Jobs Popup */}

          {isSelected && isMultipleJobs && (
            <InfoWindow
              position={{
                lat: location.lat,
                lng: location.lng,
              }}
              pixelOffset={[0, -46]}
              maxWidth={350}
              onCloseClick={() => {
                setSelectedLocation(null);
              }}
            >
              <Box minW="240px" maxW="300px" p={1} color="gray.800">
                {/* Popup Header */}

                <Flex alignItems="center" justifyContent="space-between" mb={2}>
                  <Text fontWeight="bold" fontSize="md">
                    Jobs at this location
                  </Text>

                  <Badge
                    bg="red.500"
                    color="white"
                    borderRadius="full"
                    minW="22px"
                    px={2}
                    textAlign="center"
                  >
                    {jobCount}
                  </Badge>
                </Flex>

                <Text fontSize="xs" color="gray.500" mb={3}>
                  Select a job to open it in a new tab
                </Text>

                {/* Jobs List */}

                <VStack
                  align="stretch"
                  spacing={2}
                  maxH="260px"
                  overflowY="auto"
                  pr={1}
                >
                  {location.jobs.map((job) => (
                    <Box
                      as="a"
                      href={`/jobs/${job.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      key={job.id}
                      display="block"
                      w="full"
                      textAlign="left"
                      p={3}
                      border="1px solid"
                      borderColor="gray.200"
                      borderRadius="md"
                      bg="gray.50"
                      cursor="pointer"
                      textDecoration="none"
                      transition="all 0.15s ease"
                      _hover={{
                        bg: "blue.50",
                        borderColor: "Primary.500",
                        textDecoration: "none",
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      {/* Job ID */}

                      <Flex
                        alignItems="center"
                        justifyContent="space-between"
                        mb={2}
                      >
                        <Text
                          fontWeight="bold"
                          color="Primary.600"
                          fontSize="sm"
                        >
                          Job #{job.externalId ?? job.id}
                        </Text>

                        <Text
                          color="Primary.600"
                          fontWeight="bold"
                          fontSize="lg"
                        >
                          ↗
                        </Text>
                      </Flex>

                      {/* Client */}

                      <Text fontSize="xs">
                        <b>Client:</b> {job.client ?? "-"}
                      </Text>

                      {/* Job Type */}

                      <Text fontSize="xs" mt={1}>
                        <b>Job Type:</b> {job.jobType ?? "-"}
                      </Text>

                      {/* Engineer */}

                      <Text fontSize="xs" mt={1}>
                        <b>Engineer:</b> {job.engineer ?? "-"}
                      </Text>
                    </Box>
                  ))}
                </VStack>
              </Box>
            </InfoWindow>
          )}
        </Fragment>
      );
    });
  };

  // -------------------------------------------------------
  // ENGINEER MARKERS
  // -------------------------------------------------------

  const renderEngineerMarkers = () => {
    if (!showEngineerLocations || !engineerLocations) {
      return null;
    }

    return engineerLocations
      .filter(
        (location) =>
          typeof location.latitude === "number" &&
          Number.isFinite(location.latitude) &&
          typeof location.longitude === "number" &&
          Number.isFinite(location.longitude),
      )
      .map((location) => {
        const EngineerIcon = getEngineerIcon(location.action);

        return (
          <AdvancedMarker
            key={`engineer-${location.engineerId}`}
            position={{
              lat: location.latitude,
              lng: location.longitude,
            }}
            title={
              `Engineer: ${location.engineerName ?? "Unknown Engineer"}\n` +
              `Action: ${formatAction(location.action)}\n` +
              `Time: ${new Date(location.actionDate).toLocaleString()}`
            }
          >
            <Box
              bg="white"
              borderRadius="full"
              p={2}
              boxShadow="lg"
              border="2px solid"
              borderColor="Primary.600"
              display="flex"
              alignItems="center"
              justifyContent="center"
              cursor="pointer"
            >
              <Icon as={EngineerIcon} boxSize={10} color="Primary.700" />
            </Box>
          </AdvancedMarker>
        );
      });
  };

  // -------------------------------------------------------
  // RENDER
  // -------------------------------------------------------

  return (
    <>
      <Card
        p={2}
        borderRadius={10}
        boxShadow="none"
        maxH={{
          base: "220px",
          "3xl": "250px",
        }}
      >
        {/* --------------------------------------------- */}
        {/* MAP HEADER */}
        {/* --------------------------------------------- */}

        <Flex
          flexDir={{
            base: "column",
            md: "row",
          }}
          justifyContent="space-between"
          px={5}
        >
          <Text fontWeight="bold" fontSize={16} size="md" pt={2}>
            Map
          </Text>

          {/* Engineer Locations Switch */}

          <Box display="flex" alignItems="center" pr={10} pb={2}>
            <Switch
              id="techLocations"
              isChecked={showEngineerLocations}
              colorScheme="Primary"
              onChange={(e) => setShowEngineerLocations(e.target.checked)}
              pr={2}
            />

            <Text fontWeight="normal" fontSize="md">
              Show Technicians Location
            </Text>
          </Box>

          {/* Job Locations Switch */}

          <Box display="flex" alignItems="center" pb={2}>
            <Switch
              id="jobLocations"
              isChecked={showJobLocations}
              colorScheme="Primary"
              onChange={(e) => {
                setShowJobLocations(e.target.checked);
                setSelectedLocation(null);
              }}
              pr={2}
            />

            <Text fontWeight="normal" fontSize="md">
              Show Jobs Location
            </Text>
          </Box>

          {/* Open Full Map */}

          <Box pb={2}>
            <IconButton
              aria-label="Open Full Map"
              icon={<Image src={openmap} alt="Open Map" />}
              variant="ghost"
              onClick={handleOpenMap}
            />
          </Box>
        </Flex>

        {/* --------------------------------------------- */}
        {/* DASHBOARD MAP */}
        {/* --------------------------------------------- */}

        <Box w="full" h="60vh">
          <GoogleMap
            defaultCenter={defaultLocation}
            defaultZoom={10}
            gestureHandling="greedy"
            disableDefaultUI={true}
            mapId="DEMO_MAP_ID"
          >
            {/* Jobs */}

            {showJobLocations && (
              <ClusteredJobMarkers
                locations={groupedJobLocations}
                mapView="dashboard"
                setSelectedLocation={setSelectedLocation}
              />
            )}
            {renderJobMarkers("dashboard")}

            {/* Engineers */}

            {renderEngineerMarkers()}
          </GoogleMap>
        </Box>
      </Card>

      {/* --------------------------------------------- */}
      {/* FULL SCREEN MAP */}
      {/* --------------------------------------------- */}

      <Modal isOpen={isMapOpen} onClose={handleCloseMap} size="full">
        <ModalOverlay />

        <ModalContent>
          <ModalHeader>Full Map View</ModalHeader>

          <ModalCloseButton />

          <ModalBody>
            <Box w="full" h="80vh">
              {isMapOpen && (
                <GoogleMap
                  defaultCenter={defaultLocation}
                  defaultZoom={10}
                  gestureHandling="greedy"
                  disableDefaultUI={false}
                  mapId="DEMO_MAP_ID"
                >
                  {/* Jobs */}

                  {showJobLocations && (
                    <ClusteredJobMarkers
                      locations={groupedJobLocations}
                      mapView="fullscreen"
                      setSelectedLocation={setSelectedLocation}
                    />
                  )}
                  {renderJobMarkers("fullscreen")}

                  {/* Engineers */}

                  {renderEngineerMarkers()}
                </GoogleMap>
              )}
            </Box>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
}
