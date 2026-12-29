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
import { INotificationGroup } from "../../../../interfaces/INotification";
import DeleteNotificationGroup from "./DeleteNotificationGroup";
import NotificationGroupList from "./NotificationGroupList";
import CreateNotificationGroup, {
  CreateNotificationGroupValidation,
} from "./CreateNotificationGroup";
import UpdateNotificationGroup, {
  UpdateNotificationGroupValidation,
} from "./UpdateNotificationGroup";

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

const NotificationGroupMain = () => {
  const { user } = useAuthStore();

  //create
  const createModal = useDisclosure();
  // const createNotificationGroupQuery = useCreateNotificationGroup(() => {
  //   createModal.onClose();
  // });

  const handleCreateForm = (data: CreateNotificationGroupValidation) => {
    const newNotificationGroup: INotificationGroup = {
      id: 0,
      name: data.name,
      engineersId: data.engineersId,
      companyId: user?.companyId || 0,
      createdByUserId: user?.id || 0,
    };

  };

  //update
  const updateModal = useDisclosure();
  const [updateNotificationGroup, setUpdateNotificationGroup] =
    useState<INotificationGroup>();
  // const NotificationGroupMutation = useNotificationGroupMutation(() => {
  //   updateModal.onClose();
  // }, true);
  const handleUpdateForm = (data: UpdateNotificationGroupValidation) => {
    const updatedNotificationGroup: INotificationGroup = {
      name: data.name,
      engineersId: data.engineersId,
      companyId: user?.companyId || 0,
      id: updateNotificationGroup?.id || 0,
    };
  };

  //delete
  const deleteModal = useDisclosure();

  const [deleteNotificationGroupId, setDeleteNotificationGroupId] = useState(0);

  return (
    <Card mr={12} mb={5} p={10} borderRadius={8} boxShadow={"none"}>
      <Heading size={"md"} mb={4} ml={4}>
        Notification Groups
      </Heading>
      <Tabs w="full">
        <TabPanels>
          <TabPanel>
            <NotificationGroupList
              data={NotificationGroupMockUp}
              setDeleteNotificationGroupId={setDeleteNotificationGroupId}
              deleteModal={deleteModal}
              setUpdateNotificationGroup={setUpdateNotificationGroup}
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
        <CreateNotificationGroup onSubmit={handleCreateForm} />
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
        <UpdateNotificationGroup
          onSubmit={handleUpdateForm}
          defaultValue={updateNotificationGroup}
        />
      </Drawer>

      {/* Delete Modal  */}
      <DeleteNotificationGroup
        isOpen={deleteModal.isOpen}
        onClose={deleteModal.onClose}
        notificationGroupId={deleteNotificationGroupId}
      />
    </Card>
  );
};

export default NotificationGroupMain;
