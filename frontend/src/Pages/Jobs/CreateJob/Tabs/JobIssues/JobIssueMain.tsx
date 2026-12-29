import React, { useState, useEffect } from "react";
import IssueList from "./IssueList";
import { IJobIssue } from "../../../../../interfaces/IJobIssue";
import CreateIssue from "./CreateIssue";
import { IAsset } from "../../../../../interfaces/IAsset";
import useGetAssetsByClientId from "../../../../../hooks/Settings/Assets/MainAsset/useGetAssetsByClientId";

interface JobIssuesProps {
  createIssueModal: any;
  issues: IJobIssue[];
  updateIssues: (newIssues: IJobIssue[]) => void;
  selectedClientId: string;
}

const JobIssueMain = ({
  createIssueModal,
  issues,
  updateIssues,
  selectedClientId,
}: JobIssuesProps) => {
  const { data: clientAssets } = useGetAssetsByClientId(
    parseInt(selectedClientId),
  );

  const [localIssues, setLocalIssues] = useState<IJobIssue[]>(issues);

  // Update localIssues when the Issues prop changes
  useEffect(() => {
    setLocalIssues(issues);
  }, [issues]);

  const addNewIssue = (newIssue: IJobIssue) => {
    const updatedIssues = [...localIssues, newIssue];

    setLocalIssues(updatedIssues);
    updateIssues(updatedIssues);
  };

  // Avoid displaying assets belonging to the previous client
  // while the new client's assets are loading.
  const clientId = parseInt(selectedClientId);

  const availableAssets: IAsset[] =
    clientId > 0
      ? (clientAssets ?? []).filter(
          (asset) =>
            asset.clientId == null || Number(asset.clientId) === clientId,
        )
      : [];

  return (
    <>
      <IssueList
        createIssueModal={createIssueModal}
        issues={localIssues}
        updateIssues={updateIssues}
        clientAssets={availableAssets}
      />

      <CreateIssue
        clientAssets={availableAssets}
        selectedClientId={selectedClientId}
        createIssueModal={createIssueModal}
        addNewIssue={addNewIssue}
      />
    </>
  );
};

export default JobIssueMain;
