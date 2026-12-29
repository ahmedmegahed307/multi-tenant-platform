import { IClient } from "./IClient";
import { IContact } from "./IContact";
import { IJobSubType } from "./IJobSubType";
import { IJobType } from "./IJobType";
import { IPriority } from "./IPriority";
import { IUser } from "./IUser";

export interface JobCreationData {
  clients: IClient[];
  engineers: IUser[];
  jobTypes: IJobType[];
  jobSubTypes: IJobSubType[];
  priorities: IPriority[];
  contacts: IContact[];
}
