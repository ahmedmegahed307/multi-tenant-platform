import { ICompany } from "./ICompany";
import { IEntityBase } from "./IEntityBase";

export interface IUser extends IEntityBase {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  fullName?: string;
  initials?: string;
  email?: string;
  phone?: string;
  role?: string;
  userRoleId?: number;
  companyId?: number;
  modifiedDate?: Date;
  passwordChangedDate?: Date;
  resetPasswordKey?: string;
  resetPasswordKeyValidToDate?: Date;
  timeZoneId?: number;
  cultureInfoCode?: string;
  addressId?: number;
  isConfirmed?: boolean;
  confirmationKey?: string;
  confirmationDate?: Date;
  sessionToken?: string;
  sessionTokenDate?: Date;
  profilePhotoUrl?: string;
  company?: ICompany;
  activateNow?: boolean;
}
