import { IEntityBase } from "./IEntityBase";
import { IProduct } from "./IProduct";

export interface IJobPart extends IEntityBase {
  quantity?: number;
  name?: string;
  cost?: string;
  product?: IProduct;
  productId?: number;
  jobId?: number;
}
