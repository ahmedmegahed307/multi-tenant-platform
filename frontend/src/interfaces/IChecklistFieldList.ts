import { IEntityBase } from "./IEntityBase";
import { IChecklist } from "./IChecklist";
import { IChecklistFieldType } from "./IChecklistFieldType";

export interface IChecklistFieldList extends IEntityBase {
  name?: string;
  order?: number;
  checklistId?: number;
  checklistFieldTypeId?: number;
  required?: boolean;
  initialValue?: string | null;

  // Virtual relationships
  checklist?: IChecklist;
  checklistFieldType?: IChecklistFieldType;
}
