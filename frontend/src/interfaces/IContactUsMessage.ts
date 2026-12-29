import { IEntityBase } from "./IEntityBase";

export interface IContactUsMessage extends IEntityBase {
  fullName?: string;
  email?: string;
  message?: string;
}