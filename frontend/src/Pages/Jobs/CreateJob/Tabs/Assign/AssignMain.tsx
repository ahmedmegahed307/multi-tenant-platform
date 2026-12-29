import { useState, useEffect } from "react";
import { IUser } from "../../../../../interfaces/IUser";
import AssignList from "./AssignList";
import CreateAssign from "./CreateAssign";
export interface AssignTabModel {
  id?: number;
  leadEngineerId?: number;
  engineerName?: string;
  assistantEngineerId?: number[];
  assistantEngineersName?: string[];
  estimatedDuration?: number;
  scheduleDate?: string;
  commentsToTech?: string;
}
interface props {
  createAssignModal: any;
  assignlist: AssignTabModel[];
  updateAssign: (assignModel: AssignTabModel[]) => void;
  engineers: IUser[];
}

const AssignMain = ({
  createAssignModal,
  engineers,
  assignlist,
  updateAssign,
}: props) => {
  const [localAssign, setLocalAssign] = useState<AssignTabModel[]>(assignlist);

  // Update localAssign when the Assign prop changes
  useEffect(() => {
    setLocalAssign(assignlist);
  }, [assignlist]);

  const addAssignRecord = (newAssign: AssignTabModel) => {
    const updatedAssign = [...localAssign, newAssign];
    setLocalAssign(updatedAssign);
    updateAssign(updatedAssign);
  };
  return (
    <>
      <AssignList
        createAssignModal={createAssignModal}
        assignlist={localAssign ?? []}
        updateAssign={updateAssign}
        engineers={engineers}
      />
      <CreateAssign
        engineers={engineers}
        createAssignModal={createAssignModal}
        addAssignRecord={addAssignRecord}
      />
    </>
  );
};

export default AssignMain;
