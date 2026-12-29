import { IEntityBase } from "./IEntityBase";

export interface IProductCategory extends IEntityBase {
  code?: string;
  name?: string;
  description?: string;
  companyId?: number;
}
