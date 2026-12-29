import { IEntityBase } from "./IEntityBase";
import { IAddress } from "./IAddress";

export interface ICompany extends IEntityBase {
  name: string;
  email?: string;
  phone?: string;
  fax?: string;
  isSendPostWorkSurvey?: boolean;
  isSignatureRequired?: boolean;
  clientPortalUrl?: string;
  logoFileName?: string;
  logoUrl?: string;
  websiteUrl?: string;
  primaryIndustry?: string;
  termsAndConditions?: string;
  vatNumber?: string;
  paymentTerm?: string;
  currency?: string;
  taxable?: boolean;
  normalWorkingHours?: string;
  normalHourlyRate?: number;
  overTimeWorkingHours?: string;
  overtimeHourlyRate?: number;
  address?: IAddress;
}
