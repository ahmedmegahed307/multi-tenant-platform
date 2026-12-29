export interface ICompanyLogo {
  companyId?: number;
  logo?: File;
  action?: "delete" | "update";
}
