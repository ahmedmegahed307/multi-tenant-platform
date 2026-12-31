import { IEntityBase } from "./IEntityBase";
import { ITenant } from "./ITenant";

export interface IChecklist extends IEntityBase {
  title?: string;
  required?: boolean;
  tenantId?: number;
  description?: string;
  completed?: boolean;

  // Virtual relationships
  tenant?: ITenant;
}
