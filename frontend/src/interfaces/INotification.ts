import { IEntityBase } from "./IEntityBase";

export interface INotification extends IEntityBase {
  message?: string;
  type?: string;
  notificationGroupId?: number;
  tenantId?: number;
  userFullName?: string;
}

export interface INotificationGroup extends IEntityBase {
  id?: number;
  name?: string;
  engineersId?: number[];
  tenantId?: number;
}
