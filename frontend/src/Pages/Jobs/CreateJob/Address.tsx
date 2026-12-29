import {
  FormControl,
  FormLabel,
  FormErrorMessage,
  CardBody,
  Card,
  Tooltip,
  Icon,
  Button,
  HStack,
  Spacer,
} from "@chakra-ui/react";
import { InfoOutlineIcon } from "@chakra-ui/icons";
import { EJoyrideClassNames } from "../../../enums/EJoyrideClassNames";

interface Props {
  clientAddress: string;
  clientId?: string;
}

const Address = ({ clientAddress, clientId }: Props) => {
  const handleUpdateAddress = () => {
    if (!clientId || clientId === "0") return;

    window.open(
      `/globalSettings/clients/${clientId}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <FormControl className={EJoyrideClassNames.JOYRIDE_ADDRESS}>
      <HStack mb={1}>
        <FormLabel mb={0}>
          Address{" "}
          <Tooltip
            label="This is the address of the client you select. To edit it, click 'Update Address' button."
            background="gray.50"
            color="teal.500"
          >
            <Icon as={InfoOutlineIcon} w={4} h={4} color="gray.400" />
          </Tooltip>
        </FormLabel>

        <Spacer />

        {clientId && clientId !== "0" && (
          <Button
            type="button"
            size="sm"
            variant="link"
            colorScheme="primary"
            onClick={handleUpdateAddress}
          >
            Update Address
          </Button>
        )}
      </HStack>

      <Card
        p={0}
        bg="white"
        variant="filled"
        w="full"
        h={{
          base: "80px",
          lg: "60px",
        }}
      >
        <CardBody
          p={2}
          borderRadius={6}
          border="1px solid #E2E2E2"
          color="Neutral.500"
        >
          {clientAddress}
        </CardBody>
      </Card>

      <FormErrorMessage />
    </FormControl>
  );
};

export default Address;
