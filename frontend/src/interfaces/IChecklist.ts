import { IEntityBase } from "./IEntityBase";
import { ICompany } from "./ICompany";

export interface IChecklist extends IEntityBase {
  title?: string;
  required?: boolean;
  companyId?: number;
  description?: string;
  completed?: boolean;

  // Virtual relationships
  company?: ICompany;
}
