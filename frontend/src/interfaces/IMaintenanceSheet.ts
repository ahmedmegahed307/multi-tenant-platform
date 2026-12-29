export interface IMaintenanceSheet {
  id?: number;
  name?: string;
  description?: string;
  isMandatory?: boolean;
  visibleOn?: string;
  previousId?: number;
  companyId?: number;
  isActive?: boolean;
  createdByUserId?: number;
  jobSubTypesId?: number[];
  msFields?: IMSField[];
}

export interface IMSField {
  id?: number;
  name?: string;
  description?: string;
  order?: number;
  isRequired?: boolean;
  initialValue?: string;
  showIfEmpty?: boolean;
  showComment?: boolean;
  previousId?: number;
  maintenanceSheetId?: number;
  msFieldTypeId?: number;
  mandatory?: boolean;
  isActive?: boolean;
  maintenanceSheet?: IMaintenanceSheet;
  msFieldType?: IMSFieldType;
}

export interface IMSFieldType {
  id?: number;
  name?: string;
  code?: string;
}

export interface IMSData {
  id?: number;
  isActive?: boolean;
  dataValue?: string;
  comment?: string;
  msFieldId?: number;
  jobMSId?: number;
}

export interface IReorderMSField {
  fieldId: number;
  maintenanceSheetId: number;
  newOrder: number;
}
