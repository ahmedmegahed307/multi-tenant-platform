import { IEntityBase } from "./IEntityBase";

export interface IAddress extends IEntityBase {
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  country?: string;
  postCode?: string;
}

export default IAddress;
