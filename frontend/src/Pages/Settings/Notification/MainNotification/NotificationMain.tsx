import {
  useDisclosure,
  Drawer,
  Tabs,
  TabPanels,
  TabPanel,
  Heading,
  Card,
} from "@chakra-ui/react";
import { useState } from "react";
import useAuthStore from "../../../../store/AuthStore";
import useCreateAssetManufacturer from "../../../../hooks/Settings/Assets/AssetManufacturer/useCreateAssetManufacturer";
import DeleteNotification from "./DeleteNotification";
import CreateNotification, {
  CreateNotificationValidation,
} from "./CreateNotification";
import UpdateNotification, {
  UpdateNotificationValidation,
} from "./UpdateNotification";
import NotificationList from "./NotificationList";
import { INotification } from "../../../../interfaces/INotification";
const NotificationMockUP = [
  {
    id: 1,
    message: "Notification 1",
    type: "Urgent Message",
    notificationGroupId: 1,
  },
  {
    id: 2,
    message: "Notification 2",
    type: "Update Message",
    notificationGroupId: 2,
  },
  {
    id: 3,
    message: "Notification 3",
    type: "Information Message",
    notificationGroupId: 3,
  },
];

const NotificationGroupMockUp = [
  {
    id: 1,
    name: "Notification Group 1",
    engineersId: [1, 2, 3],
    companyId: 1,
  },
  {
    id: 2,
    name: "Notification Group 2",
    engineersId: [4, 5, 6],
    companyId: 1,
  },
  {
    id: 3,
    name: "Notification Group 3",
    engineersId: [7, 8, 9],
    companyId: 1,
  },
];

const NotificationMain = () => {
  const { user } = useAuthStore();

  //create
  const createModal = useDisclosure();
  // const createNotificationQuery = useCreateNotification(() => {
  //   createModal.onClose();
  // });

  const handleCreateForm = (data: CreateNotificationValidation) => {
    const newNotification: INotification = {
      message: data.message,
      type: data.type,
      notificationGroupId: parseInt(data.notificatioGroupId),
      companyId: user?.companyId || 0,
      id: 0,
      createdByUserId: user?.id || 0,
    };

    // createNotificationQuery.mutate(newNotification);
  };

  //update
  const updateModal = useDisclosure();
  const [updateNotification, setUpdateNotification] = useState<INotification>();
  // const NotificationMutation = useNotificationMutation(() => {
  //   updateModal.onClose();
  // }, true);
  const handleUpdateForm = (data: UpdateNotificationValidation) => {
    const updatedNotification: INotification = {
      message: data.message,
      type: data.type,
      notificationGroupId: parseInt(data.notificatioGroupId),
      companyId: user?.companyId || 0,
      id: updateNotification?.id || 0,
    };
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteNotificationId, setDeleteNotificationId] = useState(0);

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} mb={4} ml={4}>
        Notifications
      </Heading>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <NotificationList
              data={NotificationMockUP}
              setDeleteNotificationId={setDeleteNotificationId}
              deleteModal={deleteModal}
              setUpdateNotification={setUpdateNotification}
              updateModal={updateModal}
              createModal={createModal}
            />
          </TabPanel>
        </TabPanels>
      </Tabs>

      {/* Create Modal */}
      <Drawer
        onClose={() => {
          createModal.onClose();
        }}
        isOpen={createModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <CreateNotification
          onSubmit={handleCreateForm}
          notificationGroupMockUp={NotificationGroupMockUp}
        />
      </Drawer>

      {/* Update modal  */}

      <Drawer
        onClose={updateModal.onClose}
        isOpen={updateModal.isOpen}
        size={{
          base: "sm",
          lg: "lg",
        }}
      >
        <UpdateNotification
          onSubmit={handleUpdateForm}
          defaultValue={updateNotification}
          notificationGroupMockUp={NotificationGroupMockUp}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteNotification
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        notificationId={deleteNotificationId}
      />
    </Card>
  );
};

export default NotificationMain;
