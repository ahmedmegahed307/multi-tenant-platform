import { IEntityBase } from "./IEntityBase";

export interface IProduct extends IEntityBase {
  code?: string;
  name?: string;
  description?: string;
  standardPrice?: number;
  jobPrice?: number;
  serialControlled?: boolean;
  categoryId?: number;
  brand?: string;
  tenantId?: number;
  quantity?: number;
}
