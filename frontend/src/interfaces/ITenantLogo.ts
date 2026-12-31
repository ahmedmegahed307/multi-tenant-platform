export interface ITenantLogo {
  tenantId?: number;
  logo?: File;
  action?: "delete" | "update";
}
