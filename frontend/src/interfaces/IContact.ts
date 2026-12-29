import { IEntityBase } from "./IEntityBase";

export interface IContact extends IEntityBase {
  name?: string;
  email?: string;
  phone?: string;
  contactType?: string;
  clientId?: number;
}
