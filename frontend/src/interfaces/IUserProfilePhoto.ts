export interface IUserProfilePhoto {
  userId?: number;
  userPhoto?: File;
  action?: "upload" | "delete";
}
