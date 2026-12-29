import {
  Avatar,
  HStack,
  VStack,
  Text,
  Divider,
  Card,
  Button,
  Flex,
  Heading,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  Checkbox,
  Spacer,
  Badge,
  Box,
} from "@chakra-ui/react";
import useNotification from "../../../hooks/Notification/useNotification";
import IsError from "../../GeneralComponents/IsError";
import { formatDistanceToNow } from "date-fns";
import useNotificationMutation from "../../../hooks/Notification/useNotificationMutation";
import { useState } from "react";

const AllNotifications = ({
  isOpen,
  onClose,
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) => {
  const { data: notifications, isError } = useNotification(true);
  const [selectedNotifications, setSelectedNotifications] = useState<number[]>(
    []
  );
  const deleteNotificationMutation = useNotificationMutation(false);

  if (isError) return <IsError />;

  const onNotificationChecked = (id: number) => {
    if (selectedNotifications.indexOf(id) > -1) {
      setSelectedNotifications((prev) => prev.filter((n) => n != id));
    } else {
      setSelectedNotifications((prev) => [...prev, id]);
    }
  };

  const deleteNotifications = () => {
    if (selectedNotifications.length) {
      // remove all selected notifications
      deleteNotificationMutation.mutate(selectedNotifications);
      if (deleteNotificationMutation.isSuccess) {
        setSelectedNotifications([]);
      }
    }
  };

  return (
    <Drawer isOpen={isOpen} onClose={onClose} size={"md"}>
      <DrawerContent h="100vh">
        <DrawerHeader w="95%">
          <Flex alignItems="center">
            <Heading fontSize="xl" mr={2}>
              All Notifications
            </Heading>
            <Badge
              size={"2xl"}
              bg={"Primary.50"}
              color={"Primary.700"}
              borderRadius={"50%"}
              px={3}
              py={1}
            >
              {notifications?.length}
            </Badge>
            <Spacer />
            {notifications &&
              notifications.length > 0 &&
              selectedNotifications &&
              selectedNotifications.length > 0 && (
                <Button
                  onClick={deleteNotifications}
                  isLoading={deleteNotificationMutation.isLoading}
                >
                  Delete Selected
                </Button>
              )}
          </Flex>
        </DrawerHeader>
        <DrawerCloseButton />
        <DrawerBody maxH={"90vh"} overflowY={"auto"}>
          <Card borderRadius={8} boxShadow={"none"}>
            {notifications?.map((notification) => (
              <Box w={"full"} key={notification.id}>
                <HStack py={2}>
                  <Avatar size={"md"} bg="Primary.700" />
                  <VStack align={"start"}>
                    <HStack>
                      <Text fontSize={"14px"}>
                        <strong>{notification?.userFullName}</strong>{" "}
                        {notification?.message}{" "}
                      </Text>
                    </HStack>
                    <Text fontSize={"sm"} pl={1}>
                      {formatDistanceToNow(new Date(notification?.createdAt), {
                        addSuffix: true,
                      })}
                    </Text>
                  </VStack>
                  <Spacer />
                  <Checkbox
                    colorScheme="Primary"
                    checked={
                      selectedNotifications.indexOf(notification.id) > -1
                    }
                    onChange={() => {
                      onNotificationChecked(notification.id);
                    }}
                  />
                </HStack>
                <Divider color={"gray.200"} />
              </Box>
            ))}
          </Card>
        </DrawerBody>
      </DrawerContent>
    </Drawer>
  );
};

export default AllNotifications;
