import { Badge, Box, Heading, HStack, Image } from "@chakra-ui/react";

import clientLogo from "../../../../../../assets/icons/shared/client_logo.svg";
import PhotosIcon from "../../../../../../assets/icons/shared/PhotosIcon";
import { IJobAttachment } from "../../../../../../interfaces/IJobAttachment";

interface Props {
  photos: IJobAttachment[];
  logo: any;
}

const ServiceReportPhotos = ({ photos, logo }: Props) => {
  return (
    <>
      {/* Header */}
      <Box bgColor="#E8F9FB" p={5} mb={5}>
        <HStack mt={5}>
          <Box position="absolute" top={8} right={8}>
            <Image
              src={logo ?? clientLogo}
              h={12}
              backgroundColor="transparent"
            />
          </Box>

          <Badge
            p={3}
            borderRadius="50%"
            backgroundColor="#03BAC6"
            display="flex"
          >
            <PhotosIcon />
          </Badge>

          <Heading mb={5} fontSize="22px">
            Photos and Attachments
          </Heading>
        </HStack>
      </Box>

      {/* Photos */}
      <Box mx={10}>
        {photos?.map((photo, index) => (
          <Box
            key={photo.id ?? index}
            /**
             * Tells ServiceReportPDF:
             *
             * "A PDF page may safely end after this
             * entire photo."
             */
            data-pdf-block="true"
            mb={6}
            width="100%"
            textAlign="center"
          >
            <Image
              src={photo.fileURL}
              maxWidth="100%"
              /**
               * Don't allow one photo to be taller
               * than one usable PDF page.
               */
              maxHeight="820px"
              width="auto"
              height="auto"
              objectFit="contain"
              mx="auto"
            />
          </Box>
        ))}
      </Box>
    </>
  );
};

export default ServiceReportPhotos;
