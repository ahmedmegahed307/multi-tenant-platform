import {
  HStack,
  VStack,
  Text,
  Avatar,
  Badge,
  Button,
  Heading,
  IconButton,
  Popover,
  PopoverArrow,
  PopoverBody,
  PopoverContent,
  PopoverFooter,
  PopoverHeader,
  PopoverTrigger,
  Portal,
  Spacer,
  Divider,
  Spinner,
  useDisclosure,
  Image,
  Box,
  Center,
} from "@chakra-ui/react";
import useNotification from "../../../hooks/Notification/useNotification";
import IsError from "../../GeneralComponents/IsError";
import BillIcon from "../../../assets/icons/navbar/BillIcon";
import { formatDistanceToNow } from "date-fns";
import empty_notification from "../../../assets/icons/navbar/empty-notification.svg";
import useNotificationMutation from "../../../hooks/Notification/useNotificationMutation";
import AllNotifications from "./AllNotifications";

const NotificationPopover = () => {
  const { data: notifications, isLoading, isError } = useNotification(false);
  const notificationMutation = useNotificationMutation(true);
  const allNotesDisclosure = useDisclosure();

  if (isError) return <IsError />;

  const markNotificationsAsRead = () => {
    if (notifications != null && notifications?.length) {
      // mark all notifications as read
      notificationMutation.mutate(notifications?.map((noti) => noti.id));
    }
  };

  return (
    <>
      <Popover>
        <PopoverTrigger>
          {isLoading ? (
            <Spinner
              thickness="4px"
              speed="0.65s"
              emptyColor="Neutral.300"
              color="Primary.700"
              size="md"
              mx={5}
            />
          ) : (
            <Box ml={5} mr={5} pos={"relative"}>
              <IconButton
                aria-label="Notifications"
                icon={<BillIcon />}
                variant="ghost"
                fontSize="xl"
                title="Notifications"
                color={"Neutral.500"}
                _hover={{ bg: "none", color: "Primary.700" }}
              />
              {notifications && notifications?.length > 0 && (
                <sup
                  style={{
                    position: "absolute",
                    top: 8,
                    left: 19,
                    background: "red",
                    width: "5px",
                    height: "5px",
                    borderRadius: "50%",
                  }}
                ></sup>
              )}
            </Box>
          )}
        </PopoverTrigger>
        <Portal>
          <PopoverContent
            w={"360px"}
            mr={12}
            borderRadius={"2xl"}
            boxShadow={"md"}
            borderColor={"gray.50"}
          >
            <PopoverArrow ml={6} />
            <PopoverHeader>
              <HStack my={4}>
                <Heading size={"sm"} pl={2}>
                  Notifications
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
                {notifications && notifications?.length > 0 && (
                  <Button
                    onClick={markNotificationsAsRead}
                    isLoading={notificationMutation.isLoading}
                  >
                    Mark all as read
                  </Button>
                )}
              </HStack>
            </PopoverHeader>
            <PopoverBody maxH={300} overflowY={"auto"}>
              {notifications?.length == 0 ? (
                <Center my={20}>
                  <Image src={empty_notification} alt="empty notification" />{" "}
                </Center>
              ) : (
                notifications?.map((notification) => (
                  <div key={notification.id}>
                    <HStack>
                      <Avatar size={"md"} bg="Primary.700" />
                      <VStack align={"start"}>
                        <HStack>
                          <Text fontSize={"14px"}>
                            <strong>{notification?.userFullName}</strong>{" "}
                            {notification?.message}{" "}
                          </Text>
                        </HStack>
                        <Text fontSize={"sm"} pl={1}>
                          {formatDistanceToNow(
                            new Date(notification?.createdAt),
                            {
                              addSuffix: true,
                            }
                          )}
                        </Text>
                      </VStack>
                    </HStack>
                    <Divider my={1} />
                  </div>
                ))
              )}
            </PopoverBody>

            <PopoverFooter h={28}>
              <Button
                px={6}
                py={5}
                mt={5}
                ml={5}
                size={"md"}
                fontSize={"sm"}
                onClick={allNotesDisclosure.onOpen}
              >
                View Seen Notifications
              </Button>
            </PopoverFooter>
          </PopoverContent>
        </Portal>
      </Popover>
      <AllNotifications
        isOpen={allNotesDisclosure.isOpen}
        onClose={allNotesDisclosure.onClose}
      />
    </>
  );
};

export default NotificationPopover;
