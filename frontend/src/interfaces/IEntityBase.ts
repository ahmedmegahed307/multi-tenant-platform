export interface IEntityBase {
  id?: number;
  createdAt?: Date;
  isDeleted?: boolean;
  isActive?: boolean;
  createdByUserId?: number;
}
